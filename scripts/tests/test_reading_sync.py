import os as _os
_ROOT = _os.path.dirname(_os.path.dirname(_os.path.dirname(_os.path.abspath(__file__))))
_WORK = _os.path.join(_os.path.dirname(_os.path.dirname(_os.path.abspath(__file__))), '_work')
_SCRATCH = _WORK
import os, sys, json
from playwright.sync_api import sync_playwright

BASE = 'http://127.0.0.1:8899/'
SHOTS = _os.path.join(_WORK, 'shots_sync')
os.makedirs(SHOTS, exist_ok=True)
CHROME = r'C:\Program Files\Google\Chrome\Application\chrome.exe'
RID = sys.argv[1] if len(sys.argv) > 1 else None

def main():
    errors, failed = [], []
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
        page.on('response', lambda r: failed.append(f'{r.status} {r.url}') if r.status >= 400 else None)

        page.goto(BASE, wait_until='domcontentloaded')
        page.wait_for_selector('.dash-top', timeout=8000)
        page.evaluate("window.App.navigate('reading')")
        page.wait_for_selector('.ls-layout')
        page.wait_for_timeout(500)
        if RID:
            page.evaluate(f"document.querySelector('.ls-item[data-rid=\"{RID}\"]')?.click()")
            page.wait_for_timeout(400)

        info = page.evaluate("""() => {
            const p = document.querySelector('.de-text p');
            const cs = getComputedStyle(p);
            const words = document.querySelectorAll('.de-text .rt-w');
            return {textAlign: cs.textAlign, textJustify: cs.textJustify, hyphens: cs.hyphens, lang: p.lang,
                    words: words.length, gloss: document.querySelectorAll('.de-text .rt-w.gloss').length,
                    title: document.querySelector('.ls-title').textContent,
                    hasSync: document.querySelector('.de-text').classList.contains('has-sync'),
                    firstWords: [...words].slice(0,8).map(w=>w.textContent).join(' ')};
        }""")
        print('INFO:', info)
        assert info['textAlign'] == 'justify', info
        assert info['words'] > 10
        assert info['hasSync'], 'timing not loaded for this reading'

        # click play
        page.click('#rPlay')
        seq = []
        for i in range(16):
            page.wait_for_timeout(220)
            st = page.evaluate("""() => {
                const el = document.querySelector('.de-text .rt-w.is-speaking');
                return {word: el ? el.textContent : null, idx: el ? +el.dataset.w : -1, playing: document.querySelector('#rPlay').classList.contains('is-playing')};
            }""")
            seq.append((st['idx'], st['word'], st['playing']))
        print('SEQ:', seq)
        uniq = []
        for idx, w, _ in seq:
            if not uniq or uniq[-1] != idx: uniq.append(idx)
        print('UNIQUE WORDS IN ORDER:', uniq)
        assert seq[-1][2], 'audio not playing'
        assert len(uniq) >= 3, f'highlight not advancing: {seq}'
        page.screenshot(path=os.path.join(SHOTS, f'sync_{RID or "first"}_playing.png'))

        # click a later word to seek
        target = page.evaluate("""() => {
            const words = [...document.querySelectorAll('.de-text .rt-w')];
            const w = words[Math.min(20, words.length-1)];
            w.click();
            return {idx: +w.dataset.w, text: w.textContent};
        }""")
        page.wait_for_timeout(900)
        after = page.evaluate("""() => {
            const el = document.querySelector('.de-text .rt-w.is-speaking');
            return {word: el ? el.textContent : null, idx: el ? +el.dataset.w : -1, playing: document.querySelector('#rPlay').classList.contains('is-playing')};
        }""")
        print('SEEK TARGET:', target, 'AFTER:', after)
        assert after['playing'], 'not playing after word seek'
        assert abs(after['idx'] - target['idx']) <= 4, f"seek highlight off: {after} vs {target}"

        # stop via button
        page.click('#rPlay')
        page.wait_for_timeout(500)
        stopped = page.evaluate("""() => ({speaking: document.querySelectorAll('.de-text .rt-w.is-speaking').length, playing: document.querySelector('#rPlay').classList.contains('is-playing'), text: document.querySelector('#rPlay').textContent})""")
        print('STOPPED:', stopped)
        assert stopped['speaking'] == 0 and not stopped['playing'], stopped

        # play again and wait natural end is too long; just check no console errors
        print('ERRORS:', errors[:5], 'FAILED:', failed[:5])
        assert not errors and not failed
        b.close()

if __name__ == '__main__':
    main()
