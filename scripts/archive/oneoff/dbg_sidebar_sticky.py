from playwright.sync_api import sync_playwright
CHROME = r'C:\Program Files\Google\Chrome\Application\chrome.exe'
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=CHROME, headless=True)
    page = b.new_page(viewport={'width': 1440, 'height': 820})
    page.add_init_script("""
        localStorage.clear();
        localStorage.setItem('schwarzkatze_deutsch_v2', JSON.stringify({tier:1,theme:'light',sidebarCollapsed:false,onboardingDone:true,progress:{grammarMastered:[],vocabMastered:[],readingDone:[],listeningDone:[],typingBest:{wpm:0,accuracy:0,sessions:0,umlautErrors:0},typingMistakes:[],vocabReview:[],examBest:{},activity:{date:'',count:0},streak:{count:1,lastDate:''},checkins:{},lastVisited:[],srs:{},reviewLog:[],speakingDone:[],writingLog:[]}}));
    """)
    page.goto('http://127.0.0.1:8899/', wait_until='domcontentloaded'); page.wait_for_timeout(800)
    page.click('.nav-item[data-route="reading"]'); page.wait_for_timeout(600)
    print(page.evaluate("""() => {
        const s=document.querySelector('.ls-side'); const w=document.querySelector('.view-in');
        const cs=getComputedStyle(s);
        return {top: cs.top, pos: cs.position, maxH: cs.maxHeight, vheadOnWrap: w.style.getPropertyValue('--vhead-h'), vheadComputed: cs.getPropertyValue('--vhead-h'),
                layoutH: Math.round(document.querySelector('.ls-layout').getBoundingClientRect().height), sideH: Math.round(s.getBoundingClientRect().height), sideTop: Math.round(s.getBoundingClientRect().top),
                docH: document.documentElement.scrollHeight};
    }"""))
    page.evaluate("window.scrollTo({top: 900, behavior:'instant'})"); page.wait_for_timeout(300)
    print(page.evaluate("""() => {
        const s=document.querySelector('.ls-side'); const cs=getComputedStyle(s);
        return {top: cs.top, sideTop: Math.round(s.getBoundingClientRect().top), scrollY: Math.round(scrollY), layoutBottom: Math.round(document.querySelector('.ls-layout').getBoundingClientRect().bottom), sideH: Math.round(s.getBoundingClientRect().height)};
    }"""))
    b.close()
