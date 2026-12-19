"""
E2E verification for expansion round: full vocab (7238), card grammar (53), phonetics alphabet+quiz,
long reading (24), rich listening (22), 20 full mock papers (60-80 q each), vocab letter/topic/selection review,
typing auto-pronunciation, and brand name 小黑喵德语学习室.
"""
import os
import json
from playwright.sync_api import sync_playwright

BASE = os.environ.get('GERMAN_SITE_URL', 'http://127.0.0.1:8899/')
SHOTS = r'C:\Users\Fischer\.gemini\antigravity\brain\1da90a91-c6e7-4045-9e47-1cdef6456810\scratch\shots_v3'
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
        page.wait_for_timeout(1300)
        title = page.title()
        brand = page.inner_text('.side-brand-name')
        print('TITLE:', title, '| BRAND:', brand)
        assert '小黑喵德语学习室' in title and '小黑喵德语学习室' in brand

        # Grammar cards
        page.evaluate("window.App.navigate('grammar')")
        page.wait_for_selector('.g-card')
        print('GRAMMAR CARDS:', page.locator('.g-card').count())
        assert page.locator('.g-card').count() == 53
        page.screenshot(path=os.path.join(SHOTS, '01_grammar_cards.png'))
        page.locator('.g-card').first.click()
        page.wait_for_selector('.g-body-wrap')
        page.screenshot(path=os.path.join(SHOTS, '02_grammar_detail.png'))

        # Phonetics
        page.evaluate("window.App.navigate('phonetics')")
        page.wait_for_selector('.alpha-grid')
        print('PHONETICS ALPHA:', page.locator('.alpha-cell').count(), 'CARDS:', page.locator('.ph-card').count())
        assert page.locator('.alpha-cell').count() == 30
        assert page.locator('.ph-card').count() == 31
        page.screenshot(path=os.path.join(SHOTS, '03_phonetics.png'))
        page.click('#phQuizStart')
        page.wait_for_selector('.pq-opt')
        print('PHONETICS QUIZ OPTIONS:', page.locator('.pq-opt').count())
        page.locator('.pq-opt').first.click()
        page.wait_for_timeout(200)
        page.click('#pqClose')

        # Vocab: letter, topic, selection, review
        page.evaluate("window.App.navigate('vocab')")
        page.wait_for_selector('.v-card')
        print('VOCAB TOTAL TEXT:', page.locator('.page-title').inner_text())
        page.click('.letter-btn[data-letter="B"]')
        page.wait_for_timeout(250)
        print('VOCAB LETTER B:', page.locator('.filters .meta-text').last.inner_text())
        # select 2 cards
        sel_btns = page.locator('.v-sel')
        sel_btns.nth(0).click()
        page.wait_for_timeout(150)
        page.locator('.v-sel').nth(1).click()
        page.wait_for_timeout(150)
        print('REVIEW BTN:', page.inner_text('#selReviewStudy'))
        assert '2' in page.inner_text('#selReviewStudy')
        page.screenshot(path=os.path.join(SHOTS, '04_vocab_select.png'))
        page.click('#selReviewStudy')
        page.wait_for_selector('.fc-overlay')
        page.wait_for_timeout(250)
        fc_text = page.inner_text('#fcCount')
        print('FLASHCARD COUNT TEXT:', repr(fc_text))
        assert '/ 2' in fc_text, f'Expected 2 cards, got {fc_text}'
        page.click('#fcClose')
        # Topic dropdown present
        print('TOPIC OPTIONS:', page.locator('#vTopic option').count())
        page.click('.letter-btn[data-letter="ALL"]')
        page.wait_for_timeout(200)

        # Typing auto-speak
        page.click('#selReviewType')
        page.wait_for_selector('#tpTarget')
        page.wait_for_timeout(300)
        speak_on = page.evaluate("document.getElementById('tpAutoSpeak').classList.contains('accent')")
        print('TYPING AUTO-SPEAK DEFAULT ON:', speak_on)
        assert speak_on
        page.screenshot(path=os.path.join(SHOTS, '05_typing_review.png'))

        # Reading & Listening
        page.evaluate("window.App.navigate('reading')")
        page.wait_for_selector('.article-paper, .reader')
        print('READING COUNT:', page.evaluate("window.DATA_READING.length"), 'LONG(>=250w):', page.evaluate("window.DATA_READING.filter(r=>r.paragraphs.join(' ').split(/\\s+/).length>=250).length"))
        page.screenshot(path=os.path.join(SHOTS, '06_reading.png'))
        page.evaluate("window.App.navigate('listening')")
        page.wait_for_selector('.audio-bar')
        print('LISTENING COUNT:', page.evaluate("window.DATA_LISTENING.length"))

        # Exams
        page.evaluate("window.App.navigate('exam')")
        page.wait_for_selector('.exam-card')
        papers = page.evaluate("window.ExamEngine.getPapers().map(p=>({id:p.id,lv:p.level,q:p.totalQuestions}))")
        print('EXAM PAPERS:', len(papers), 'MIN/MAX Q:', min(x['q'] for x in papers), max(x['q'] for x in papers), 'TOTAL Q:', sum(x['q'] for x in papers))
        assert len(papers) == 20 and min(x['q'] for x in papers) >= 60
        page.screenshot(path=os.path.join(SHOTS, '07_exam_list.png'))
        page.click('.ex-start[data-pid="a1-m1"]')
        page.wait_for_selector('#exSubmit')
        page.wait_for_timeout(250)
        print('EXAM RUNNER HEAD:', page.locator('.g-detail-title .meta-text').inner_text())
        page.screenshot(path=os.path.join(SHOTS, '08_exam_runner.png'))

        # All routes quick smoke
        for r in ['phonetics','grammar','vocab','reading','listening','typing','exam','materials','corpus']:
            page.evaluate(f"window.App.navigate('{r}')")
            page.wait_for_timeout(180)
        print('ERRORS:', len(errors), errors[:5])
        print('FAILED:', len(failed), failed[:5])
        b.close()


if __name__ == '__main__':
    main()
