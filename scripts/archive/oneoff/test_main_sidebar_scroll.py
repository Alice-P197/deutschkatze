from playwright.sync_api import sync_playwright
CHROME = r'C:\Program Files\Google\Chrome\Application\chrome.exe'
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=CHROME, headless=True)
    page = b.new_page(viewport={'width': 1200, 'height': 620})
    page.add_init_script("""
        localStorage.clear();
        localStorage.setItem('schwarzkatze_deutsch_v2', JSON.stringify({tier:1,theme:'light',sidebarCollapsed:false,onboardingDone:true,progress:{grammarMastered:[],vocabMastered:[],readingDone:[],listeningDone:[],typingBest:{wpm:0,accuracy:0,sessions:0,umlautErrors:0},typingMistakes:[],vocabReview:[],examBest:{},activity:{date:'',count:0},streak:{count:1,lastDate:''},checkins:{},lastVisited:[],srs:{},reviewLog:[],speakingDone:[],writingLog:[]}}));
    """)
    page.goto('http://127.0.0.1:8899/', wait_until='domcontentloaded'); page.wait_for_timeout(800)
    info = page.evaluate("() => { const s=document.querySelector('.side-nav'); return {sh:s.scrollHeight, ch:s.clientHeight}; }")
    page.evaluate("document.querySelector('.side-nav').scrollTop = 9999"); page.wait_for_timeout(200)
    before = page.evaluate("document.querySelector('.side-nav').scrollTop")
    page.click('.nav-item[data-route="corpus"]'); page.wait_for_timeout(500)
    after = page.evaluate("document.querySelector('.side-nav').scrollTop")
    print('main side-nav', info, 'scrollTop', before, '->', after)
    b.close()
