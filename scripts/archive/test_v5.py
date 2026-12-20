"""
E2E test for expanded content & 7-block upgrades.
"""
import os, json
from playwright.sync_api import sync_playwright

BASE = os.environ.get('GERMAN_SITE_URL', 'http://127.0.0.1:8899/')
SHOTS = r'C:\Users\Fischer\.gemini\antigravity\brain\1da90a91-c6e7-4045-9e47-1cdef6456810\scratch\shots_v5'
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
                progress: {grammarMastered:[],vocabMastered:[],readingDone:[],listeningDone:[],typingBest:{wpm:0,accuracy:0,sessions:0,umlautErrors:0},typingMistakes:[],vocabReview:[],srs:{},reviewLog:[],speakingDone:[],writingLog:[],examBest:{},activity:{date:'',count:0},streak:{count:1,lastDate:''},lastVisited:[]}
            }));
        """)
        page.on('console', lambda m: errors.append(m.text) if m.type == 'error' else None)
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.on('response', lambda r: failed.append(f'{r.status} {r.url}') if r.status >= 400 else None)

        page.goto(BASE, wait_until='domcontentloaded')
        page.wait_for_selector('.dash-top', timeout=8000)
        page.wait_for_timeout(1000)

        counts = page.evaluate("""() => ({
            phonetics: window.DATA_PHONETICS.length,
            grammar: window.DATA_GRAMMAR.length,
            vocab: window.DATA_VOCAB.length,
            reading: window.DATA_READING.length,
            listening: window.DATA_LISTENING.length,
            courses: window.DATA_COURSES.length,
            dict: Object.keys(window.DICT_EXTRA||{}).length,
            a1Audio: window.DATA_VOCAB.filter(v=>v.level==='A1'&&v.hasAudio).length,
            a1Total: window.DATA_VOCAB.filter(v=>v.level==='A1').length,
            routes: Object.keys(window.Views)
        })""")
        print('COUNTS:', json.dumps(counts, ensure_ascii=False))
        assert counts['grammar'] >= 68 and counts['reading'] >= 60 and counts['listening'] >= 60 and counts['phonetics'] >= 40
        assert counts['a1Audio'] == counts['a1Total'], 'A1 audio incomplete'
        for r in ['courses', 'placement', 'srs', 'writing', 'report', 'reading', 'listening', 'vocab', 'grammar', 'phonetics']:
            assert r in counts['routes'], f'Missing route {r}'

        page.screenshot(path=os.path.join(SHOTS, '01_home.png'))

        # Courses & placement
        page.evaluate("window.App.navigate('courses')")
        page.wait_for_selector('.course-item')
        page.wait_for_timeout(300)
        page.screenshot(path=os.path.join(SHOTS, '02_courses.png'))
        page.click('#goPlacement')
        page.wait_for_selector('.pl-opt')
        page.wait_for_timeout(200)
        # answer first 20 correct for C1 check? just submit
        page.click('#plSubmit')
        page.wait_for_timeout(300)
        assert '诊断结果' in page.inner_text('#plResult')
        page.screenshot(path=os.path.join(SHOTS, '03_placement.png'))

        # SRS: add words via vocab review and test
        page.evaluate("window.App.navigate('vocab')")
        page.wait_for_selector('.v-card')
        page.wait_for_timeout(250)
        page.locator('.v-card').first.click()
        page.wait_for_selector('.vd-modal')
        page.wait_for_timeout(200)
        page.click('#vdReview')
        page.wait_for_timeout(150)
        page.click('#vdClose')
        page.evaluate("window.App.navigate('srs')")
        page.wait_for_selector('.srs-box')
        page.wait_for_timeout(200)
        page.screenshot(path=os.path.join(SHOTS, '04_srs_before_flip.png'))
        page.click('#srsFlip')
        page.wait_for_timeout(150)
        page.click('.srs-grade.g2')
        page.wait_for_timeout(250)
        print('SRS nav count:', page.inner_text('#navSrsCount'))

        # Writing diagnosis
        page.evaluate("window.App.navigate('writing')")
        page.wait_for_selector('#wrText')
        page.wait_for_timeout(200)
        page.fill('#wrText', 'Ich lerne Deutsch, weil ich in Deutschland studieren möchte. Außerdem lese ich jeden Tag. Deshalb mache ich gute Fortschritte, obwohl ich wenig Zeit habe.')
        page.click('#wrCheck')
        page.wait_for_timeout(250)
        txt = page.inner_text('.type-result')
        print('WRITING RESULT:', txt[:80].replace('\n', ' '))
        assert '诊断得分' in txt
        page.screenshot(path=os.path.join(SHOTS, '05_writing.png'))

        # Report
        page.evaluate("window.App.navigate('report')")
        page.wait_for_selector('.report-grid')
        page.wait_for_timeout(250)
        page.screenshot(path=os.path.join(SHOTS, '06_report.png'))

        # Reading & listening count by level
        rc = page.evaluate("() => { const c={}; DATA_READING.forEach(r=>c[r.level]=(c[r.level]||0)+1); return c; }")
        lc = page.evaluate("() => { const c={}; DATA_LISTENING.forEach(l=>c[l.level]=(c[l.level]||0)+1); return c; }")
        print('READING LEVELS:', rc, 'LISTENING LEVELS:', lc)
        assert all(v >= 10 for v in rc.values()) and all(v >= 10 for v in lc.values())

        print('ERRORS:', len(errors), errors[:5])
        print('FAILED:', len(failed), failed[:5])
        b.close()


if __name__ == '__main__':
    main()
