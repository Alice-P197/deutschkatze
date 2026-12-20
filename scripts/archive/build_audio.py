"""
Batch synthesize German learning audio using edge-tts.
Reads scripts/audio_manifest.json and generates MP3 files under assets/audio/.
"""
import asyncio
import json
import os
import sys
import edge_tts

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
MANIFEST = os.path.join(ROOT, 'scripts', 'audio_manifest.json')


async def synth_one(item, sem, counter):
    out_path = os.path.join(ROOT, item['out'])
    if os.path.exists(out_path) and os.path.getsize(out_path) > 1200:
        counter['skip'] += 1
        return
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    text = item['text'].strip()
    voice = item.get('voice', 'de-DE-KatjaNeural')
    rate = item.get('rate', '-8%')

    async with sem:
        for attempt in range(3):
            try:
                tts = edge_tts.Communicate(text, voice, rate=rate)
                await tts.save(out_path)
                if os.path.exists(out_path) and os.path.getsize(out_path) > 500:
                    counter['ok'] += 1
                    if counter['ok'] % 20 == 0:
                        print(f"Progress: ok={counter['ok']} skip={counter['skip']} fail={counter['fail']}", flush=True)
                    return
            except Exception as e:
                if attempt == 2:
                    print(f"FAIL {item['out']}: {e}", flush=True)
                    counter['fail'] += 1
                else:
                    await asyncio.sleep(1.5 * (attempt + 1))


async def main():
    items = json.load(open(MANIFEST, encoding='utf-8'))
    sem = asyncio.Semaphore(6)
    counter = {'ok': 0, 'skip': 0, 'fail': 0}
    await asyncio.gather(*(synth_one(it, sem, counter) for it in items))
    print('DONE', counter, flush=True)


if __name__ == '__main__':
    asyncio.run(main())
