import os as _os
_ROOT = _os.path.dirname(_os.path.dirname(_os.path.dirname(_os.path.abspath(__file__))))
_WORK = _os.path.join(_os.path.dirname(_os.path.dirname(_os.path.abspath(__file__))), '_work')
_SCRATCH = _WORK
import os
from playwright.sync_api import sync_playwright
BASE = 'http://127.0.0.1:8899/'
SHOTS = _os.path.join(_WORK, 'shots_new')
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
    page.wait_for_timeout(500)
    print('dash checkin btn:', page.locator('#dashCheckin').count())
    page.click('#dashCheckin')
    page.wait_for_timeout(500)
    st = page.evaluate("JSON.parse(localStorage.getItem('schwarzkatze_deutsch_v2')).progress.checkins")
    print('checkins after click:', st)
    page.screenshot(path=os.path.join(SHOTS, 'home_checkin.png'))
    page.click('.nav-item[data-route="checkin"]')
    page.wait_for_timeout(600)
    print('checkin view title:', page.inner_text('.page-title'))
    page.screenshot(path=os.path.join(SHOTS, 'checkin.png'))
    page.click('.nav-item[data-route="standards"]')
    page.wait_for_timeout(600)
    print('standards title:', page.inner_text('.page-title'))
    page.screenshot(path=os.path.join(SHOTS, 'standards_a1.png'))
    page.click('.std-tab[data-code="C1"]')
    page.wait_for_timeout(400)
    page.screenshot(path=os.path.join(SHOTS, 'standards_c1.png'))
    print('ERRORS:', errors[:5], 'FAILED:', failed[:5])
    b.close()
