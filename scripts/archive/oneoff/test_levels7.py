import json, os, re, random
from collections import defaultdict
SC = r'C:\Users\Fischer\.gemini\antigravity\brain\1da90a91-c6e7-4045-9e47-1cdef6456810\scratch'
pool = json.load(open(os.path.join(SC, 'pool_cmn.json'), encoding='utf-8'))
src = open(os.path.join(SC, 'test_levels4.py'), encoding='utf-8').read().split('rows = []')[0]
exec(src)

def level_of(de):
    s, avg, n, cx, unk = score2(de)
    if n >= 13 or (n >= 11 and (cx >= 1 or avg >= 2.8)) or (n >= 9 and cx >= 2): return 'C1'
    if n >= 10 or (n >= 8 and (cx >= 1 or avg >= 2.7)): return 'B2'
    if n >= 7 or (n >= 5 and avg >= 2.4) or cx >= 1: return 'B1'
    if n >= 4 and avg >= 1.8: return 'A2'
    return 'A1'

by = defaultdict(list)
for r in pool:
    lv = level_of(r['de'])
    r['info'] = score2(r['de'])
    by[lv].append(r)
random.seed(41)
for k in ['A1','A2','B1','B2','C1']:
    arr = by[k]
    print('==', k, len(arr))
    for r in random.sample(arr, min(6, len(arr))):
        s, avg, n, cx, unk = r['info']
        print('   ', f"avg={avg} n={n} cx={cx} unk={unk} |", r['de'][:100], '=>', r['tr'][:20])
