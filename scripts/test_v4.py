"""
E2E for layout polish round:
- 40 readings (8 per level) + 40 listening (8 per level) with clean studio layouts
- Vocab: click card opens detail modal, select mode toggles checkboxes, review set
- Typing: masked recall, hint, strict input, auto-next, round completion, review mode
- No count metrics in page titles (e.g. '40 篇', '31 专题')
"""
import os
from playwright.sync_api import sync_playwright

BASE = os.environ.get('GERMAN_SITE_URL', 'http://127.0.0.1:8899/')
SHOTS = r'C:\Users\Fischer\.gemini\antigravity\brain\1da90a91-c6e7-4045-9e47-1cdef6456810\scratch\shots_v4'
os.makedirs(SHOTS, exist_ok=True)
CHROME = r'C:\Program Files\Google\Chrome\Application\chrome.exe'


def main():
    errors, failed = [], []
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path=CHROME, headless=True, args=['--autoplay-policy=no-user-gesture-required'])
        ctx = b.new_context(viewport={'width': 1440, 'height': 900})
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
        page.wait_for_timeout(1200)

        # Reading layout & data
        page.evaluate("window.App.navigate('reading')")
        page.wait_for_selector('.ls-layout')
        page.wait_for_timeout(400)
        rc = page.evaluate("""() => { const c={}; window.DATA_READING.forEach(r=>c[r.level]=(c[r.level]||0)+1); return {total: window.DATA_READING.length, c}; }""")
        print('READING:', rc)
        title_r = page.inner_text('.page-title').strip()
        print('READING TITLE:', title_r)
        assert rc['total'] == 40 and all(v == 8 for v in rc['c'].values())
        assert '篇' not in title_r, f'Count leaked into title: {title_r}'
        page.screenshot(path=os.path.join(SHOTS, '01_reading.png'))
        # switch to a long C1 reading
        page.click('.seg-btn[data-lv="4"]')
        page.wait_for_timeout(300)
        page.locator('.ls-item').first.click()
        page.wait_for_timeout(300)
        page.click('#rZh')
        page.wait_for_timeout(250)
        page.screenshot(path=os.path.join(SHOTS, '02_reading_c1.png'))

        # Listening layout & data
        page.evaluate("window.App.navigate('listening')")
        page.wait_for_selector('.ls-layout')
        page.wait_for_timeout(400)
        lc = page.evaluate("""() => { const c={}; window.DATA_LISTENING.forEach(r=>c[r.level]=(c[r.level]||0)+1); return {total: window.DATA_LISTENING.length, c}; }""")
        print('LISTENING:', lc)
        title_l = page.inner_text('.page-title').strip()
        print('LISTENING TITLE:', title_l)
        assert lc['total'] == 40 and all(v == 8 for v in lc['c'].values())
        assert '篇' not in title_l
        page.screenshot(path=os.path.join(SHOTS, '03_listening.png'))
        page.click('.seg-btn[data-lv="4"]')
        page.wait_for_timeout(300)
        page.locator('.ls-item').nth(5).click()
        page.wait_for_timeout(250)
        page.click('#lZh')
        page.wait_for_timeout(250)
        page.screenshot(path=os.path.join(SHOTS, '04_listening_c1.png'))

        # Vocab: clean cards (no checkbox visible by default), click opens detail modal
        page.evaluate("window.App.navigate('vocab')")
        page.wait_for_selector('.v-card')
        page.wait_for_timeout(300)
        assert page.locator('.v-sel').count() == 0, 'Checkboxes should be hidden by default'
        page.screenshot(path=os.path.join(SHOTS, '05_vocab_clean.png'))
        page.locator('.v-card').first.click()
        page.wait_for_selector('.vd-modal')
        page.wait_for_timeout(250)
        print('VOCAB DETAIL:', page.locator('.vd-word').inner_text(), '|', page.locator('.vd-zh').inner_text())
        page.screenshot(path=os.path.join(SHOTS, '06_vocab_detail.png'))
        page.click('#vdReview')
        page.click('#vdClose')
        page.wait_for_timeout(200)
        # select mode
        page.click('#selToggle')
        page.wait_for_timeout(250)
        assert page.locator('.v-sel').count() > 0
        page.locator('.v-sel').nth(1).click()
        page.wait_for_timeout(200)
        page.screenshot(path=os.path.join(SHOTS, '07_vocab_selectmode.png'))
        print('REVIEW BUTTON:', page.inner_text('#selReviewStudy'))

        # Typing: review mode uses selected words; auto-next and completion
        page.click('#selReviewType')
        page.wait_for_selector('#tpTarget')
        page.wait_for_timeout(250)
        assert page.locator('.mask-slot').count() > 0, 'Masked slots expected in recall mode'
        print('MASKED SLOTS:', page.locator('.mask-slot').count(), '| feedback initial:', repr(page.inner_text('#tpFb')))
        page.screenshot(path=os.path.join(SHOTS, '08_typing_masked.png'))
        # Grab target from DOM state indirectly: use hint to reveal remaining -> triggers finish
        target_len = len(page.locator('.mask-slot').all()) + len([x for x in page.locator('#tpTarget .mask-space').all()])
        # Type first char correctly via hint + auto-complete remainder
        page.click('#tpHintBtn')
        page.wait_for_timeout(100)
        # Press hints until complete
        for _ in range(60):
            if page.locator('.type-result').count() or page.locator('#tpFb.ok').count():
                break
            if page.locator('#tpHintBtn').count():
                page.click('#tpHintBtn')
                page.wait_for_timeout(40)
        page.wait_for_timeout(250)
        print('AFTER HINT PROGRESS:', page.locator('.type-progress-head .meta-text').first.inner_text())

        # Typing sentence mode
        page.click('[data-mode="sentence"]')
        page.wait_for_selector('#tpTarget')
        page.wait_for_timeout(250)
        chars = page.locator('#tpTarget span').all_inner_texts()
        target = ''.join(' ' if c in ('␣', '\xa0') else c for c in chars)
        print('SENTENCE TARGET:', repr(target[:48]))
        for ch in target:
            page.keyboard.type(ch)
            page.wait_for_timeout(8)
        page.wait_for_timeout(650)
        print('SENTENCE PROGRESS:', page.locator('.type-progress-head .meta-text').first.inner_text())
        page.screenshot(path=os.path.join(SHOTS, '09_typing_sentence.png'))

        # Grammar cards title has no count
        page.evaluate("window.App.navigate('grammar')")
        page.wait_for_selector('.g-card')
        tg = page.inner_text('.page-title').strip()
        print('GRAMMAR TITLE:', tg)
        assert '专题' not in tg and '张' not in tg
        page.screenshot(path=os.path.join(SHOTS, '10_grammar_cards.png'))

        # Nav counts hydrated
        nav_vocab = page.inner_text('#navVocabCount')
        nav_read = page.inner_text('#navReadingCount')
        nav_list = page.inner_text('#navListeningCount')
        print('NAV COUNTS vocab/read/listen:', nav_vocab, nav_read, nav_list)

        print('ERRORS:', len(errors), errors[:5])
        print('FAILED:', len(failed), failed[:5])
        b.close()


if __name__ == '__main__':
    main()
