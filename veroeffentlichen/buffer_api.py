"""Kleiner Buffer-Client: GraphQL (https://api.buffer.com) und Datei-Upload (tus).

Der API-Schlüssel kommt ausschließlich aus der Umgebungsvariable BUFFER_API_KEY.
Doku: https://developers.buffer.com
"""
import base64
import json
import os
import time
import urllib.error
import urllib.request

API = os.environ.get("BUFFER_API_URL", "https://api.buffer.com")
UPLOAD = os.environ.get("BUFFER_UPLOAD_URL", "https://uploads.buffer.com/uploads")
MAX_UPLOAD = 100 * 1024 * 1024  # eine Anfrage trägt höchstens 100 MB


class BufferFehler(Exception):
    """Buffer hat klar abgelehnt: Es wurde nichts angelegt."""


class Unklar(BufferFehler):
    """Keine Antwort: Der Beitrag kann trotzdem angelegt worden sein."""


class Limit(BufferFehler):
    """Anfrage- oder Beitragslimit erreicht: Lauf beenden."""


def schluessel():
    k = os.environ.get("BUFFER_API_KEY", "").strip()
    if not k:
        raise BufferFehler("BUFFER_API_KEY ist nicht gesetzt (siehe README.md, Schritt 2).")
    return k


def _senden(url, daten, kopf, zeit=60):
    anfrage = urllib.request.Request(url, data=daten, method="POST", headers={
        "Authorization": "Bearer " + schluessel(),
        "User-Agent": "eigentlich-pipeline/1.0",
        **kopf,
    })
    for versuch in (1, 2):
        try:
            with urllib.request.urlopen(anfrage, timeout=zeit) as antwort:
                return json.loads(antwort.read() or b"{}")
        except urllib.error.HTTPError as e:
            warten = int(e.headers.get("Retry-After") or 0)
            if e.code == 429:
                if versuch == 1 and 0 < warten <= 120:
                    time.sleep(warten)
                    continue
                raise Limit(f"Buffer-Limit erreicht, wieder möglich in etwa {warten} Sekunden.")
            text = e.read().decode("utf-8", "replace")[:300]
            if e.code in (401, 403):
                raise BufferFehler(f"Schlüssel abgelehnt oder ohne Rechte (HTTP {e.code}): {text}")
            if e.code >= 500:
                raise Unklar(f"Buffer antwortet mit HTTP {e.code}.")
            raise BufferFehler(f"HTTP {e.code}: {text}")
        except (urllib.error.URLError, TimeoutError, ConnectionError) as e:
            raise Unklar(f"Keine Verbindung zu Buffer: {e}")


def graphql(abfrage, variablen=None):
    daten = json.dumps({"query": abfrage, "variables": variablen or {}}).encode()
    antwort = _senden(API, daten, {"Content-Type": "application/json"})
    if antwort.get("errors"):
        raise BufferFehler("; ".join(f.get("message", "?") for f in antwort["errors"]))
    return antwort["data"]


def organisationen():
    return graphql("query { account { organizations { id name } } }")["account"]["organizations"]


def kanaele(org):
    return graphql(
        "query($o: OrganizationId!) { channels(input: {organizationId: $o}) "
        "{ id name displayName service isQueuePaused } }", {"o": org})["channels"]


def wartende(org, kanal):
    """Wie viele Beiträge des Kanals gerade geplant sind (kostenlos höchstens 10)."""
    d = graphql(
        "query($i: PostsInput!) { posts(first: 100, input: $i) { edges { node { id } } } }",
        {"i": {"organizationId": org,
               "filter": {"status": ["scheduled", "sending"], "channelIds": [kanal]}}})
    return len(d["posts"]["edges"])


def hochladen(pfad, org):
    """Schickt die Datei direkt zu Buffer und gibt die Asset-ID zurück."""
    groesse = os.path.getsize(pfad)
    if groesse > MAX_UPLOAD:
        raise BufferFehler(f"{os.path.basename(pfad)} ist größer als 100 MB.")

    def b64(s):
        return base64.b64encode(s.encode()).decode()

    with open(pfad, "rb") as f:
        antwort = _senden(UPLOAD, f.read(), {
            "Tus-Resumable": "1.0.0",
            "Content-Type": "application/offset+octet-stream",
            "Upload-Length": str(groesse),
            "Upload-Metadata": f"filename {b64(os.path.basename(pfad))},organizationId {b64(org)}",
        }, zeit=600)
    if not antwort.get("id"):
        raise BufferFehler("Upload ohne Asset-ID beantwortet.")
    return antwort["id"]


def beitrag_anlegen(kanal, dienst, text, asset, modus, faellig=None, entwurf=False):
    """Legt einen Beitrag an. modus: addToQueue, shareNow oder customScheduled."""
    if dienst == "instagram":
        meta = {"instagram": {"type": "reel", "shouldShareToFeed": True, "isAiGenerated": True}}
    else:
        meta = {"tiktok": {"isAiGenerated": True}}
    eingabe = {
        "channelId": kanal, "text": text, "assets": [{"video": {"id": asset}}],
        "metadata": meta, "schedulingType": "automatic", "mode": modus,
        "needsApproval": False, "aiAssisted": True, "source": "eigentlich-pipeline",
    }
    if faellig:
        eingabe["dueAt"] = faellig
    if entwurf:
        eingabe["saveToDraft"] = True
    d = graphql(
        "mutation($i: CreatePostInput!) { createPost(input: $i) { __typename "
        "... on PostActionSuccess { post { id status dueAt } } "
        "... on MutationError { message } } }", {"i": eingabe})["createPost"]
    if d["__typename"] == "LimitReachedError":
        raise Limit(d.get("message", "Beitragslimit erreicht."))
    if "post" not in d:
        raise BufferFehler(d.get("message", d["__typename"]))
    return d["post"]


def beitrag(post_id):
    return graphql(
        "query($i: PostInput!) { post(input: $i) { id status sentAt error { message } } }",
        {"i": {"id": post_id}})["post"]
