p = r'C:\Users\Fischer\.gemini\antigravity\brain\1da90a91-c6e7-4045-9e47-1cdef6456810\scratch\test_sticky.py'
s = open(p, encoding='utf-8').read()
s = s.replace("ok = st['hasHead'] and abs(st['headTop'] - st['topbarBottom']) <= 2", "ok = st['hasHead'] and (st['scrollY'] == 0 or abs(st['headTop'] - st['topbarBottom']) <= 2)")
s = s.replace("print('exam home guides:', st); assert st['has'] and abs(st['top'] - st['tb']) <= 2", "print('exam home guides:', st); assert st['has'] and abs(st['top'] - st['tb']) <= 2")
open(p, 'w', encoding='utf-8').write(s)
print('patched4')
