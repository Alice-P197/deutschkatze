import json, os, random
SC = r'C:\Users\Fischer\.gemini\antigravity\brain\1da90a91-c6e7-4045-9e47-1cdef6456810\scratch'
pool = json.load(open(os.path.join(SC, 'pool_cmn.json'), encoding='utf-8'))
print('pool_cmn', len(pool))

def level_of(r):
    avg, n, cx, unk, s = r['avg'], r['n'], r['cx'], r['unk'], r['s']
    if n <= 6 and avg <= 1.6 and cx == 0: return 'A1'
    if n <= 9 and avg <= 2.05 and cx <= 1: return 'A2'
    if n <= 14 and avg <= 2.6 and cx <= 1: return 'B1'
    if n <= 19 and avg <= 3.3 and cx <= 2: return 'B2'
    return 'C1'

from collections import Counter, defaultdict
by = defaultdict(list)
for r in pool:
    by[level_of(r)].append(r)
for k in ['A1','A2','B1','B2','C1']:
    arr = by[k]
    print('==', k, len(arr))
    random.seed(7)
    for r in random.sample(arr, min(6, len(arr))):
        print('   ', f"n={r['n']} avg={r['avg']} cx={r['cx']} s={r['s']} |", r['de'][:90], '=>', r['tr'][:30])
