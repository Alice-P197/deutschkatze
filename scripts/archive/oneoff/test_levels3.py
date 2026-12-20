import json, os, re, random
from collections import Counter, defaultdict
SC = r'C:\Users\Fischer\.gemini\antigravity\brain\1da90a91-c6e7-4045-9e47-1cdef6456810\scratch'
pool = json.load(open(os.path.join(SC, 'pool_cmn.json'), encoding='utf-8'))
# reuse scoring from test_levels2 via exec? just reimplement quickly by reading stored fields? pool lacks s2; recompute like test_levels2
exec(open(os.path.join(SC, 'test_levels2.py'), encoding='utf-8').read().split('rows = []')[0])

def level_of(r):
    de = r['de']
    s, avg, n, cx, unk = score2(de)
    if n <= 6 and avg <= 1.85 and cx == 0: return 'A1'
    if n <= 9 and avg <= 2.4 and cx <= 1: return 'A2'
    if n <= 12 and avg <= 3.0 and cx <= 1: return 'B1'
    if n <= 16 and avg <= 3.6 and cx <= 2: return 'B2'
    return 'C1'

by = defaultdict(list)
for r in pool:
    by[level_of(r)].append(r)
random.seed(11)
for k in ['A1','A2','B1','B2','C1']:
    arr = by[k]
    print('==', k, len(arr))
    for r in random.sample(arr, min(6, len(arr))):
        s, avg, n, cx, unk = score2(r['de'])
        print('   ', f"avg={avg} n={n} cx={cx} unk={unk} |", r['de'][:95], '=>', r['tr'][:24])
