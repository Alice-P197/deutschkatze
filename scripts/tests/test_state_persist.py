import os as _os
_ROOT = _os.path.dirname(_os.path.dirname(_os.path.dirname(_os.path.abspath(__file__))))
_WORK = _os.path.join(_os.path.dirname(_os.path.dirname(_os.path.abspath(__file__))), '_work')
_SCRATCH = _WORK
import os
from playwright.sync_api import sync_playwright

BASE = 'http://127.0.0.1:8899/'
CHROME = r'C:\Program Files\Google\Chrome\Application\chrome.exe'
SHOTS = _os.path.join(_WORK, 'shots_state')
os.makedirs(SHOTS, exist_ok=True)

with sync_playwright() as p:
    b = p.chromium.launch(executable_path=CHROME, headless=True, args=['--autoplay-policy=no-user-gesture-required'])
    ctx = b.new_context(viewport={'width': 1440, 'height': 950})
    page = ctx.new_page()
    errors, failed = [], []
    page.add_init_script("""
        localStorage.clear();
        localStorage.setItem('schwarzkatze_deutsch_v2', JSON.stringify({
            tier: 1, theme: 'light', sidebarCollapsed: false, onboardingDone: true,
            progress: {grammarMastered:[],vocabMastered:[],readingDone:[],listeningDone:[],typingBest:{wpm:0,accuracy:0,sessions:0,umlautErrors:0},typingMistakes:[],vocabReview:[],examBest:{},activity:{date:'',count:0},streak:{count:1,lastDate:''},checkins:{},lastVisited:[],srs:{},reviewLog:[],speakingDone:[],writingLog:[]}
        }));
    """)
    page.on('console', lambda m: errors.append(m.text) if m.type == 'error' else None)
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.on('response', lambda r: failed.append(f'{r.status} {r.url}') if r.status >= 400 else None)

    def nav_sidebar(route):
        page.click(f'.nav-item[data-route="{route}"]')
        page.wait_for_timeout(450)

    page.goto(BASE, wait_until='domcontentloaded')
    page.wait_for_selector('.dash-top', timeout=8000)
    page.wait_for_timeout(500)

    # 1. Writing/Speaking: open writing, switch to 跟读, pick sp10, click sidebar 写作口语
    nav_sidebar('writing')
    page.click('#toggleSpeak')
    page.wait_for_timeout(300)
    page.click('.ls-item[data-sid="sp10"]')
    page.wait_for_timeout(300)
    before = page.inner_text('.sp-sentence')
    nav_sidebar('writing')
    after = page.inner_text('.sp-sentence')
    active = page.evaluate("document.querySelector('.ls-item.active')?.dataset.sid")
    mode_btn = page.evaluate("document.querySelector('#toggleSpeak')?.classList.contains('active')")
    print('1. 跟读 sidebar re-click:', 'BEFORE', before, '| AFTER', after, '| active', active, '| speakMode', mode_btn)
    assert before == after == 'Das Problem lässt sich leicht lösen.' and active == 'sp10' and mode_btn
    # leave to another page and return
    nav_sidebar('home'); nav_sidebar('writing')
    after2 = page.inner_text('.sp-sentence')
    print('   after leave/return:', after2)
    assert after2 == before
    page.screenshot(path=os.path.join(SHOTS, 'speaking_persist.png'))

    # 2. Reading: pick C1 reading r22, filter L3 maybe, showZh; leave/return
    nav_sidebar('reading')
    page.click('.ls-item[data-rid="r22"]')
    page.wait_for_timeout(300)
    page.click('#rZh')
    page.wait_for_timeout(250)
    r_title = page.inner_text('.ls-title')
    nav_sidebar('home'); nav_sidebar('reading')
    r_title2 = page.inner_text('.ls-title')
    zh_visible = page.locator('.zh-block').count() > 0
    r_active = page.evaluate("document.querySelector('.ls-item.active')?.dataset.rid")
    print('2. Reading persist:', r_title[:30], '->', r_title2[:30], '| active', r_active, '| zh', zh_visible)
    assert r_title == r_title2 and r_active == 'r22' and zh_visible

    # 3. Listening: pick l10, show text & zh; leave/return
    nav_sidebar('listening')
    page.click('.ls-item[data-lid="l10"]')
    page.wait_for_timeout(300)
    page.click('#lTr'); page.wait_for_timeout(200)
    page.click('#lZh'); page.wait_for_timeout(200)
    l_title = page.inner_text('.ls-title')
    nav_sidebar('home'); nav_sidebar('listening')
    l_active = page.evaluate("document.querySelector('.ls-item.active')?.dataset.lid")
    blurred = page.evaluate("document.querySelector('#lScript')?.classList.contains('blurred')")
    l_zh = page.locator('.zh-block').count() > 0
    print('3. Listening persist:', l_title[:30], '| active', l_active, '| blurred', blurred, '| zh', l_zh)
    assert l_active == 'l10' and not blurred and l_zh

    # 4. Vocab: filter B2, search 'mit', page 2; leave/return
    nav_sidebar('vocab')
    page.click('[data-lv="B2"]'); page.wait_for_timeout(300)
    page.locator('#vSearch').fill('mit'); page.wait_for_timeout(350)
    page.click('#vNext'); page.wait_for_timeout(300)
    v_state = page.evaluate("() => ({pg: document.querySelector('.pager span')?.textContent, lv: document.querySelector('[data-lv].active')?.dataset.lv, q: document.querySelector('#vSearch')?.value})")
    nav_sidebar('home'); nav_sidebar('vocab')
    v_state2 = page.evaluate("() => ({pg: document.querySelector('.pager span')?.textContent, lv: document.querySelector('[data-lv].active')?.dataset.lv, q: document.querySelector('#vSearch')?.value})")
    print('4. Vocab persist:', v_state, '->', v_state2)
    assert v_state == v_state2 and v_state2['lv'] == 'B2' and v_state2['q'] == 'mit'

    # 5. Grammar list: filter L3 + search '从句'; leave/return
    nav_sidebar('grammar')
    page.click('[data-lv="3"]'); page.wait_for_timeout(300)
    page.locator('#gSearch').fill('从句'); page.wait_for_timeout(350)
    g_state = page.evaluate("() => ({lv: document.querySelector('[data-lv].active')?.dataset.lv, q: document.querySelector('#gSearch')?.value, n: document.querySelectorAll('.g-card').length})")
    nav_sidebar('home'); nav_sidebar('grammar')
    g_state2 = page.evaluate("() => ({lv: document.querySelector('[data-lv].active')?.dataset.lv, q: document.querySelector('#gSearch')?.value, n: document.querySelectorAll('.g-card').length})")
    print('5. Grammar persist:', g_state, '->', g_state2)
    assert g_state == g_state2 and g_state2['lv'] == '3' and g_state2['q'] == '从句'

    # 6. Phonetics quiz persists
    nav_sidebar('phonetics')
    page.click('#phQuizStart'); page.wait_for_timeout(500)
    qtext = page.inner_text('.quiz-panel-head')
    nav_sidebar('home'); nav_sidebar('phonetics'); page.wait_for_timeout(300)
    qtext2 = page.evaluate("document.querySelector('.quiz-panel-head')?.textContent")
    print('6. Phonetics quiz persist:', qtext[:60].replace('\n',' '), '->', (qtext2 or '')[:60].replace('\n',' '))
    assert qtext2 and '第 1 / 12 题' in qtext2

    # 7. Courses: pick L2 tab and second unit; leave/return
    nav_sidebar('courses')
    page.click('[data-ct="2"]'); page.wait_for_timeout(300)
    items = page.locator('.course-item')
    items.nth(1).click(); page.wait_for_timeout(300)
    c_unit = page.inner_text('.course-main h2')
    nav_sidebar('home'); nav_sidebar('courses')
    c_state = page.evaluate("() => ({tier: document.querySelector('[data-ct].active')?.dataset.ct, h: document.querySelector('.course-main h2')?.textContent})")
    print('7. Courses persist:', c_unit, '->', c_state)
    assert c_state['tier'] == '2' and c_state['h'] == c_unit

    # 8. Exam session resume + home view filter
    nav_sidebar('exam')
    page.click('.seg-btn[data-tf="3"]'); page.wait_for_timeout(300)
    page.click('[data-view="guides"]'); page.wait_for_timeout(300)
    nav_sidebar('home'); nav_sidebar('exam')
    e_state = page.evaluate("() => ({view: document.querySelector('[data-view].active')?.dataset.view})")
    page.click('[data-view="papers"]'); page.wait_for_timeout(300)
    e_state['tf'] = page.evaluate("document.querySelector('[data-tf].active')?.dataset.tf")
    print('8a. Exam home persist:', e_state)
    assert e_state['view'] == 'guides' and e_state['tf'] == '3'
    page.locator('.ex-start').first.click(); page.wait_for_timeout(500)
    # answer first option and go next
    page.locator('.ex-opt').nth(1).click(); page.wait_for_timeout(350)
    page.click('#exNextQ'); page.wait_for_timeout(350)
    qn = page.evaluate("document.querySelector('.meta-text')?.textContent")
    before_timer = page.inner_text('.timer')
    nav_sidebar('home'); page.wait_for_timeout(1500); nav_sidebar('exam')
    qn2 = page.evaluate("document.querySelector('.timer') ? document.querySelector('.meta-text')?.textContent : 'NO RUNNER'")
    ans_state = page.evaluate("() => ({timer: document.querySelector('.timer')?.textContent, cur: document.querySelector('[data-qnav].active')?.textContent, done: document.querySelectorAll('[data-qnav].done').length})")
    print('8b. Exam runner resume:', ans_state, '| before timer', before_timer)
    assert ans_state['cur'] == '2' and ans_state['done'] == 1
    page.screenshot(path=os.path.join(SHOTS, 'exam_resume.png'))
    # leave exam via back and ensure session cleared
    page.click('#exBack'); page.wait_for_timeout(400)

    # 9. Materials filter persist
    nav_sidebar('materials')
    page.locator('[data-gf]').nth(1).click(); page.wait_for_timeout(300)
    m_gf = page.evaluate("document.querySelector('[data-gf].active')?.dataset.gf")
    nav_sidebar('home'); nav_sidebar('materials')
    m_gf2 = page.evaluate("document.querySelector('[data-gf].active')?.dataset.gf")
    print('9. Materials persist:', m_gf, '->', m_gf2)
    assert m_gf == m_gf2

    # 10. Corpus: lang eng, tier L4, search 'der'; leave/return
    nav_sidebar('corpus')
    page.click('[data-lang="eng"]'); page.wait_for_timeout(300)
    page.click('[data-tf="4"]'); page.wait_for_timeout(300)
    page.locator('#cSearch').fill('der'); page.wait_for_timeout(350)
    c1 = page.evaluate("() => ({lang: document.querySelector('[data-lang].active')?.dataset.lang, tf: document.querySelector('[data-tf].active')?.dataset.tf, q: document.querySelector('#cSearch')?.value})")
    nav_sidebar('home'); nav_sidebar('corpus')
    c2 = page.evaluate("() => ({lang: document.querySelector('[data-lang].active')?.dataset.lang, tf: document.querySelector('[data-tf].active')?.dataset.tf, q: document.querySelector('#cSearch')?.value})")
    print('10. Corpus persist:', c1, '->', c2)
    assert c1 == c2 and c2['lang'] == 'eng' and c2['tf'] == '4'

    # 11. Typing: use hint to advance 1 char, leave/return
    nav_sidebar('typing'); page.wait_for_timeout(500)
    t0 = page.evaluate("() => ({typed: document.querySelector('#tpTyped')?.textContent, target: document.querySelector('#tpTarget')?.textContent, q: document.querySelector('.type-progress-head .meta-text')?.textContent})")
    page.click('#tpHintBtn'); page.wait_for_timeout(300)
    t1 = page.evaluate("() => ({typed: document.querySelector('#tpTyped')?.textContent, target: document.querySelector('#tpTarget')?.textContent, q: document.querySelector('.type-progress-head .meta-text')?.textContent})")
    nav_sidebar('home'); nav_sidebar('typing'); page.wait_for_timeout(400)
    t2 = page.evaluate("() => ({typed: document.querySelector('#tpTyped')?.textContent, target: document.querySelector('#tpTarget')?.textContent, q: document.querySelector('.type-progress-head .meta-text')?.textContent})")
    print('11. Typing persist:', t0, '->', t1, '->', t2)
    assert int(t1['typed']) == int(t0['typed']) + 1 and t2['typed'] == t1['typed'] and t2['target'] == t1['target'] and t2['q'] == t1['q']

    # 12. Checkin month view persist
    nav_sidebar('checkin')
    page.click('#ckPrev'); page.wait_for_timeout(300)
    cm = page.inner_text('.ck-month')
    nav_sidebar('home'); nav_sidebar('checkin')
    cm2 = page.inner_text('.ck-month')
    print('12. Checkin month persist:', cm, '->', cm2)
    assert cm == cm2

    # 13. Standards tab persist
    nav_sidebar('standards')
    page.click('.std-tab[data-code="C1"]'); page.wait_for_timeout(300)
    nav_sidebar('home'); nav_sidebar('standards')
    st_cur = page.evaluate("document.querySelector('.std-tab.active')?.dataset.code")
    print('13. Standards persist:', st_cur)
    assert st_cur == 'C1'

    # 14. Placement answers + submitted result persist
    page.evaluate("window.App.navigate('placement')"); page.wait_for_timeout(400)
    page.locator('.pl-opt').first.click(); page.wait_for_timeout(300)
    ans1 = page.evaluate("document.querySelectorAll('.pl-opt.correct').length")
    nav_sidebar('home'); page.evaluate("window.App.navigate('placement')"); page.wait_for_timeout(400)
    ans2 = page.evaluate("document.querySelectorAll('.pl-opt.correct').length")
    print('14a. Placement answer persist:', ans1, '->', ans2)
    assert ans1 == ans2 and ans2 >= 1
    page.click('#plSubmit'); page.wait_for_timeout(400)
    res1 = page.evaluate("document.querySelector('.type-result h4')?.textContent")
    nav_sidebar('home'); page.evaluate("window.App.navigate('placement')"); page.wait_for_timeout(400)
    res2 = page.evaluate("document.querySelector('.type-result h4')?.textContent")
    print('14b. Placement result persist:', res1, '->', res2)
    assert res1 and res1 == res2 and '诊断结果' in res2

    print('ERRORS:', errors[:8])
    print('FAILED:', failed[:8])
    assert not errors and not failed
    b.close()
    print('ALL STATE PERSISTENCE TESTS PASSED')
