import os as _os
_ROOT = _os.path.dirname(_os.path.dirname(_os.path.dirname(_os.path.abspath(__file__))))
_WORK = _os.path.join(_os.path.dirname(_os.path.dirname(_os.path.abspath(__file__))), '_work')
_SCRATCH = _WORK
import os
from playwright.sync_api import sync_playwright

BASE = 'http://127.0.0.1:8899/'
CHROME = r'C:\Program Files\Google\Chrome\Application\chrome.exe'
SHOTS = _os.path.join(_WORK, 'shots_sync')
os.makedirs(SHOTS, exist_ok=True)

def main():
    errors, failed, reqs = [], [], []
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path=CHROME, headless=True, args=['--autoplay-policy=no-user-gesture-required'])
        ctx = b.new_context(viewport={'width': 1440, 'height': 950})
        page = ctx.new_page()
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
            if '/assets/audio/' in r.url: reqs.append(f'{r.status} {r.url.split("/assets/")[-1]}')
        page.on('response', on_resp)
        page.goto(BASE, wait_until='domcontentloaded')
        page.wait_for_selector('.dash-top', timeout=8000)

        # Writing -> speaking toggle
        page.evaluate("window.App.navigate('writing')")
        page.wait_for_timeout(500)
        if page.locator('#toggleSpeak').count():
            page.click('#toggleSpeak')
            page.wait_for_timeout(500)
        print('SPEAK VIEW title:', page.evaluate("document.querySelector('.page-title')?.textContent"))
        for sp in ['sp01', 'sp02', 'sp10', 'sp11']:
            page.evaluate(f"document.querySelector('.ls-item[data-sid=\"{sp}\"]')?.click()")
            page.wait_for_timeout(300)
            sent = page.evaluate("document.querySelector('.sp-sentence')?.textContent")
            reqs.clear()
            page.click('#spPlay')
            page.wait_for_timeout(900)
            playing = page.evaluate("document.querySelector('#spPlay')?.classList.contains('is-playing')")
            print(sp, '|', sent, '| playing:', playing, '| audio reqs:', reqs[:2])
            page.screenshot(path=os.path.join(SHOTS, f'speak_{sp}.png'))
            page.click('#spPlay')
            page.wait_for_timeout(300)

        # Phonetics: click a chip on p24-ish and p40 cards
        page.evaluate("window.App.navigate('phonetics')")
        page.wait_for_selector('.ph-card')
        info = page.evaluate("""() => {
            const cards = [...document.querySelectorAll('.ph-card')];
            const res = [];
            cards.forEach(c => { const chips = [...c.querySelectorAll('.ph-play')]; const srcs = chips.map(x=>x.dataset.src);
                const gen = srcs.filter(s => /p(2[4-9]|3\\d|40)_\\d\\.mp3$/.test(s));
                if (gen.length) res.push({t: c.querySelector('h4')?.textContent, gen});
            });
            return {total: cards.length, withNew: res.length, first: res.slice(0,2), last: res.slice(-2)};
        }""")
        print('PHONETICS cards:', info['total'], 'cards using new audio:', info['withNew'])
        print(' first:', info['first'])
        print(' last:', info['last'])
        # click p40 first chip
        reqs.clear()
        page.evaluate("() => { const cards=[...document.querySelectorAll('.ph-card')]; const c=cards.find(x=>x.querySelector('h4')?.textContent.includes('问候')); c.querySelector('.ph-play').click(); }")
        page.wait_for_timeout(900)
        print('p40 chip req:', reqs[:2], 'playing:', page.evaluate("document.querySelectorAll('.ph-card .ph-play.is-playing').length"))

        # Grammar detail audio
        page.evaluate("window.App.navigate('grammar', {id: 'g40'})")
        page.wait_for_timeout(500)
        g = page.evaluate("() => ({buttons: [...document.querySelectorAll('button[data-src]')].map(b => b.dataset.src).slice(0,3)})")
        print('GRAMMAR g40 buttons:', g)
        reqs.clear()
        page.evaluate("document.querySelector('button[data-src]')?.click()")
        page.wait_for_timeout(900)
        print('grammar audio req:', reqs[:2], 'playing:', page.evaluate("document.querySelectorAll('button.is-playing').length"))

        print('ERRORS:', errors[:5], 'FAILED:', failed[:5])
        assert not errors and not failed, (errors, failed)
        b.close()

if __name__ == '__main__':
    main()
