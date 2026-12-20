import os as _os
_ROOT = _os.path.dirname(_os.path.dirname(_os.path.dirname(_os.path.abspath(__file__))))
_WORK = _os.path.join(_os.path.dirname(_os.path.dirname(_os.path.abspath(__file__))), '_work')
_SCRATCH = _WORK
import asyncio, json, os, edge_tts
ROOT = _ROOT
MAN = _os.path.join(_WORK, 'new_vocab_audio_manifest.json')
items = json.load(open(MAN, encoding='utf-8'))
todo = [x for x in items if not (os.path.exists(os.path.join(ROOT, x['out'])) and os.path.getsize(os.path.join(ROOT, x['out'])) > 800)]
print('total', len(items), 'todo', len(todo), flush=True)

async def synth(item, sem, counter):
    out = os.path.join(ROOT, item['out'])
    os.makedirs(os.path.dirname(out), exist_ok=True)
    async with sem:
        for attempt in range(4):
            try:
                tts = edge_tts.Communicate(item['de'], 'de-DE-KatjaNeural', rate='-8%')
                tmp = out + '.tmp'
                await tts.save(tmp)
                if os.path.exists(tmp) and os.path.getsize(tmp) > 500:
                    os.replace(tmp, out)
                    counter['ok'] += 1
                    if counter['ok'] % 100 == 0: print('ok', counter['ok'], flush=True)
                    return
                raise RuntimeError('small')
            except Exception as e:
                try:
                    if os.path.exists(out + '.tmp'): os.remove(out + '.tmp')
                except Exception: pass
                if attempt == 3:
                    counter['fail'] += 1; print('FAIL', item['id'], item['de'], str(e)[:60], flush=True)
                else:
                    await asyncio.sleep(1.0 * (attempt + 1))

async def main():
    sem = asyncio.Semaphore(16)
    counter = {'ok': 0, 'fail': 0}
    await asyncio.gather(*(synth(x, sem, counter) for x in todo))
    print('DONE', counter, flush=True)

asyncio.run(main())
