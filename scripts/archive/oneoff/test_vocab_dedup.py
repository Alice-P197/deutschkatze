import os
from playwright.sync_api import sync_playwright
BASE = 'http://127.0.0.1:8899/'
SHOTS = r'C:\Users\Fischer\.gemini\antigravity\brain\1da90a91-c6e7-4045-9e47-1cdef6456810\scratch\shots_vocab'
os.makedirs(SHOTS, exist_ok=True)
CHROME = r'C:\Program Files\Google\Chrome\Application\chrome.exe'
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=CHROME, headless=True)
    ctx = b.new_context(viewport={'width': 1440, 'height': 950})
    page = ctx.new_page()
    errors, failed = [], []
    page.add_init_script("""
        localStorage.clear();
        localStorage.setItem('schwarzkatze_deutsch_v2', JSON.stringify({
            tier: 1, theme: 'light', sidebarCollapsed: false, onboardingDone: true,
            progress: {grammarMastered:[],vocabMastered:[],readingDone:[],listeningDone:[],typingBest:{wpm:0,accuracy:0,sessions:0,umlautErrors:0},typingMistakes:[],vocabReview:[],examBest:{},activity:{date:'',count:0},streak:{count:1,lastDate:''},lastVisited:[]}
        }));
    """)
    page.on('console', lambda m: errors.append(m.text) if m.type == 'error' else None)
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.on('response', lambda r: failed.append(f'{r.status} {r.url}') if r.status >= 400 else None)
    page.goto(BASE, wait_until='domcontentloaded')
    page.wait_for_selector('.dash-top', timeout=8000)
    page.evaluate("window.App.navigate('vocab')")
    page.wait_for_selector('.v-card', timeout=8000)
    page.wait_for_timeout(500)
    info = page.evaluate("""() => {
        const V = window.DATA_VOCAB;
        const norm = s => s.toLowerCase().trim().replace(/\\s+/g, ' ');
        const seen = new Set(); let dup = 0;
        V.forEach(v => { const k = norm(v.de); if (seen.has(k)) dup++; seen.add(k); });
        const cards = [...document.querySelectorAll('.v-card')].map(c => c.textContent.slice(0, 20));
        return {len: V.length, dup, sidebarBadge: document.querySelector('.nav-item[data-route="vocab"] .nav-count')?.textContent, cards: cards.length,
                sample: V.filter(v => ['fehlen','feiern','fernsehen','die Ahnung','stimmen'].includes(v.de)).map(v => v.de + ':' + v.level + ':' + v.zh)};
    }""")
    print('VOCAB:', info)
    # search fehlen -> should yield one card
    inp = page.locator('#vSearch')
    if inp.count():
        inp.fill('fehlen')
        page.wait_for_timeout(400)
        res = page.evaluate("() => [...document.querySelectorAll('.v-card')].map(c => c.querySelector('.v-word, h4')?.textContent)")
        print('search fehlen:', res)
    page.screenshot(path=os.path.join(SHOTS, 'vocab_dedup.png'))
    # typing modes route
    for mode in ['meaning', 'audio', 'cloze', 'sentence', 'dictation', 'review']:
        page.evaluate("window.App.navigate('typing')")
        page.wait_for_timeout(350)
        btn = page.locator(f'[data-mode="{mode}"]')
        if btn.count():
            btn.first.click()
            page.wait_for_timeout(350)
    print('ERRORS:', errors[:5], 'FAILED:', failed[:5])
    b.close()
