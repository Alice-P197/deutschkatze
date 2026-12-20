import io
p = r'C:\Users\Fischer\Desktop\德语学习\assets\js\data-phonetics-more.js'
s = open(p, encoding='utf-8').read()
reps = [
    ("{ a: 'die Zeit [tsaɪ̯t] 时间', b: 'das Seit (seit) [zaɪ̯t] 自从', tip: 'z [ts] vs s [z]' }",
     "{ a: 'die Zeit [tsaɪ̯t] 时间', b: 'seit [zaɪ̯t] 自从', tip: 'z 读 [ts]，词首 s 浊化读 [z]' }"),
    ("{ a: 'die Kasse [ˈkasə] 收银台', b: 'die Kasse?', tip: 'ss 前短元音' }",
     "{ a: 'das Schloss [ʃlɔs] 城堡', b: 'die Rose [ˈʁoːzə] 玫瑰', tip: '词尾 ss 读清音 [s]，元音间 s 浊化读 [z]' }"),
    ("{ a: 'das Knie [kniː] 膝', b: 'die Knie?', tip: '词首 kn 两个辅音都发' }",
     "{ a: 'das Knie [kniː] 膝盖', b: 'der Knopf [knɔpf] 纽扣', tip: '词首 kn 两个辅音都要读出 [kn]' }"),
]
for a, b in reps:
    if a not in s:
        print('NOT FOUND:', a[:50])
    s = s.replace(a, b)
open(p, 'w', encoding='utf-8', newline='\n').write(s)
print('patched phonetics minimal pairs')
