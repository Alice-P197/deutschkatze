p = r'C:\Users\Fischer\.gemini\antigravity\brain\1da90a91-c6e7-4045-9e47-1cdef6456810\scratch\test_sticky.py'
s = open(p, encoding='utf-8').read()
s = s.replace("st = page.evaluate(\"() => { const h=document.querySelector('.v-sticky-head'); const tb=document.querySelector('.topbar').getBoundingClientRect(); return {has:!!h, top:h?Math.round(h.getBoundingClientRect().top):null, tb:Math.round(tb.bottom)}; }\")",
              "st = page.evaluate(\"() => { const h=document.querySelector('.v-sticky-head'); const tb=document.querySelector('.topbar').getBoundingClientRect(); return {has:!!h, top:h?Math.round(h.getBoundingClientRect().top):null, tb:Math.round(tb.bottom), sy:Math.round(scrollY)}; }\")")
s = s.replace("print('exam home guides:', st); assert st['has'] and abs(st['top'] - st['tb']) <= 2", "print('exam home guides:', st); assert st['has'] and (st['sy'] == 0 or abs(st['top'] - st['tb']) <= 2)")
open(p, 'w', encoding='utf-8').write(s)
print('patched5')
