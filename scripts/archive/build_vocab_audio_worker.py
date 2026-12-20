"""
Parallel vocabulary MP3 synthesis: spawn N worker processes, each handling
items where idx % N == worker_id, skipping existing files.
"""
import asyncio, json, os, sys, edge_tts

ROOT = r'C:\Users\Fischer\Desktop\德语学习'
DATA = os.path.join(ROOT, 'assets', 'data')
JS = os.path.join(ROOT, 'assets', 'js')
OUTDIR = os.path.join(ROOT, 'assets', 'audio', 'vocab')
os.makedirs(OUTDIR, exist_ok=True)

WID = int(sys.argv[1]) if len(sys.argv) > 1 else 0
NW = int(sys.argv[2]) if len(sys.argv) > 2 else 4

v = json.load(open(os.path.join(DATA, 'vocab_full.json'), encoding='utf-8'))
todo = [x for i, x in enumerate(v) if i % NW == WID and not (os.path.exists(os.path.join(OUTDIR, x['id'] + '.mp3')) and os.path.getsize(os.path.join(OUTDIR, x['id'] + '.mp3')) > 800)]
print(f'[w{WID}] to synthesize: {len(todo)}', flush=True)

async def synth(item, sem, counter):
    out = os.path.join(OUTDIR, item['id'] + '.mp3')
    async with sem:
        for attempt in range(4):
            try:
                tts = edge_tts.Communicate(item['de'], 'de-DE-KatjaNeural', rate='-8%')
                await tts.save(out)
                if os.path.exists(out) and os.path.getsize(out) > 500:
                    counter['ok'] += 1
                    if counter['ok'] % 100 == 0:
                        print(f'[w{WID}] ok {counter["ok"]}', flush=True)
                    return
            except Exception as e:
                if attempt == 3:
                    counter['fail'] += 1
                else:
                    await asyncio.sleep(1.0 * (attempt + 1))

async def main():
    sem = asyncio.Semaphore(12)
    counter = {'ok': 0, 'fail': 0}
    await asyncio.gather(*(synth(x, sem, counter) for x in todo))
    print(f'[w{WID}] DONE', counter, flush=True)

asyncio.run(main())
