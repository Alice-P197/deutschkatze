import os as _os
_ROOT = _os.path.dirname(_os.path.dirname(_os.path.dirname(_os.path.abspath(__file__))))
_WORK = _os.path.join(_os.path.dirname(_os.path.dirname(_os.path.abspath(__file__))), '_work')
_SCRATCH = _WORK
import asyncio, json, os, sys, edge_tts

ROOT = _ROOT
MAN = _os.path.join(_WORK, 'audio_fix_manifest2.json')
LOG = _os.path.join(_WORK, 'audio_fix.log')

async def synth(item, sem, counter):
    out_path = os.path.join(ROOT, item['out'])
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    async with sem:
        for attempt in range(4):
            try:
                tts = edge_tts.Communicate(item['text'].strip(), item.get('voice', 'de-DE-KatjaNeural'), rate=item.get('rate', '-8%'))
                tmp = out_path + '.tmp'
                await tts.save(tmp)
                if os.path.exists(tmp) and os.path.getsize(tmp) > 1000:
                    os.replace(tmp, out_path)
                    counter['ok'] += 1
                    if counter['ok'] % 15 == 0:
                        print(f"progress ok={counter['ok']} skip={counter['skip']} fail={counter['fail']}", flush=True)
                    return
                raise RuntimeError('too small')
            except Exception as e:
                try:
                    if os.path.exists(tmp): os.remove(tmp)
                except Exception:
                    pass
                if attempt == 3:
                    print(f"FAIL {item['out']} ({item['text']}): {e}", flush=True)
                    counter['fail'] += 1
                else:
                    await asyncio.sleep(1.2 * (attempt + 1))

async def main():
    args = [a for a in sys.argv[1:] if not a.startswith('--')]
    force = '--force' in sys.argv
    items = json.load(open(MAN, encoding='utf-8'))
    if args:
        items = [it for it in items if it['kind'] in args or it['key'] in args]
    if not force:
        items = [it for it in items if not (os.path.exists(os.path.join(ROOT, it['out'])) and os.path.getsize(os.path.join(ROOT, it['out'])) > 1500)]
    print('to build', len(items), flush=True)
    sem = asyncio.Semaphore(6)
    counter = {'ok': 0, 'skip': 0, 'fail': 0}
    await asyncio.gather(*(synth(it, sem, counter) for it in items))
    print('DONE', counter, flush=True)

if __name__ == '__main__':
    asyncio.run(main())
