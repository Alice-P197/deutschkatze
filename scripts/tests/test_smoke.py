import os as _os
_ROOT = _os.path.dirname(_os.path.dirname(_os.path.dirname(_os.path.abspath(__file__))))
_WORK = _os.path.join(_os.path.dirname(_os.path.dirname(_os.path.abspath(__file__))), '_work')
_SCRATCH = _WORK
import os
from playwright.sync_api import sync_playwright

BASE = 'http://127.0.0.1:8899/'
SHOTS = _os.path.join(_WORK, 'shots_smoke')
os.makedirs(SHOTS, exist_ok=True)
CHROME = r'C:\Program Files\Google\Chrome\Application\chrome.exe'

with sync_playwright() as p:
    b = p.chromium.launch(executable_path=CHROME, headless=True, args=['--autoplay-policy=no-user-gesture-required'])
    ctx = b.new_context(viewport={'width': 1440, 'height': 950})
    page = ctx.new_page()
    errors, failed, audios = [], [], []
    page.add_init_script("""
        localStorage.clear();
        localStorage.setItem('schwarzkatze_deutsch_v2', JSON.stringify({
            tier: 1, theme: 'light', sidebarCollapsed: false, onboardingDone: true,
            progress: {grammarMastered:[],vocabMastered:[],readingDone:[],listeningDone:[],typingBest:{wpm:0,accuracy:0,sessions:0,umlautErrors:0},typingMistakes:[],vocabReview:[],examBest:{},activity:{date:'',count:0},streak:{count:1,lastDate:''},lastVisited:[]}
        }));
    """)
    page.on('console', lambda m: errors.append(m.text) if m.type == 'error' else None)
    page.on('pageerror', lambda e: errors.append(str(e)))
    def on_resp(r):
        if r.status >= 400: failed.append(f'{r.status} {r.url}')
        if '/assets/audio/' in r.url: audios.append(f'{r.status} {r.url.split("/assets/")[-1]}')
    page.on('response', on_resp)
    page.goto(BASE, wait_until='domcontentloaded')
    page.wait_for_selector('.dash-top', timeout=8000)
    page.wait_for_timeout(600)

    # all routes
    routes = ['courses', 'srs', 'phonetics', 'grammar', 'vocab', 'reading', 'listening', 'typing', 'writing', 'exam', 'materials', 'corpus', 'report']
    for rt in routes:
        page.evaluate(f"window.App.navigate('{rt}')")
        page.wait_for_timeout(350)
    print('routes ok, errors so far:', errors[:3], 'failed:', failed[:3])

    # grammar g40 play audio
    page.evaluate("window.App.navigate('grammar', {id: 'g40'})")
    page.wait_for_timeout(400)
    audios.clear()
    page.evaluate("document.querySelector('button[data-src]')?.click()")
    page.wait_for_timeout(700)
    print('grammar g40 audio:', audios[:2])

    # phonetics p24 & p40
    page.evaluate("window.App.navigate('phonetics')")
    page.wait_for_selector('.ph-card')
    for key in ['清塞音', '问候、告别']:
        audios.clear()
        page.evaluate("(t) => { const c=[...document.querySelectorAll('.ph-card')].find(x=>x.querySelector('h4')?.textContent.includes(t)); c.querySelector('.ph-play').click(); }", key)
        page.wait_for_timeout(700)
        print('phonetics', key, 'audio:', audios[:2])

    # alphabet umlaut
    audios.clear()
    page.evaluate("document.querySelectorAll('.alpha-cell')[27]?.click()")
    page.wait_for_timeout(600)
    print('alphabet Ä audio:', audios[:2])

    # listening l01
    page.evaluate("window.App.navigate('listening')")
    page.wait_for_selector('.ls-layout')
    page.wait_for_timeout(400)
    audios.clear()
    page.click('#lPlay')
    page.wait_for_timeout(1100)
    print('listening l01 audio:', audios[:2], 'playing:', page.evaluate("document.querySelector('#lPlay')?.classList.contains('is-playing')"))
    page.click('#lPlay')
    page.wait_for_timeout(200)

    # reading r01
    page.evaluate("window.App.navigate('reading')")
    page.wait_for_selector('.ls-layout')
    page.wait_for_timeout(400)
    audios.clear()
    page.click('#rPlay')
    page.wait_for_timeout(1200)
    print('reading r01 audio:', audios[:2], 'speaking word:', page.evaluate("document.querySelector('.de-text .rt-w.is-speaking')?.textContent"))

    # typing + writing
    page.evaluate("window.App.navigate('typing')")
    page.wait_for_timeout(700)
    page.evaluate("window.App.navigate('writing')")
    page.wait_for_timeout(600)

    print('ERRORS:', errors[:6])
    print('FAILED:', failed[:6])
    b.close()
