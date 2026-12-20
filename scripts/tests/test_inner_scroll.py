import os as _os
_ROOT = _os.path.dirname(_os.path.dirname(_os.path.dirname(_os.path.abspath(__file__))))
_WORK = _os.path.join(_os.path.dirname(_os.path.dirname(_os.path.abspath(__file__))), '_work')
_SCRATCH = _WORK
from playwright.sync_api import sync_playwright
import os
BASE = 'http://127.0.0.1:8899/'
CHROME = r'C:\Program Files\Google\Chrome\Application\chrome.exe'
SHOTS = _os.path.join(_WORK, 'shots_state')
os.makedirs(SHOTS, exist_ok=True)

with sync_playwright() as p:
    b = p.chromium.launch(executable_path=CHROME, headless=True, args=['--autoplay-policy=no-user-gesture-required'])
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

    # ---- Listening: scroll inner list to bottom, click a lower item, check scrollTop stays ----
    page.click('.nav-item[data-route="listening"]'); page.wait_for_timeout(500)
    info = page.evaluate("""() => { const s=document.querySelector('.ls-side'); return {scrollH:s.scrollHeight, clientH:s.clientHeight, top:s.scrollTop}; }""")
    print('listening ls-side:', info)
    page.evaluate("document.querySelector('.ls-side').scrollTop = 900")
    page.wait_for_timeout(300)
    before_top = page.evaluate("document.querySelector('.ls-side').scrollTop")
    # click the item currently in viewport (lower item)
    clicked = page.evaluate("""() => {
        const s=document.querySelector('.ls-side'); const r=s.getBoundingClientRect();
        const items=[...s.querySelectorAll('.ls-item')];
        const el=items.find(e=>{const b=e.getBoundingClientRect(); return b.top>=r.top && b.bottom<=r.bottom;});
        const id=el.dataset.lid; el.click(); return {id, text: el.querySelector('h4').textContent};
    }""")
    page.wait_for_timeout(500)
    after_top = page.evaluate("document.querySelector('.ls-side').scrollTop")
    active_id = page.evaluate("document.querySelector('.ls-item.active')?.dataset.lid")
    print('listening click lower:', clicked, 'scrollTop', before_top, '->', after_top, 'active', active_id)
    assert before_top > 100 and abs(after_top - before_top) < 5 and active_id == clicked['id']
    page.screenshot(path=os.path.join(SHOTS, 'listening_scroll_kept.png'))

    # toggling transcript zh keeps scroll too
    page.click('#lTr'); page.wait_for_timeout(400)
    after_toggle = page.evaluate("document.querySelector('.ls-side').scrollTop")
    print('after toggle text scrollTop:', after_toggle)
    assert abs(after_toggle - before_top) < 5

    # ---- Reading ----
    page.click('.nav-item[data-route="reading"]'); page.wait_for_timeout(500)
    page.evaluate("document.querySelector('.ls-side').scrollTop = 800"); page.wait_for_timeout(300)
    rb = page.evaluate("document.querySelector('.ls-side').scrollTop")
    rc = page.evaluate("""() => { const s=document.querySelector('.ls-side'); const r=s.getBoundingClientRect(); const el=[...s.querySelectorAll('.ls-item')].find(e=>{const b=e.getBoundingClientRect(); return b.top>=r.top && b.bottom<=r.bottom;}); const id=el.dataset.rid; el.click(); return {id, text: el.querySelector('h4').textContent}; }""")
    page.wait_for_timeout(450)
    ra = page.evaluate("document.querySelector('.ls-side').scrollTop")
    print('reading click lower:', rc, 'scrollTop', rb, '->', ra)
    assert rb > 100 and abs(ra - rb) < 5

    # ---- Speaking (写作→跟读) ----
    page.click('.nav-item[data-route="writing"]'); page.wait_for_timeout(500)
    page.click('#toggleSpeak'); page.wait_for_timeout(400)
    # viewport 820 height; 12 items may overflow; scroll to bottom if possible
    sp_info = page.evaluate("() => { const s=document.querySelector('.ls-side'); return {sh:s.scrollHeight, ch:s.clientHeight}; }")
    page.evaluate("const s=document.querySelector('.ls-side'); s.scrollTop = s.scrollHeight"); page.wait_for_timeout(300)
    sb = page.evaluate("document.querySelector('.ls-side').scrollTop")
    sc = page.evaluate("""() => { const s=document.querySelector('.ls-side'); const r=s.getBoundingClientRect(); const el=[...s.querySelectorAll('.ls-item')].filter(e=>{const b=e.getBoundingClientRect(); return b.top>=r.top && b.bottom<=r.bottom;}).pop(); const id=el.dataset.sid; el.click(); return {id, text: el.querySelector('h4').textContent}; }""")
    page.wait_for_timeout(450)
    sa = page.evaluate("document.querySelector('.ls-side').scrollTop")
    print('speaking:', sp_info, 'click lower:', sc, 'scrollTop', sb, '->', sa)
    assert sp_info['sh'] > sp_info['ch']
    assert abs(sa - sb) < 5 and page.evaluate("document.querySelector('.ls-item.active')?.dataset.sid") == sc['id']
    page.screenshot(path=os.path.join(SHOTS, 'speaking_scroll_kept.png'))

    # ---- Courses: course side items (4 items probably no scroll); still verify active ----
    page.click('.nav-item[data-route="courses"]'); page.wait_for_timeout(450)
    page.locator('.course-item').nth(2).click(); page.wait_for_timeout(350)
    print('courses active idx:', page.evaluate("[...document.querySelectorAll('.course-item')].findIndex(e=>e.classList.contains('active'))"))

    # ---- Exam qnav horizontal scroll kept ----
    page.click('.nav-item[data-route="exam"]'); page.wait_for_timeout(450)
    page.locator('.ex-start').first.click(); page.wait_for_timeout(500)
    page.evaluate("const q=document.querySelector('#exQnav'); q.scrollLeft = 600;"); page.wait_for_timeout(300)
    qb = page.evaluate("document.querySelector('#exQnav').scrollLeft")
    # click a visible qnav button
    page.evaluate("""() => { const q=document.querySelector('#exQnav'); const r=q.getBoundingClientRect(); const el=[...q.querySelectorAll('[data-qnav]')].find(e=>{const b=e.getBoundingClientRect(); return b.left>=r.left && b.right<=r.right;}); el.click(); }""")
    page.wait_for_timeout(400)
    qa = page.evaluate("document.querySelector('#exQnav').scrollLeft")
    print('exam qnav scrollLeft', qb, '->', qa)
    assert qb > 50 and abs(qa - qb) < 5

    print('ERRORS:', errors[:6], 'FAILED:', failed[:6])
    assert not errors and not failed
    b.close()
    print('INNER SIDEBAR SCROLL TESTS PASSED')
