from playwright.sync_api import sync_playwright
CHROME = r'C:\Program Files\Google\Chrome\Application\chrome.exe'
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=CHROME, headless=True)
    page = b.new_page(viewport={'width': 1440, 'height': 950})
    page.add_init_script("""
        localStorage.clear();
        localStorage.setItem('schwarzkatze_deutsch_v2', JSON.stringify({tier:1,theme:'light',sidebarCollapsed:false,onboardingDone:true,progress:{grammarMastered:[],vocabMastered:[],readingDone:[],listeningDone:[],typingBest:{wpm:0,accuracy:0,sessions:0,umlautErrors:0},typingMistakes:[],vocabReview:[],examBest:{},activity:{date:'',count:0},streak:{count:1,lastDate:''},checkins:{},lastVisited:[],srs:{},reviewLog:[],speakingDone:[],writingLog:[]}}));
    """)
    page.goto('http://127.0.0.1:8899/', wait_until='domcontentloaded')
    page.wait_for_timeout(800)
    page.click('.nav-item[data-route="standards"]'); page.wait_for_timeout(500)
    print('st before:', page.evaluate("JSON.stringify(window.Utils.viewState('standards'))"))
    page.click('.std-tab[data-code="C1"]'); page.wait_for_timeout(500)
    print('st after click:', page.evaluate("JSON.stringify(window.Utils.viewState('standards'))"))
    page.click('.nav-item[data-route="home"]'); page.wait_for_timeout(400)
    print('st after home:', page.evaluate("JSON.stringify(window.Utils.viewState('standards'))"), 'tier', page.evaluate("window.App.state.tier"))
    page.click('.nav-item[data-route="standards"]'); page.wait_for_timeout(500)
    print('st after return:', page.evaluate("JSON.stringify(window.Utils.viewState('standards'))"))
    print('active:', page.evaluate("document.querySelector('.std-tab.active')?.dataset.code"))
    b.close()
