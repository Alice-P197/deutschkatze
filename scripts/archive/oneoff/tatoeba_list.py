import requests, re
H = {'User-Agent': 'Mozilla/5.0'}
for lang in ['deu', 'cmn']:
    t = requests.get(f'https://downloads.tatoeba.org/exports/per_language/{lang}/', headers=H, timeout=20).text
    print('===', lang)
    for m in re.findall(r'href="([^"]+)"[^<]*</a>\s+[\d\-]+ [\d:]+\s+(\d+)', t):
        name, size = m
        if '_sentences' in name or (lang == 'deu' and ('cmn' in name or 'eng' in name)) or (lang == 'cmn' and 'deu' in name):
            print(name, size)
