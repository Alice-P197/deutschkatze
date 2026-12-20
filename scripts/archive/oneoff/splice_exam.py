p = r'C:\Users\Fischer\Desktop\德语学习\assets\js\views-exam.js'
s = open(p, encoding='utf-8', newline='').read()
start = s.find('  window.Views.exam = function (root) {')
end = s.find('  /* ======================================================================\n     2. MATERIALS')
assert start > 0 and end > start, (start, end)
new_block = open(r'C:\Users\Fischer\.gemini\antigravity\brain\1da90a91-c6e7-4045-9e47-1cdef6456810\scratch\views_exam_new.js', encoding='utf-8').read()
s2 = s[:start] + new_block + s[end:]
open(p, 'w', encoding='utf-8', newline='').write(s2)
print('spliced', len(s), '->', len(s2))
