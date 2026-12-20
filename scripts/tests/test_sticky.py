import os as _os
_ROOT = _os.path.dirname(_os.path.dirname(_os.path.dirname(_os.path.abspath(__file__))))
_WORK = _os.path.join(_os.path.dirname(_os.path.dirname(_os.path.abspath(__file__))), '_work')
_SCRATCH = _WORK
from playwright.sync_api import sync_playwright
import os
BASE = 'http://127.0.0.1:8899/'
CHROME = r'C:\Program Files\Google\Chrome\Application\chrome.exe'
SHOTS = _os.path.join(_WORK, 'shots_sticky')
os.makedirs(SHOTS, exist_ok=True)

with sync_playwright() as p:
    b = p.chromium.launch(executable_path=CHROME, headless=True)
    ctx = b.new_context(viewport={'width': 1440, 'height': 820})
    page = ctx.new_page()
    errors, failed = [], []
    page.add_init_script("""
        localStorage.clear();
        localStorage.setItem('schwarzkatze_deutsch_v2', JSON.stringify({tier:1,theme:'light',sidebarCollapsed:false,onboardingDone:true,progress:{grammarMastered:[],vocabMastered:[],readingDone:[],listeningDone:[],typingBest:{wpm:0,accuracy:0,sessions:0,umlautErrors:0},typingMistakes:[],vocabReview:[],examBest:{},activity:{date:'',count:0},streak:{count:1,lastDate:''},checkins:{},lastVisited:[],srs:{},reviewLog:[],speakingDone:[],writingLog:[]}}));
    """)
    page.on('console', lambda m: errors.append(m.text) if m.type == 'error' else None)
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.on('response', lambda r: failed.append(f'{r.status} {r.url}') if r.status >= 400 else None)
    page.goto(BASE, wait_until='domcontentloaded')
    page.wait_for_selector('.dash-top', timeout=8000)
    page.wait_for_timeout(600)

    def check(route, shot=None, setup=None, min_scroll=200):
        page.click(f'.nav-item[data-route="{route}"]')
        page.wait_for_timeout(450)
        if setup:
            setup()
            page.wait_for_timeout(450)
        # wait for sticky wrap
        page.wait_for_timeout(250)
        has_head = page.evaluate("!!document.querySelector('.v-sticky-head')")
        doc_h = page.evaluate("document.documentElement.scrollHeight")
        page.evaluate("window.scrollTo({top: 320, behavior: 'instant'})")
        page.wait_for_timeout(350)
        st = page.evaluate("""() => {
            const h = document.querySelector('.v-sticky-head');
            const tb = document.querySelector('.topbar').getBoundingClientRect();
            const side = document.querySelector('.ls-side') || document.querySelector('.course-side');
            return {
                hasHead: !!h,
                headTop: h ? Math.round(h.getBoundingClientRect().top) : null,
                headBottom: h ? Math.round(h.getBoundingClientRect().bottom) : null,
                headChildren: h ? [...h.children].map(c => c.className.split(' ')[0]) : [],
                topbarBottom: Math.round(tb.bottom),
                scrollY: Math.round(window.scrollY),
                sideTop: side ? Math.round(side.getBoundingClientRect().top) : null,
                sidePos: side ? getComputedStyle(side).position : null,
                layoutBottom: (document.querySelector('.ls-layout') || document.querySelector('.course-layout')) ? Math.round((document.querySelector('.ls-layout') || document.querySelector('.course-layout')).getBoundingClientRect().bottom) : null,
                innerH: window.innerHeight,
                vhead: h ? getComputedStyle(h.parentElement).getPropertyValue('--vhead-h') : null
            };
        }""")
        ok = st['hasHead'] and (st['scrollY'] == 0 or abs(st['headTop'] - st['topbarBottom']) <= 2)
        if st['sideTop'] is not None and st['sidePos'] == 'sticky' and st['scrollY'] > 0 and st['layoutBottom'] is not None and st['layoutBottom'] > st['innerH'] + 2:
            ok = ok and st['sideTop'] >= st['headBottom'] - 1
        print(f"{route:10s} ok={ok} scrollY={st['scrollY']} headTop={st['headTop']} children={st['headChildren']} sideTop={st['sideTop']} layoutBottom={st['layoutBottom']} innerH={st['innerH']} vhead={st['vhead']}")
        if shot:
            page.screenshot(path=os.path.join(SHOTS, shot))
        assert ok, (route, st)
        page.evaluate("window.scrollTo({top: 0, behavior: 'instant'})")
        page.wait_for_timeout(200)

    check('phonetics', 'phonetics.png')
    check('grammar', 'grammar_list.png')
    check('grammar', 'grammar_detail.png', setup=lambda: page.locator('.g-card').first.click())
    check('vocab', 'vocab.png')
    check('reading', 'reading.png')
    check('listening', 'listening.png')
    check('writing', 'speaking.png', setup=lambda: page.click('#toggleSpeak'))
    check('courses', 'courses.png')
    check('materials', 'materials.png')
    check('corpus', 'corpus.png')
    check('standards', 'standards.png')
    check('checkin', 'checkin.png')
    check('report', 'report.png')
    check('typing', 'typing.png')
    # exam home
    page.click('.nav-item[data-route="exam"]'); page.wait_for_timeout(500)
    page.click('[data-view="guides"]'); page.wait_for_timeout(400)
    page.click('.nav-item[data-route="exam"]'); page.wait_for_timeout(500)
    st = page.evaluate("() => { const h=document.querySelector('.v-sticky-head'); const tb=document.querySelector('.topbar').getBoundingClientRect(); return {has:!!h, top:h?Math.round(h.getBoundingClientRect().top):null, tb:Math.round(tb.bottom), sy:Math.round(scrollY)}; }")
    print('exam home guides:', st); assert st['has'] and (st['sy'] == 0 or abs(st['top'] - st['tb']) <= 2)
    page.click('[data-view="papers"]'); page.wait_for_timeout(350)
    # exam runner
    page.locator('.ex-start').first.click(); page.wait_for_timeout(600)
    page.evaluate("window.scrollTo({top: 300, behavior: 'instant'})"); page.wait_for_timeout(350)
    st = page.evaluate("() => { const h=document.querySelector('.v-sticky-head'); const tb=document.querySelector('.topbar').getBoundingClientRect(); return {has:!!h, top:h?Math.round(h.getBoundingClientRect().top):null, tb:Math.round(tb.bottom), kids:h?[...h.children].map(c=>c.className.split(' ')[0]):[]}; }")
    print('exam runner:', st); assert st['has'] and abs(st['top'] - st['tb']) <= 2
    page.screenshot(path=os.path.join(SHOTS, 'exam_runner.png'))

    # vocab multi-select bar included
    page.click('.nav-item[data-route="vocab"]'); page.wait_for_timeout(500)
    page.click('#selToggle'); page.wait_for_timeout(500)
    kids = page.evaluate("[...document.querySelector('.v-sticky-head').children].map(c=>c.className.split(' ')[0])")
    print('vocab select-mode sticky children:', kids)
    assert 'select-bar' in kids
    page.screenshot(path=os.path.join(SHOTS, 'vocab_select.png'))

    print('ERRORS:', errors[:6], 'FAILED:', failed[:6])
    assert not errors and not failed
    b.close()
    print('STICKY HEADER TESTS PASSED')
