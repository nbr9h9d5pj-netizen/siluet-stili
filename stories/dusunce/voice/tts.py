# tts.py : makes voice/satir/<id>.wav from voice/satirlar.json with Kokoro (local, open-weights English TTS).
#   pip install kokoro-onnx soundfile ; model files from github.com/thewh1teagle/kokoro-onnx releases (model-files-v1.0)
#   python tts.py <dir with kokoro-v1.0.onnx and voices-v1.0.bin>
import sys, json, pathlib
import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
HERE = pathlib.Path(__file__).parent
VOICE = {'anlatici': ('am_michael', 1.0), 'hoca': ('bm_george', .95), 'arkadas': ('am_puck', .8), 'arkadas2': ('am_puck', 1.0)}
k = Kokoro(str(pathlib.Path(sys.argv[1]) / 'kokoro-v1.0.onnx'), str(pathlib.Path(sys.argv[1]) / 'voices-v1.0.bin'))
(HERE / 'satir').mkdir(exist_ok=True); SURE = {}
for L in json.load(open(HERE / 'satirlar.json', encoding='utf-8')):
    v, sp = VOICE[L['kim']]
    a, sr = k.create(L['text'], voice=v, speed=sp, lang='en-us' if v.startswith('a') else 'en-gb')
    if L['kim'] == 'arkadas':  # heard in slow motion: 20 % longer and lower
        a = np.interp(np.arange(int(len(a) * 1.2)) / 1.2, np.arange(len(a)), a).astype(np.float32)
    nz = np.nonzero(np.abs(a) > .01)[0]; a = a[max(0, nz[0] - int(.03 * sr)): nz[-1] + int(.08 * sr)]  # trim silence
    sf.write(HERE / 'satir' / f"{L['id']}.wav", a, sr); print(L['id'], f'{len(a) / sr:.2f}'); SURE[L['id']] = round(len(a) / sr, 3)
json.dump(SURE, open(HERE / 'sure.json', 'w'), indent=1)  # line lengths, read by the story to lay out its shots
