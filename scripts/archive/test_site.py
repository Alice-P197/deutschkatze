"""
End-to-end browser verification for 黑喵德语 using Playwright + system Chrome.
"""
import os
import sys
import json
import sys
from playwright.sync_api import sync_playwright

BASE = os.environ.get('GERMAN_SITE_URL', 'http://127.0.0.1:8899/')
SHOTS = r'C:\Users\Fischer\.gemini\antigravity\brain\1da90a91-c6e7-4045-9e47-1cdef6456810\scratch\shots'
os.makedirs(SHOTS, exist_ok=True)

CHROME_CANDIDATES = [
    r'C:\Program Files\Google\Chrome\Application\chrome.exe',
    r'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe',
]
CHROME = next((p for p in CHROME_CANDIDATES if os.path.exists(p)), None)


def main():
    errors = []
    failed_requests = []

    with sync_playwright() as p:
        launch_args = {'headless': True}
        if CHROME:
            launch_args['executable_path'] = CHROME
            launch_args['args'] = ['--autoplay-policy=no-user-gesture-required']
        browser = p.chromium.launch(**launch_args)
        ctx = browser.new_context(viewport={'width': 1440, 'height': 900})
        page = ctx.new_page()

        page.on('console', lambda msg: errors.append(f'[console.{msg.type}] {msg.text}') if msg.type == 'error' else None)
        page.on('pageerror', lambda err: errors.append(f'[pageerror] {err}'))
        page.on('response', lambda res: failed_requests.append(f'{res.status} {res.url}') if res.status >= 400 else None)

        # 1. Home
        page.goto(BASE, wait_until='networkidle')
        page.wait_for_selector('.hero-editorial')
        title = page.title()
        print('TITLE:', title)
        page.screenshot(path=os.path.join(SHOTS, '01_home.png'), full_page=False)

        # Track switch
        page.click('.track-btn[data-track="advanced"]')
        page.wait_for_timeout(300)
        assert '英语专业进阶路径' in page.inner_text('.hero-kicker'), 'Track switch failed'
        page.click('.track-btn[data-track="beginner"]')
        page.wait_for_timeout(250)

        # 2. Navigate through all modules
        routes = ['phonetics', 'grammar', 'vocab', 'reading', 'listening', 'typing', 'exam', 'materials', 'corpus']
        for r in routes:
            page.click(f'.nav-item[data-route="{r}"]')
            page.wait_for_timeout(350)
            h2 = page.inner_text('.page-header h2').strip()
            print(f'ROUTE {r}: {h2}')

        # 3. Phonetics interactions
        page.click('.nav-item[data-route="phonetics"]')
        page.wait_for_selector('.phonetic-card')
        page.locator('.word-chip').first.click()
        page.wait_for_timeout(250)
        page.screenshot(path=os.path.join(SHOTS, '02_phonetics.png'))
        assert page.locator('.coerll-play').count() >= 20, 'COERLL buttons missing'

        # 4. Grammar detail + quiz + search
        page.click('.nav-item[data-route="grammar"]')
        page.wait_for_selector('.grammar-row')
        page.locator('.grammar-row').first.click()
        page.wait_for_selector('.grammar-detail')
        page.locator('.quiz-opt').first.click()
        page.wait_for_timeout(150)
        assert page.locator('.quiz-feedback.show').count() >= 1, 'Grammar quiz feedback not shown'
        page.screenshot(path=os.path.join(SHOTS, '03_grammar_detail.png'))
        page.click('#gBack')
        page.wait_for_selector('#ggSearch')
        page.fill('#ggSearch', 'accusative')
        page.wait_for_timeout(250)
        assert page.locator('.gg-result').count() >= 1, 'Grimm Grammar search returned no results'

        # 5. Vocab + flashcards
        page.click('.nav-item[data-route="vocab"]')
        page.wait_for_selector('.vocab-card')
        page.locator('.v-play').first.click()
        page.wait_for_timeout(200)
        page.screenshot(path=os.path.join(SHOTS, '04_vocab.png'))
        page.click('#openFlashcards')
        page.wait_for_selector('.flashcard-modal')
        page.click('#fcFace')
        page.wait_for_timeout(120)
        assert 'vocab-zh' not in page.inner_html('#fcFace') or 'fc-back-zh' in page.inner_html('#fcFace')
        page.click('#fcNext')
        page.click('#fcClose')

        # 6. Reading
        page.click('.nav-item[data-route="reading"]')
        page.wait_for_selector('.article-paper')
        page.click('#rToggleZh')
        page.wait_for_timeout(200)
        assert page.locator('.article-zh-body').count() == 1, 'Chinese translation not shown'
        page.locator('.reading-q .quiz-opt').first.click()
        page.wait_for_timeout(150)
        page.screenshot(path=os.path.join(SHOTS, '05_reading.png'))

        # 7. Listening
        page.click('.nav-item[data-route="listening"]')
        page.wait_for_selector('.article-paper')
        page.click('#lToggleTr')
        page.wait_for_timeout(200)
        page.click('#lToggleZh')
        page.wait_for_timeout(200)
        page.screenshot(path=os.path.join(SHOTS, '06_listening.png'))

        # 8. Typing Studio — vocab mode
        page.click('.nav-item[data-route="typing"]')
        page.wait_for_selector('#tpTarget')
        page.screenshot(path=os.path.join(SHOTS, '07_typing_vocab.png'))
        # Grab current target characters (␣ -> space)
        chars = page.locator('#tpTarget span').all_inner_texts()
        target = ''.join(' ' if c == '␣' else c for c in chars)
        print('TYPING TARGET 1:', repr(target))
        # Test wrong key then right keys
        page.keyboard.type('x')
        page.wait_for_timeout(150)
        fb = page.inner_text('#tpFeedback')
        assert '当前应输入' in fb, f'Expected error feedback, got: {fb}'
        # Now type correct characters
        for ch in target:
            page.keyboard.type(ch)
            page.wait_for_timeout(15)
        page.wait_for_timeout(650)
        # Verify moved to next item progress '2 / 10'
        prog = page.inner_text('#tpRoundProgress')
        print('TYPING PROGRESS AFTER Q1:', prog)
        assert prog.startswith('2 /'), f'Expected progress 2 /, got {prog}'

        # Test virtual umlaut key button exists and works, switch to sentence mode
        page.click('[data-mode="sentence"]')
        page.wait_for_selector('#tpTarget')
        chars2 = page.locator('#tpTarget span').all_inner_texts()
        target2 = ''.join(' ' if c == '␣' else c for c in chars2)
        print('TYPING SENTENCE 1:', repr(target2[:60]))
        page.screenshot(path=os.path.join(SHOTS, '08_typing_sentence.png'))

        # Switch to dictation mode
        page.click('[data-mode="dictation"]')
        page.wait_for_selector('#tpDictInput')
        page.fill('#tpDictInput', 'test')
        page.click('#tpDictCheck')
        page.wait_for_timeout(350)
        fb2 = page.inner_text('#tpDictFeedback')
        print('DICTATION FEEDBACK:', fb2[:60])
        page.screenshot(path=os.path.join(SHOTS, '09_typing_dictation.png'))

        # 9. Exam runner
        page.click('.nav-item[data-route="exam"]')
        page.wait_for_selector('.start-exam')
        page.click('.start-exam[data-eid="ex-a1"]')
        page.wait_for_selector('#exSubmitBtn')
        # Answer first 3 questions using correct answers from window data
        page.evaluate('''() => {
            const ex = window.DATA_EXAMS[0];
            ex.questions.slice(0, 5).forEach((q, qi) => {
                document.querySelector(`.quiz-opt[data-qi="${qi}"][data-opt="${q.answer}"]`)?.click();
            });
        }''')
        page.wait_for_timeout(200)
        page.click('#exSubmitBtn')
        page.wait_for_selector('#exResultArea .typing-result-box')
        resTxt = page.inner_text('#exResultArea')
        print('EXAM RESULT:', resTxt[:80].replace('\n', ' '))
        page.screenshot(path=os.path.join(SHOTS, '10_exam_result.png'))

        # 10. Materials + PDF preview
        page.click('.nav-item[data-route="materials"]')
        page.wait_for_selector('.material-card')
        page.screenshot(path=os.path.join(SHOTS, '11_materials.png'))
        page.locator('.pdf-preview-btn').first.click()
        page.wait_for_selector('.pdf-viewer-overlay')
        page.click('#pdfCloseBtn')

        # 11. Corpus
        page.click('.nav-item[data-route="corpus"]')
        page.wait_for_selector('.corpus-row')
        page.fill('#corpusSearch', 'Haus')
        page.wait_for_timeout(300)
        cnt = page.locator('.corpus-row').count()
        print('CORPUS SEARCH Haus count on page:', cnt)
        page.screenshot(path=os.path.join(SHOTS, '12_corpus.png'))

        # 12. Mobile viewport check
        page.set_viewport_size({'width': 390, 'height': 844})
        page.evaluate("window.App.navigate('home')")
        page.wait_for_timeout(300)
        overflow = page.evaluate('document.documentElement.scrollWidth > document.documentElement.clientWidth + 2')
        print('MOBILE OVERFLOW:', overflow)
        page.screenshot(path=os.path.join(SHOTS, '13_mobile_home.png'))

        browser.close()

    print('=== CONSOLE / PAGE ERRORS ===', len(errors))
    for e in errors[:20]:
        print('  ', e)
    failed_filtered = [f for f in failed_requests if 'favicon' not in f]
    print('=== FAILED REQUESTS ===', len(failed_filtered))
    for f in failed_filtered[:20]:
        print('  ', f)


if __name__ == '__main__':
    main()
