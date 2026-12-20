p = r'C:\Users\Fischer\.gemini\antigravity\brain\1da90a91-c6e7-4045-9e47-1cdef6456810\scratch\test_sticky.py'
s = open(p, encoding='utf-8').read()
s = s.replace("document.querySelector('.ls-layout') ? Math.round(document.querySelector('.ls-layout').getBoundingClientRect().bottom) : null",
              "(document.querySelector('.ls-layout') || document.querySelector('.course-layout')) ? Math.round((document.querySelector('.ls-layout') || document.querySelector('.course-layout')).getBoundingClientRect().bottom) : null")
s = s.replace("st['layoutBottom'] > st['innerH'] + 2", "st['layoutBottom'] is not None and st['layoutBottom'] > st['innerH'] + 2")
open(p, 'w', encoding='utf-8').write(s)
print('patched3')
