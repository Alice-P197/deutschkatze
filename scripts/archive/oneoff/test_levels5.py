import json, os, re, random
from collections import defaultdict
SC = r'C:\Users\Fischer\.gemini\antigravity\brain\1da90a91-c6e7-4045-9e47-1cdef6456810\scratch'
pool = json.load(open(os.path.join(SC, 'pool_cmn.json'), encoding='utf-8'))
src = open(os.path.join(SC, 'test_levels4.py'), encoding='utf-8').read().split('rows = []')[0]
exec(src)

def level_of(de):
    s, avg, n, cx, unk = score2(de)
    if n <= 6 and avg <= 1.6 and cx == 0: lv = 'A1'
    elif n <= 9 and avg <= 2.2 and cx <= 1: lv = 'A2'
    elif n <= 13 and avg <= 2.8 and cx <= 1: lv = 'B1'
    elif n <= 20 and avg <= 3.4 and cx <= 2: lv = 'B2'
    else: lv = 'C1'
    if n < 9 and lv in ('B2', 'C1'): lv = 'B1' if avg > 2.2 else 'A2'
    if 9 <= n < 12 and lv == 'C1': lv = 'B2'
    return lv

by = defaultdict(list)
for r in pool:
    lv = level_of(r['de'])
    s, avg, n, cx, unk = score2(r['de'])
    r['_info'] = (s, avg, n, cx, unk)
    by[lv].append(r)
random.seed(21)
for k in ['A1','A2','B1','B2','C1']:
    arr = by[k]
    print('==', k, len(arr))
    for r in random.sample(arr, min(6, len(arr))):
        s, avg, n, cx, unk = r['_info']
        print('   ', f"avg={avg} n={n} cx={cx} unk={unk} |", r['de'][:105], '=>', r['tr'][:22])
