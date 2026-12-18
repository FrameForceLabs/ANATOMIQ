import sherpa_onnx, json, wave, numpy as np
M="/home/user/raas-video/models/sherpa-onnx-whisper-small"
rec=sherpa_onnx.OfflineRecognizer.from_whisper(encoder=f"{M}/small-encoder.int8.onnx",decoder=f"{M}/small-decoder.int8.onnx",tokens=f"{M}/small-tokens.txt",language="de",task="transcribe",num_threads=3)
w=wave.open("/home/user/raas-video/audio/voice.wav"); sr=w.getframerate(); a=np.frombuffer(w.readframes(w.getnframes()),dtype=np.int16).astype(np.float32)/32768
T=json.load(open("/home/user/raas-video/tts/timing.json"))
for s in T["segments"]:
    seg=a[int((s["start"]-0.05)*sr):int((s["end"]+0.1)*sr)]
    st=rec.create_stream(); st.accept_waveform(sr,seg); rec.decode_stream(st)
    print(f'{s["id"]}  CAP: {s["cap"]}\n     ASR: {st.result.text.strip()}',flush=True)
