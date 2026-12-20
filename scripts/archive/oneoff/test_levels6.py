import json, os, re, random
from collections import defaultdict
SC = r'C:\Users\Fischer\.gemini\antigravity\brain\1da90a91-c6e7-4045-9e47-1cdef6456810\scratch'
pool = json.load(open(os.path.join(SC, 'pool_cmn.json'), encoding='utf-8'))
src = open(os.path.join(SC, 'test_levels4.py'), encoding='utf-8').read().split('rows = []')[0]
exec(src)

rows = []
for r in pool:
    s, avg, n, cx, unk = score2(r['de'])
    r['info'] = (s, avg, n, cx, unk)
    rows.append(r)
rows.sort(key=lambda x: x['info'][0])
N = len(rows)
cuts = [0, int(N*0.16), int(N*0.38), int(N*0.61), int(N*0.81), N]
labs = ['A1','A2','B1','B2','C1']

def final_level(r, base_lv):
    s, avg, n, cx, unk = r['info']
    lv = base_lv
    # length caps
    if n <= 6 and lv in ('B1','B2','C1'): lv = 'A2' if avg < 2.2 else 'B1'
    elif n <= 9 and lv in ('B2','C1'): lv = 'B1'
    elif n <= 12 and lv == 'C1': lv = 'B2'
    # long sentence but low score can be B2/C1 if complexity
    if lv == 'A1' and (n > 9 or cx > 0): lv = 'A2'
    return lv

by = defaultdict(list)
for i, r in enumerate(rows):
    bl = next(labs[k] for k in range(5) if cuts[k] <= i < cuts[k+1])
    fl = final_level(r, bl)
    by[fl].append(r)
random.seed(31)
for k in ['A1','A2','B1','B2','C1']:
    arr = by[k]
    print('==', k, len(arr))
    for r in random.sample(arr, min(6, len(arr))):
        s, avg, n, cx, unk = r['info']
        print('   ', f"s={s} avg={avg} n={n} cx={cx} unk={unk} |", r['de'][:100], '=>', r['tr'][:20])
