import os
from playwright.sync_api import sync_playwright
BASE = 'http://127.0.0.1:8899/'
SHOTS = r'C:\Users\Fischer\.gemini\antigravity\brain\1da90a91-c6e7-4045-9e47-1cdef6456810\scratch\shots_new'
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
            progress: {grammarMastered:[],vocabMastered:[],readingDone:[],listeningDone:[],typingBest:{wpm:0,accuracy:0,sessions:0,umlautErrors:0},typingMistakes:[],vocabReview:[],examBest:{},activity:{date:'',count:0},streak:{count:1,lastDate:''},checkins:{},lastVisited:[]}
        }));
    """)
    page.on('console', lambda m: errors.append(m.text) if m.type == 'error' else None)
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.on('response', lambda r: failed.append(f'{r.status} {r.url}') if r.status >= 400 else None)
    page.goto(BASE, wait_until='domcontentloaded')
    page.wait_for_selector('.dash-top', timeout=8000)
    page.wait_for_timeout(600)
    info = page.evaluate("""() => {
        const V = window.DATA_VOCAB; const c = {};
        V.forEach(v => c[v.level] = (c[v.level]||0)+1);
        return {vocab: V.length, c, cmn: (window.TATOEBA_DE_CMN||[]).length, eng: (window.TATOEBA_DE_ENG||[]).length,
                cmnLv: Object.fromEntries(['A1','A2','B1','B2','C1'].map(l=>[l,(window.TATOEBA_DE_CMN||[]).filter(x=>x.level===l).length])),
                engLv: Object.fromEntries(['A1','A2','B1','B2','C1'].map(l=>[l,(window.TATOEBA_DE_ENG||[]).filter(x=>x.level===l).length])),
                navVocab: document.getElementById('navVocabCount')?.textContent, navCorpus: document.getElementById('navCorpusCount')?.textContent,
                dictKeys: Object.keys(window.DICT_FULL||{}).length};
    }""")
    print('INFO:', info)
    # vocab search Montag
    page.evaluate("window.App.navigate('vocab')")
    page.wait_for_selector('.v-card', timeout=8000)
    page.wait_for_timeout(400)
    page.locator('#vSearch').fill('Montag')
    page.wait_for_timeout(500)
    res = page.evaluate("() => [...document.querySelectorAll('.v-card')].slice(0,4).map(c => c.textContent.replace(/\\s+/g,' ').slice(0,90))")
    print('VOCAB search Montag:', res)
    page.screenshot(path=os.path.join(SHOTS, 'vocab_search.png'))
    # open first card detail
    page.locator('.v-card').first.click()
    page.wait_for_timeout(500)
    modal = page.evaluate("() => document.querySelector('.vd-modal')?.textContent.replace(/\\s+/g,' ').slice(0,400)")
    print('MODAL:', modal)
    page.screenshot(path=os.path.join(SHOTS, 'vocab_modal.png'))
    page.keyboard.press('Escape')
    page.wait_for_timeout(200)

    # standards
    page.evaluate("window.App.navigate('standards')")
    page.wait_for_timeout(600)
    tabs = page.evaluate("() => [...document.querySelectorAll('.std-tab')].map(t => t.textContent.replace(/\\s+/g,' ').trim())")
    print('STD TABS:', tabs)
    page.click('.std-tab[data-code="C1"]')
    page.wait_for_timeout(400)
    page.screenshot(path=os.path.join(SHOTS, 'standards_c1_v2.png'))

    # corpus
    page.evaluate("window.App.navigate('corpus')")
    page.wait_for_selector('.c-row', timeout=8000)
    page.wait_for_timeout(400)
    print('CORPUS title:', page.inner_text('.page-title'))
    page.click('[data-tf="4"]')
    page.wait_for_timeout(500)
    cnt = page.inner_text('.filters .meta-text')
    print('CORPUS L4 count:', cnt)
    rows = page.evaluate("() => [...document.querySelectorAll('.c-row')].slice(0,3).map(r => r.textContent.replace(/\\s+/g,' ').trim().slice(0,120))")
    print('CORPUS L4 rows:', rows)
    page.screenshot(path=os.path.join(SHOTS, 'corpus_l4.png'))
    # new word detail in dict check e.g. 'September'
    page.evaluate("window.App.navigate('vocab')")
    page.wait_for_timeout(500)
    page.locator('#vSearch').fill('September')
    page.wait_for_timeout(400)
    r2 = page.evaluate("() => [...document.querySelectorAll('.v-card')].slice(0,3).map(c => c.textContent.replace(/\\s+/g,' ').slice(0,80))")
    print('VOCAB September:', r2)
    print('ERRORS:', errors[:6], 'FAILED:', failed[:6])
    b.close()
