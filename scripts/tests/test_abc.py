import os as _os
_ROOT = _os.path.dirname(_os.path.dirname(_os.path.dirname(_os.path.abspath(__file__))))
_WORK = _os.path.join(_os.path.dirname(_os.path.dirname(_os.path.abspath(__file__))), '_work')
_SCRATCH = _WORK
from playwright.sync_api import sync_playwright
import os, json
BASE = 'http://127.0.0.1:8899/'
CHROME = r'C:\Program Files\Google\Chrome\Application\chrome.exe'
SHOTS = _os.path.join(_os.path.dirname(_os.path.abspath(__file__)), '_shots', 'abc')
os.makedirs(SHOTS, exist_ok=True)

INIT = """
    localStorage.clear();
    localStorage.setItem('schwarzkatze_deutsch_v2', JSON.stringify({tier:1,theme:'light',sidebarCollapsed:false,onboardingDone:true,progress:{grammarMastered:[],vocabMastered:[],readingDone:[],listeningDone:[],typingBest:{wpm:0,accuracy:0,sessions:0,umlautErrors:0},typingMistakes:[],vocabReview:[],examBest:{},activity:{date:'',count:0},streak:{count:1,lastDate:''},checkins:{},lastVisited:[],srs:{},reviewLog:[],speakingDone:[],writingLog:[]}}));
"""

