p = r'C:\Users\Fischer\.gemini\antigravity\brain\1da90a91-c6e7-4045-9e47-1cdef6456810\scratch\test_sticky.py'
s = open(p, encoding='utf-8').read()
s = s.replace("window.scrollTo({top: 900, behavior: 'instant'})", "window.scrollTo({top: 320, behavior: 'instant'})")
s = s.replace("window.scrollTo({top: 600, behavior: 'instant'})", "window.scrollTo({top: 300, behavior: 'instant'})")
open(p, 'w', encoding='utf-8').write(s)
print('patched test')
