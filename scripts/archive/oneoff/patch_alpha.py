p = r'C:\Users\Fischer\Desktop\德语学习\assets\js\data-phonetics-extra.js'
s = open(p, encoding='utf-8').read()
reps = [
    ("ch: 'Ä ä', name: 'ä', ipa: '[ɛː]', audio: 'assets/audio/phonetics/coerll/pho_02_01_awoeue.mp3'",
     "ch: 'Ä ä', name: 'ä', ipa: '[ɛː]', audio: 'assets/audio/phonetics/alpha_ae.mp3'"),
    ("ch: 'Ö ö', name: 'ö', ipa: '[øː]', audio: 'assets/audio/phonetics/coerll/pho_02_01_awoeue.mp3'",
     "ch: 'Ö ö', name: 'ö', ipa: '[øː]', audio: 'assets/audio/phonetics/alpha_oe.mp3'"),
    ("ch: 'Ü ü', name: 'ü', ipa: '[yː]', audio: 'assets/audio/phonetics/coerll/pho_02_01_awoeue.mp3'",
     "ch: 'Ü ü', name: 'ü', ipa: '[yː]', audio: 'assets/audio/phonetics/alpha_ue.mp3'"),
    ("ch: 'ß', name: 'Eszett', ipa: '[ɛsˈtsɛt]', audio: 'assets/audio/phonetics/coerll/pho_03_01_strassenbahn.mp3'",
     "ch: 'ß', name: 'Eszett', ipa: '[ɛsˈtsɛt]', audio: 'assets/audio/phonetics/alpha_ss.mp3'"),
]
for a, b in reps:
    if a not in s:
        print('NOT FOUND:', a[:40])
    s = s.replace(a, b)
open(p, 'w', encoding='utf-8', newline='\n').write(s)
print('done', all(x in s for x in ['alpha_ae', 'alpha_oe', 'alpha_ue', 'alpha_ss']))
