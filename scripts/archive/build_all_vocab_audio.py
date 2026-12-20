"""
Ensure every one of the 7,234 vocabulary items has a local German MP3 file
(assets/audio/vocab/<id>.mp3) using edge-tts German neural voice.
"""
import asyncio, json, os, edge_tts

ROOT = r'C:\Users\Fischer\Desktop\德语学习'
DATA = os.path.join(ROOT, 'assets', 'data')
JS = os.path.join(ROOT, 'assets', 'js')
OUTDIR = os.path.join(ROOT, 'assets', 'audio', 'vocab')
os.makedirs(OUTDIR, exist_ok=True)

v = json.load(open(os.path.join(DATA, 'vocab_full.json'), encoding='utf-8'))
todo = [x for x in v if not (os.path.exists(os.path.join(OUTDIR, x['id'] + '.mp3')) and os.path.getsize(os.path.join(OUTDIR, x['id'] + '.mp3')) > 800)]
print('Total:', len(v), 'to synthesize:', len(todo), flush=True)

async def synth(item, sem, counter):
    out = os.path.join(OUTDIR, item['id'] + '.mp3')
    async with sem:
        for attempt in range(3):
            try:
                tts = edge_tts.Communicate(item['de'], 'de-DE-KatjaNeural', rate='-8%')
                await tts.save(out)
                if os.path.exists(out) and os.path.getsize(out) > 500:
                    counter['ok'] += 1
                    if counter['ok'] % 100 == 0:
                        print('ok', counter['ok'], flush=True)
                    return
            except Exception as e:
                if attempt == 2:
                    counter['fail'] += 1
                    print('FAIL', item['id'], item['de'], str(e)[:60], flush=True)
                else:
                    await asyncio.sleep(1.2 * (attempt + 1))

async def main():
    sem = asyncio.Semaphore(24)
    counter = {'ok': 0, 'fail': 0}
    await asyncio.gather(*(synth(x, sem, counter) for x in todo))
    # update hasAudio for all items
    for x in v:
        x['hasAudio'] = os.path.exists(os.path.join(OUTDIR, x['id'] + '.mp3')) and os.path.getsize(os.path.join(OUTDIR, x['id'] + '.mp3')) > 500
    json.dump(v, open(os.path.join(DATA, 'vocab_full.json'), 'w', encoding='utf-8'), ensure_ascii=False)
    with open(os.path.join(JS, 'data-vocab.js'), 'w', encoding='utf-8') as f:
        f.write('/* ==========================================================================\n   Vocabulary Data · 全量分级词库 (A1–C1)\n   ========================================================================== */\n')
        f.write('window.DATA_VOCAB = ' + json.dumps(v, ensure_ascii=False, separators=(',', ':')) + ';\n')
    print('ALL DONE', counter, 'hasAudio total:', sum(1 for x in v if x['hasAudio']), flush=True)

asyncio.run(main())

