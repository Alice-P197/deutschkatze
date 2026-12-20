import os as _os
_ROOT = _os.path.dirname(_os.path.dirname(_os.path.dirname(_os.path.abspath(__file__))))
_WORK = _os.path.join(_os.path.dirname(_os.path.dirname(_os.path.abspath(__file__))), '_work')
_SCRATCH = _WORK
import os
from playwright.sync_api import sync_playwright

BASE = 'http://127.0.0.1:8899/'
SHOTS = _os.path.join(_WORK, 'shots_layout')
os.makedirs(SHOTS, exist_ok=True)
CHROME = r'C:\Program Files\Google\Chrome\Application\chrome.exe'

with sync_playwright() as p:
    b = p.chromium.launch(executable_path=CHROME, headless=True, args=['--autoplay-policy=no-user-gesture-required'])
    ctx = b.new_context(viewport={'width': 1440, 'height': 950})
    page = ctx.new_page()
    errors = []
    page.add_init_script("""
        localStorage.clear();
        localStorage.setItem('schwarzkatze_deutsch_v2', JSON.stringify({
            tier: 1, theme: 'light', sidebarCollapsed: false, onboardingDone: true,
            progress: {grammarMastered:[],vocabMastered:[],readingDone:[],listeningDone:[],typingBest:{wpm:24,accuracy:98,sessions:1,umlautErrors:0},typingMistakes:[],vocabReview:[],examBest:{},activity:{date:'',count:0},streak:{count:1,lastDate:''},lastVisited:[]}
        }));
    """)
    page.on('console', lambda m: errors.append(m.text) if m.type == 'error' else None)
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.goto(BASE, wait_until='domcontentloaded')
    page.wait_for_selector('.dash-top', timeout=8000)

    page.evaluate("window.App.navigate('typing')")
    page.wait_for_selector('.type-layout')
    page.wait_for_timeout(500)
    m = page.evaluate("""() => {
        const r = s => { const e = document.querySelector(s); if(!e) return null; const b = e.getBoundingClientRect(); return {w: Math.round(b.width), h: Math.round(b.height), y: Math.round(b.y)}; };
        return {layout: r('.type-layout'), stage: r('.type-stage'), target: r('.type-target'), prompt: r('.type-prompt'), side: r('.type-side'), docH: document.documentElement.scrollHeight};
    }""")
    print('TYPING:', m)
    page.screenshot(path=os.path.join(SHOTS, 'typing.png'))

    # try writing mode in typing to check modal/long text
    page.click('[data-mode="sentence"]')
    page.wait_for_timeout(500)
    page.screenshot(path=os.path.join(SHOTS, 'typing_sentence.png'))

    page.evaluate("window.App.navigate('writing')")
    page.wait_for_selector('.write-layout')
    page.wait_for_timeout(500)
    w = page.evaluate("""() => {
        const r = s => { const e = document.querySelector(s); if(!e) return null; const b = e.getBoundingClientRect(); return {w: Math.round(b.width), h: Math.round(b.height), y: Math.round(b.y)}; };
        return {layout: r('.write-layout'), main: r('.write-main'), ta: r('#wrText'), side: r('.write-side'), docH: document.documentElement.scrollHeight};
    }""")
    print('WRITING:', w)
    page.screenshot(path=os.path.join(SHOTS, 'writing.png'))
    print('ERRORS:', errors[:5])
    b.close()