with sync_playwright() as p:
    b = p.chromium.launch(executable_path=CHROME, headless=True, args=['--autoplay-policy=no-user-gesture-required'])
    ctx = b.new_context(viewport={'width': 1440, 'height': 820})
    page = ctx.new_page()
    errors, failed = [], []
    page.add_init_script(INIT)
    page.on('console', lambda m: errors.append(m.text) if m.type == 'error' else None)
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.on('response', lambda r: failed.append(f'{r.status} {r.url}') if r.status >= 400 else None)
    page.goto(BASE, wait_until='domcontentloaded')
    page.wait_for_selector('.plan-card', timeout=8000)
    page.wait_for_timeout(600)

    # ---- 0. Sticky header flush at scroll=0 & footer fixed at bottom ----
    page.click('.nav-item[data-route="listening"]'); page.wait_for_timeout(500)
    st = page.evaluate("""() => {
        const h=document.querySelector('.v-sticky-head'), tb=document.querySelector('.topbar').getBoundingClientRect();
        const f=document.querySelector('.site-footer').getBoundingClientRect();
        const c=getComputedStyle(document.getElementById('viewRoot')).paddingTop;
        return {scrollY:Math.round(scrollY), headTop:h?Math.round(h.getBoundingClientRect().top):null, tb:Math.round(tb.bottom), footerBottom:Math.round(f.bottom), innerH:innerHeight, contentPadTop:c};
    }""")
    print('0a. sticky at scroll=0:', st)
    assert st['scrollY'] == 0 and st['headTop'] == st['tb'] and st['contentPadTop'] == '0px'
    assert abs(st['footerBottom'] - st['innerH']) <= 1
    page.evaluate("window.scrollTo({top: 500, behavior:'instant'})"); page.wait_for_timeout(300)
    st2 = page.evaluate("""() => { const h=document.querySelector('.v-sticky-head'), tb=document.querySelector('.topbar').getBoundingClientRect(), f=document.querySelector('.site-footer').getBoundingClientRect(); return {sy:Math.round(scrollY), headTop:Math.round(h.getBoundingClientRect().top), tb:Math.round(tb.bottom), footerBottom:Math.round(f.bottom), innerH:innerHeight}; }""")
    print('0b. sticky after scroll:', st2)
    assert st2['headTop'] == st2['tb'] and abs(st2['footerBottom'] - st2['innerH']) <= 1
    page.screenshot(path=os.path.join(SHOTS, 'listening_sticky.png'))

    # ---- 1. Home plan flow (A) ----
    page.click('.nav-item[data-route="home"]'); page.wait_for_timeout(600)
    plan_info = page.evaluate("""() => ({title: document.querySelector('.plan-title')?.textContent, steps: [...document.querySelectorAll('.plan-step')].map(s=>s.textContent.replace(/\\s+/g,' ').trim()), srsCount: Object.keys(window.App.state.progress.srs).length, navSrs: document.getElementById('navSrsCount')?.textContent})""")
    print('1a. plan card:', plan_info['title'], '| steps', len(plan_info['steps']), '| srs seeded', plan_info['srsCount'], 'nav', plan_info['navSrs'])
    assert '今日 15 分钟' in plan_info['title'] and len(plan_info['steps']) == 3 and plan_info['srsCount'] >= 10
    page.screenshot(path=os.path.join(SHOTS, 'home_plan.png'))
    # one-click start -> srs
    page.click('#planStart'); page.wait_for_timeout(600)
    print('1b. planStart ->', page.inner_text('.page-title'))
    assert '间隔复习' in page.inner_text('.page-title')
    # review 10 cards: flip + click grade 2 (认识)
    for i in range(10):
        page.click('#srsFlip'); page.wait_for_timeout(150)
        page.click('.srs-grade[data-q="2"]'); page.wait_for_timeout(200)
    rl = page.evaluate("window.App.state.progress.reviewLog.length")
    print('1c. reviewed, reviewLog:', rl)
    assert rl >= 10
    # home -> reading step
    page.click('.nav-item[data-route="home"]'); page.wait_for_timeout(500)
    stp = page.evaluate("() => window.App.planStatus()")
    print('1d. plan after srs:', stp['vocabCount'], stp['vocabDone'], stp['plan']['readingId'], stp['plan']['listeningId'])
    assert stp['vocabDone']
    page.click('.plan-step[data-plan="reading"]'); page.wait_for_timeout(600)
    active_rid = page.evaluate("document.querySelector('.ls-item.active')?.dataset.rid")
    print('1e. reading step open:', active_rid, 'expected', stp['plan']['readingId'])
    assert active_rid == stp['plan']['readingId']
    # B: click a word in reading -> popover
    word_sel = page.locator('.de-text .rt-w').nth(3)
    wtext = word_sel.inner_text()
    word_sel.click(); page.wait_for_timeout(350)
    pop = page.evaluate("() => { const p=document.getElementById('wdPop'); return p ? p.textContent.replace(/\\s+/g,' ').trim() : null; }")
    print('2a. word popover for', repr(wtext), '->', (pop or '')[:110])
    assert pop is not None
    page.screenshot(path=os.path.join(SHOTS, 'reading_wordpop.png'))
    # add to review
    rev_before = page.evaluate("(window.App.state.progress.vocabReview||[]).length")
    if page.locator('#wdPopAdd').count():
        page.click('#wdPopAdd'); page.wait_for_timeout(300)
        rev_after = page.evaluate("(window.App.state.progress.vocabReview||[]).length")
        print('2b. add review:', rev_before, '->', rev_after)
        # click again to toggle back
        page.click('#wdPopAdd'); page.wait_for_timeout(200)
    if page.locator('#wdPopRead').count():
        page.click('#wdPopRead'); page.wait_for_timeout(500)
        print('2c. read-from-here playing:', page.evaluate("document.querySelector('#rPlay')?.classList.contains('is-playing')"))
    page.keyboard.press('Escape'); page.wait_for_timeout(200)
    # mark reading done
    page.click('#rDone'); page.wait_for_timeout(500)

    # home -> listening step
    page.click('.nav-item[data-route="home"]'); page.wait_for_timeout(500)
    st = page.evaluate("() => window.App.planStatus()")
    print('1f. plan after reading:', st['readingDone'], st['listeningDone'])
    assert st['readingDone'] and not st['listeningDone']
    page.click('.plan-step[data-plan="listening"]'); page.wait_for_timeout(600)
    active_lid = page.evaluate("document.querySelector('.ls-item.active')?.dataset.lid")
    print('1g. listening step open:', active_lid, 'expected', st['plan']['listeningId'])
    assert active_lid == st['plan']['listeningId']
    if page.locator('#lTr').count():
        page.click('#lTr'); page.wait_for_timeout(400)
    # B: click word in transcript
    lw = page.locator('#lScript .lk-w').first
    lw.click(); page.wait_for_timeout(350)
    pop2 = page.evaluate("() => { const p=document.getElementById('wdPop'); return p ? p.textContent.replace(/\\s+/g,' ').trim().slice(0,90) : null; }")
    print('2d. listening word popover:', pop2)
    assert pop2 is not None
    page.screenshot(path=os.path.join(SHOTS, 'listening_wordpop.png'))
    page.keyboard.press('Escape'); page.wait_for_timeout(200)
    page.click('#lDone'); page.wait_for_timeout(600)
    # after finishing listening, auto checkin should fire (recordActivity -> maybeAutoCheckin)
    ck = page.evaluate("JSON.parse(localStorage.getItem('schwarzkatze_deutsch_v2')).progress.checkins")
    print('1h. auto checkin:', ck)
    assert len(ck) >= 1, 'auto checkin did not fire'
    page.click('.nav-item[data-route="home"]'); page.wait_for_timeout(500)
    all_done = page.evaluate("() => window.App.planStatus().allDone")
    print('1i. plan allDone:', all_done)
    assert all_done
    page.screenshot(path=os.path.join(SHOTS, 'home_plan_done.png'))

    print('CTX1 ERRORS:', errors[:6], 'FAILED:', failed[:6])
    assert not errors and not failed
    ctx.close()

    # ---- 2. Typing mistake -> SRS (C) ----
    ctx2 = b.new_context(viewport={'width': 1440, 'height': 900})
    pg = ctx2.new_page()
    errors2 = []
    pg.add_init_script(INIT)
    pg.on('console', lambda m: errors2.append(m.text) if m.type == 'error' else None)
    pg.on('pageerror', lambda e: errors2.append(str(e)))
    pg.goto(BASE, wait_until='domcontentloaded'); pg.wait_for_timeout(700)
    pg.click('.nav-item[data-route="typing"]'); pg.wait_for_timeout(600)
    # get current target/word id from typing state via DOM? click skip -> mistake saved
    pg.click('#tpSkip'); pg.wait_for_timeout(500)
    res = pg.evaluate("""() => { const p=window.App.state.progress; return {srs:Object.keys(p.srs).length, review:(p.vocabReview||[]).length, mistakes:(p.typingMistakes||[]).length}; }""")
    print('3a. typing skip -> SRS:', res)
    assert res['srs'] >= 1 and res['review'] >= 1 and res['mistakes'] >= 1
    # SRS view queue contains that word
    pg.click('.nav-item[data-route="srs"]'); pg.wait_for_timeout(500)
    q = pg.evaluate("document.querySelector('.page-bar .meta-text')?.textContent")
    print('3b. srs view queue:', q)
    assert q and '队列 1 /' in q

    # ---- 3. Exam vocab mistakes -> SRS (C) ----
    pg.click('.nav-item[data-route="exam"]'); pg.wait_for_timeout(500)
    pg.locator('.ex-start').first.click(); pg.wait_for_timeout(700)
    pg.click('#exSubmit'); pg.wait_for_timeout(700)
    res2 = pg.evaluate("""() => { const p=window.App.state.progress; return {srs:Object.keys(p.srs).length, review:(p.vocabReview||[]).length, summary:document.querySelector('.type-result')?.textContent.replace(/\\s+/g,' ').slice(0,160)}; }""")
    print('4a. exam submit wrong -> SRS:', res2)
    assert res2['srs'] > res['srs'] and 'SRS' in (res2['summary'] or '')
    pg.screenshot(path=os.path.join(SHOTS, 'exam_summary_srs.png'))
    print('CTX2 ERRORS:', errors2[:6])
    assert not errors2
    ctx2.close()
    b.close()
    print('ABC TESTS PASSED')
