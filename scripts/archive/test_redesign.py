"""
E2E browser verification for the redesigned 黑喵德语 site.
Covers: entrance animation, onboarding tiers & recommendations, collapsible sidebar,
dark mode, 4-tier model, grammar foundations, full A2/C1 vocab, rich typing modes,
full mock exams (13 papers), materials, corpus, mobile layout, and UI copy compliance.
"""
import os
import json
from playwright.sync_api import sync_playwright

BASE = os.environ.get('GERMAN_SITE_URL', 'http://127.0.0.1:8899/')
SHOTS = r'C:\Users\Fischer\.gemini\antigravity\brain\1da90a91-c6e7-4045-9e47-1cdef6456810\scratch\shots_v2'
os.makedirs(SHOTS, exist_ok=True)

CHROME = next((p for p in [
    r'C:\Program Files\Google\Chrome\Application\chrome.exe',
    r'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe',
] if os.path.exists(p)), None)


def main():
    errors = []
    failed = []
    with sync_playwright() as p:
        args = {'headless': True}
        if CHROME:
            args['executable_path'] = CHROME
            args['args'] = ['--autoplay-policy=no-user-gesture-required']
        browser = p.chromium.launch(**args)
        ctx = browser.new_context(viewport={'width': 1440, 'height': 900})
        page = ctx.new_page()
        page.add_init_script("localStorage.clear();")
        page.on('console', lambda m: errors.append(f'[console] {m.text}') if m.type == 'error' else None)
        page.on('pageerror', lambda e: errors.append(f'[pageerror] {e}'))
        page.on('response', lambda r: failed.append(f'{r.status} {r.url}') if r.status >= 400 else None)

        # 1. Fresh visit -> splash
        page.goto(BASE, wait_until='domcontentloaded')
        page.wait_for_selector('.intro-overlay', timeout=8000)
        page.wait_for_timeout(700)
        page.screenshot(path=os.path.join(SHOTS, '01_splash.png'))
        print('SPLASH OK')

        # Wait for level pick
        page.wait_for_selector('.tier-pick', timeout=6000)
        page.wait_for_timeout(350)
        page.screenshot(path=os.path.join(SHOTS, '02_tier_pick.png'))
        print('TIER PICK OK:', page.locator('.tier-pick').count(), 'tiers')

        # Choose L2 and go to recommendations
        page.click('.tier-pick[data-tier="2"]')
        page.click('#guideNext')
        page.wait_for_selector('.rec-card')
        page.wait_for_timeout(300)
        page.screenshot(path=os.path.join(SHOTS, '03_recommend.png'))
        print('RECOMMEND OK:', page.locator('.rec-card').count(), 'recs')

        page.click('#guideEnter')
        page.wait_for_timeout(900)
        page.wait_for_selector('.dash-top', timeout=8000)
        page.screenshot(path=os.path.join(SHOTS, '04_home_light.png'))
        print('HOME OK, tier select:', page.input_value('#tierSelect'))

        # 2. Collapsible sidebar + dark mode
        w1 = page.evaluate("document.getElementById('sidebar').getBoundingClientRect().width")
        page.click('#collapseBtn')
        page.wait_for_timeout(350)
        w2 = page.evaluate("document.getElementById('sidebar').getBoundingClientRect().width")
        print('SIDEBAR WIDTH:', w1, '->', w2)
        assert w2 < w1 - 80, 'Sidebar did not collapse'
        page.click('#collapseBtn')
        page.wait_for_timeout(300)

        page.click('#themeBtn')
        page.wait_for_timeout(350)
        theme = page.evaluate("document.documentElement.dataset.theme")
        print('THEME:', theme)
        assert theme == 'dark', 'Dark mode not applied'
        page.screenshot(path=os.path.join(SHOTS, '05_home_dark.png'))

        # 3. All routes render (dark)
        routes = ['phonetics', 'grammar', 'vocab', 'reading', 'listening', 'typing', 'exam', 'materials', 'corpus']
        for r in routes:
            page.evaluate(f"window.App.navigate('{r}')")
            page.wait_for_timeout(350)
            title = page.inner_text('.page-title').strip() if page.locator('.page-title').count() else 'NONE'
            print(f'ROUTE {r}: {title}')

        # 4. Grammar foundations
        page.evaluate("window.App.navigate('grammar')")
        page.wait_for_selector('.g-row')
        total_g = page.locator('.g-row').count()
        first_g = page.locator('.g-row').first.inner_text().replace('\n', ' ')
        print('GRAMMAR TOPIC COUNT:', total_g, '| FIRST:', first_g[:40])
        assert total_g >= 34, f'Expected >=34 grammar topics, got {total_g}'
        assert '名词的性' in first_g, 'Grammar does not start with gender basics'
        page.locator('.g-row').first.click()
        page.wait_for_selector('.g-body-wrap')
        page.screenshot(path=os.path.join(SHOTS, '06_grammar_gender.png'))

        # 5. Vocab counts (A2 & C1 coverage)
        stats = page.evaluate("""() => {
            const v = window.DATA_VOCAB || [];
            const c = {};
            let noZh = 0;
            v.forEach(x => { c[x.level] = (c[x.level] || 0) + 1; if (!x.zh) noZh++; });
            return { total: v.length, byLevel: c, noZh };
        }""")
        print('VOCAB STATS:', json.dumps(stats, ensure_ascii=False))
        assert stats['byLevel'].get('A2', 0) >= 1000, f"A2 vocab too small: {stats['byLevel'].get('A2')}"
        assert stats['byLevel'].get('C1', 0) >= 750, f"C1 vocab too small: {stats['byLevel'].get('C1')}"

        page.evaluate("window.App.navigate('vocab')")
        page.wait_for_selector('.v-card')
        page.screenshot(path=os.path.join(SHOTS, '07_vocab_dark.png'))
        # Switch to A2 level filter
        page.click('[data-lv="A2"]')
        page.wait_for_timeout(250)
        print('VOCAB A2 META:', page.locator('.filters .meta-text').last.inner_text())

        # 6. Typing modes
        page.evaluate("window.App.navigate('typing')")
        page.wait_for_selector('#tpTarget')
        page.wait_for_timeout(120)
        chars = page.locator('#tpTarget span').all_inner_texts()
        target = ''.join(' ' if c == '␣' else c for c in chars)
        print('TYPING MEANING TARGET:', repr(target))
        page.evaluate("document.getElementById('tpHidden').focus()")
        page.keyboard.type('x')
        page.wait_for_timeout(120)
        fb = page.inner_text('#tpFb')
        assert '应输入' in fb, f'No error feedback: {fb}'
        for ch in target:
            page.keyboard.type(ch)
            page.wait_for_timeout(10)
        page.wait_for_timeout(600)
        print('TYPING PROGRESS:', page.inner_text('#hudProg'))
        page.screenshot(path=os.path.join(SHOTS, '08_typing_dark.png'))

        for mode in ['audio', 'cloze', 'sentence', 'dictation', 'review']:
            page.click(f'[data-mode="{mode}"]')
            page.wait_for_timeout(300)
            has_target = page.locator('#tpTarget').count() > 0
            has_dict = page.locator('#tpDictInput').count() > 0
            print(f'TYPING MODE {mode}: target={has_target} dict={has_dict}')

        # 7. Exams
        page.evaluate("window.App.navigate('exam')")
        page.wait_for_selector('.exam-card')
        n_papers = page.evaluate("window.ExamEngine.getPapers().length")
        stats_e = page.evaluate("window.ExamEngine.getPapers().map(p => ({id: p.id, q: p.totalQuestions, lv: p.level}))")
        print('EXAM PAPERS:', n_papers, [(x['id'], x['q']) for x in stats_e])
        assert n_papers >= 12
        for x in stats_e:
            assert x['q'] >= 38, f'Paper {x["id"]} too short: {x["q"]}'
        page.screenshot(path=os.path.join(SHOTS, '09_exam_list.png'))
        page.click('.ex-start[data-pid="b1-m1"]')
        page.wait_for_selector('#exSubmit')
        page.wait_for_timeout(250)
        print('EXAM RUNNER:', page.locator('.meta-text').first.inner_text())
        # Answer 3 questions then submit
        for _ in range(3):
            if page.locator('.ex-opt').count():
                page.locator('.ex-opt').first.click()
                page.wait_for_timeout(100)
            if page.locator('#exNextQ').is_enabled():
                page.click('#exNextQ')
                page.wait_for_timeout(100)
        page.click('#exSubmit')
        page.wait_for_selector('.type-result')
        page.wait_for_timeout(300)
        print('EXAM SUMMARY:', page.locator('.type-result h4').inner_text())
        page.screenshot(path=os.path.join(SHOTS, '10_exam_result.png'))

        # Random paper
        page.evaluate("window.App.navigate('exam')")
        page.wait_for_selector('#exRandom')
        page.click('#exRandom')
        page.wait_for_selector('#exSubmit')
        print('RANDOM PAPER OK')

        # 8. Materials & corpus
        page.evaluate("window.App.navigate('materials')")
        page.wait_for_selector('.mat-card')
        print('MATERIALS CARDS:', page.locator('.mat-card').count())
        assert 'Goethe-Zertifikat A2' in page.inner_text('#viewRoot')
        page.evaluate("window.App.navigate('corpus')")
        page.wait_for_selector('.c-row')
        print('CORPUS ROWS:', page.locator('.c-row').count())

        # 9. Mobile
        page.set_viewport_size({'width': 390, 'height': 844})
        page.evaluate("window.App.navigate('home')")
        page.wait_for_timeout(300)
        overflow = page.evaluate('document.documentElement.scrollWidth > document.documentElement.clientWidth + 2')
        print('MOBILE OVERFLOW:', overflow)
        page.screenshot(path=os.path.join(SHOTS, '11_mobile_home.png'))

        # 10. Copy compliance scan (desktop)
        page.set_viewport_size({'width': 1440, 'height': 900})
        banned = ['在这里你可以', '此功能', '点击后将', '纯静态', '无网络请求', '无任何网络', '离线可用', '前端', 'DOM']
        hits = []
        for r in routes:
            page.evaluate(f"window.App.navigate('{r}')")
            page.wait_for_timeout(150)
            txt = page.inner_text('#viewRoot')
            for b in banned:
                if b in txt:
                    hits.append((r, b))
        print('COPY COMPLIANCE HITS:', hits)
        assert not hits, f'Banned copy found: {hits}'

        browser.close()

    print('=== ERRORS ===', len(errors))
    for e in errors[:15]:
        print(' ', e)
    ff = [x for x in failed if 'favicon' not in x]
    print('=== FAILED REQ ===', len(ff))
    for x in ff[:10]:
        print(' ', x)


if __name__ == '__main__':
    main()
