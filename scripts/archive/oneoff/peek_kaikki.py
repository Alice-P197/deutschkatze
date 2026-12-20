import json
p = r'C:\Users\Fischer\.gemini\antigravity\brain\1da90a91-c6e7-4045-9e47-1cdef6456810\scratch\kaikki_de.jsonl'
found = 0
with open(p, encoding='utf-8') as f:
    for line in f:
        if ('"word": "Nachhaltigkeit"' in line) or ('"word": "verabschieden"' in line):
            j = json.loads(line)
            print(j['word'], j['pos'], 'keys:', list(j.keys())[:20])
            print('head_templates:', json.dumps(j.get('head_templates', []), ensure_ascii=False)[:300])
            print('senses:', json.dumps(j.get('senses', [])[:2], ensure_ascii=False)[:700])
            print('forms:', json.dumps(j.get('forms', [])[:6], ensure_ascii=False)[:300])
            found += 1
            if found >= 2: break
