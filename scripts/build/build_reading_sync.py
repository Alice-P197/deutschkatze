import os as _os
_ROOT = _os.path.dirname(_os.path.dirname(_os.path.dirname(_os.path.abspath(__file__))))
_WORK = _os.path.join(_os.path.dirname(_os.path.dirname(_os.path.abspath(__file__))), '_work')
_SCRATCH = _WORK
import asyncio, json, os, re, sys, edge_tts

ROOT = _ROOT
DUMP = _os.path.join(_WORK, 'readings_dump.json')
OUT_JS = os.path.join(ROOT, 'assets', 'js', 'data-reading-timing.js')

WORD_RE = re.compile(r"[\wÄÖÜäöüßẞ]+(?:[-'’][\wÄÖÜäöüßẞ]+)*", re.UNICODE)

async def synth(item, sem, result, lock):
    rid = item['id']
    out_path = os.path.join(ROOT, item['audio'])
    text = '\n\n'.join(p.strip() for p in item['paragraphs'])
    voice = 'de-DE-ConradNeural' if rid in {f'r{i:02d}' for i in range(1, 15)} else 'de-DE-KatjaNeural'
    async with sem:
        for attempt in range(4):
            try:
                com = edge_tts.Communicate(text, voice, rate='-8%', boundary='WordBoundary')
                audio = bytearray()
                words = []
                async for ch in com.stream():
                    t = ch.get('type')
                    if t == 'audio':
                        audio.extend(ch['data'])
                    elif t == 'WordBoundary':
                        words.append([int(round(ch['offset'] / 10000)), int(round(ch['duration'] / 10000)), ch['text']])
                if len(audio) < 1500 or not words:
                    raise RuntimeError(f'empty audio/words: {len(audio)} {len(words)}')
                tmp = out_path + '.tmp'
                with open(tmp, 'wb') as f:
                    f.write(bytes(audio))
                os.replace(tmp, out_path)
                # validate token alignment
                toks = [m.group(0) for m in WORD_RE.finditer(text)]
                norm = lambda s: re.sub(r"[^\wÄÖÜäöüßẞ]", '', s.lower()).replace('ß', 'ss')
                bseq = [norm(w[2]) for w in words]
                tseq = [norm(x) for x in toks]
                aligned = sum(1 for a, b in zip(bseq, tseq) if a == b)
                async with lock:
                    result[rid] = words
                    print(f'OK {rid} voice={voice.split("-")[2]} words={len(words)} tokens={len(toks)} bytes={len(audio)} matched_first={aligned}/{min(len(bseq),len(tseq))}', flush=True)
                return
            except Exception as e:
                if attempt == 3:
                    print(f'FAIL {rid}: {e}', flush=True)
                    async with lock:
                        result[rid] = None
                else:
                    await asyncio.sleep(1.5 * (attempt + 1))

async def main():
    items = json.load(open(DUMP, encoding='utf-8'))
    only = sys.argv[1:] or None
    if only:
        items = [it for it in items if it['id'] in only]
    sem = asyncio.Semaphore(6)
    lock = asyncio.Lock()
    result = {}
    await asyncio.gather(*(synth(it, sem, result, lock) for it in items))
    # merge with existing timings if partial run
    existing = {}
    if only and os.path.exists(OUT_JS):
        raw = open(OUT_JS, encoding='utf-8').read()
        m = re.search(r'=\s*(\{.*\});?\s*$', raw, re.S)
        if m:
            existing = json.loads(m.group(1))
    merged = dict(existing)
    for k, v in result.items():
        if v:
            merged[k] = v
    # order by reading id order in dump
    all_items = json.load(open(DUMP, encoding='utf-8'))
    ordered = {it['id']: merged[it['id']] for it in all_items if it['id'] in merged}
    js = 'window.DATA_READING_TIMING = ' + json.dumps(ordered, ensure_ascii=False, separators=(',', ':')) + ';\n'
    with open(OUT_JS, 'w', encoding='utf-8', newline='\n') as f:
        f.write(js)
    print('WROTE', OUT_JS, len(ordered), 'readings', os.path.getsize(OUT_JS), 'bytes', flush=True)

if __name__ == '__main__':
    asyncio.run(main())
