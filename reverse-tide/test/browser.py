"""Exercise the standalone file in an offline browser, with real UI controls."""
from pathlib import Path
import os
import sys
import struct

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
TEMP = ROOT / "tmp"
TEMP.mkdir(exist_ok=True)
for variable in ("TMP","TMPDIR","TEMP"):
    os.environ[variable] = str(TEMP)
FILE = (ROOT / "index.html").as_uri()

def launch(pw,engine):
    if engine == 'firefox':
        default_path = Path(pw.firefox.executable_path)
        if default_path.is_file():
            return pw.firefox.launch()
        candidates = sorted((Path(os.environ["LOCALAPPDATA"])/'ms-playwright').glob('firefox-*/firefox/firefox.exe'))
        return pw.firefox.launch(executable_path=str(candidates[-1]))
    return pw.chromium.launch(channel=engine, args=['--disable-background-networking'])

def run(pw, engine):
    b=launch(pw,engine)
    print(engine,b.version,flush=True)
    failures=[]
    def opened(**opts):
        p=b.new_page(offline=True,accept_downloads=True,**opts)
        p.set_default_timeout(12000)
        p.on("pageerror",lambda error: failures.append(str(error)))
        p.on("request",lambda req: failures.append(req.url[:160]) if req.url.startswith(('http:','https:')) else None)
        p.goto(FILE)
        p.wait_for_selector("#main[data-action=round]")
        p.evaluate("""() => {
          const pixels=()=>new Uint32Array(document.getElementById('scene').getContext('2d')
            .getImageData(0,0,1856,848).data.buffer);
          const orig=pixels();
          window.difference=()=>{
            const s=pixels();
            let count=0;
            for(let i=0;i<orig.length;i++)count+=s[i]!==orig[i];
            return count;
          }
        }""")
        return p
    try:
        t=opened(viewport={'width':1366,'height':768},reduced_motion='reduce')
        def act(name):
            t.wait_for_selector('#main[data-action='+name+']')
        def click(id='main'):
            t.locator('#'+id).click()
        def story(contains):
            t.wait_for_function("s=>document.getElementById('story').innerText.includes(s)",arg=contains)
        def seek(n):
            t.locator('#time').fill(str(n))
            t.wait_for_function("n=>Number(document.getElementById('now').textContent)===n",arg=n)
        def diff():
            return t.evaluate("difference()")
        click()
        act('pick')
        assert diff()==0
        click()
        act('confirm')
        assert '128' in t.locator('#blue').text_content()
        click()
        act('cure')
        assert diff()==1229049
        assert '1,229,049' in t.locator('#story').text_content()
        t.keyboard.down('c')
        assert diff()==0
        t.keyboard.up('c')
        assert diff()==1229049
        click('compare')
        assert diff()>1500000
        click('compare')
        assert diff()==1229049
        t.locator('#scene').hover()
        t.mouse.down()
        assert diff()==0
        t.mouse.up()
        assert diff()==1229049
        with t.expect_download() as dl:
            click('saveImage')
        saved=dl.value
        assert saved.suggested_filename.endswith('.png')
        assert struct.unpack('>II',saved.path().read_bytes()[16:24])==(1856,848)
        # The animated control and the changed field stay independent during travel.
        seek(160)
        story('1 个像素不同')
        seek(0)
        assert diff()==1229049
        click()
        act('pick')
        assert diff()==0
        print('  flip, independent pixel counts, comparison, export, repair passed',flush=True)
        click('read')
        assert t.locator('#quiet').is_checked()
        assert '4,502' in t.locator('#exampleSum').inner_text()
        click('demo')
        assert '4,503' in t.locator('#exampleSum').inner_text()
        assert t.locator('#exampleText').inner_text()=='奇数，逆时针'
        click('openLog')
        assert t.locator('#logStep').inner_text() == '第 153 步'
        assert '118,293' in t.locator('#reading').inner_text()
        t.locator('#choose').focus()
        t.keyboard.press('ArrowLeft')
        assert '1,245,980' in t.locator('#reading').inner_text()
        click('replay')
        act('cure')
        assert diff()==1245980
        click('stamp')
        t.locator('#choose').focus()
        t.keyboard.press('ArrowRight')
        assert '1,127,687' in t.locator('#reading').inner_text()
        click('replay')
        t.wait_for_function("document.getElementById('detail').innerText.includes('116') && document.getElementById('now').innerText === '000'")
        act('cure')
        assert diff()==1127687
        click('stamp')
        t.locator('#choose').focus()
        t.keyboard.press('Home')
        assert '0.0041%' in t.locator('#logPercent').inner_text()
        t.keyboard.press('End')
        assert '1,229,049' in t.locator('#reading').inner_text()
        click('openGuide')
        assert t.locator('#guide').is_visible()
        t.keyboard.press('Escape')
        assert not t.locator('#method').is_visible()
        click('startOver')
        print('  adjacent observations and live independent replays passed',flush=True)
        seek(80)
        act('back')
        click('other')
        act('confirm')
        t.keyboard.press('ArrowLeft')
        t.keyboard.press('Escape')
        act('back')
        click('other')
        act('confirm')
        t.keyboard.press('ArrowRight')
        t.keyboard.press('Enter')
        act('cure')
        assert diff()==123746
        seek(145)
        click()
        act('pick')
        assert diff()==0
        t.locator('#time').focus()
        t.keyboard.press('End')
        act('back')
        t.wait_for_function("document.getElementById('now').textContent === '160'")
        t.keyboard.press('Home')
        act('round')
        assert diff()==0
        # Pointing to the boundary should alter only one pixel before the return.
        seek(20)
        for x,y in [(0,0),(1,0),(0,1),(1,1)]:
            click('other')
            act('confirm')
            box=t.locator('#scene').bounding_box()
            t.mouse.click(box['x']+(box['width']-4)*x+2,box['y']+(box['height']-4)*y+2)
            act('cure')
            assert 1<diff()<100000
            click('startOver')
            act('round')
            assert diff()==0
            seek(20)
        click()
        act('pick')
        assert diff()==0
        print('  dialog, live parity diagram, keyboard, corners and reset passed',flush=True)
        # Real-time continuous animation, including modal interruption and scrubbing.
        t.emulate_media(reduced_motion='no-preference')
        click('other')
        t.wait_for_function("Number(document.getElementById('now').innerText)>=4")
        click()
        act('resume')
        frozen=t.locator('#now').text_content()
        t.wait_for_timeout(150)
        assert t.locator('#now').text_content()==frozen
        click()
        act('pause')
        click('read')
        frozen=t.locator('#now').text_content()
        t.wait_for_timeout(200)
        assert t.locator('#now').text_content()==frozen
        click('close')
        act('pause')
        click('startOver')
        expect=t.locator('#scale').bounding_box()
        t.mouse.move(expect['x'],expect['y']+12)
        t.mouse.down()
        t.mouse.move(expect['x']+expect['width']*.75,expect['y']+12,steps=12)
        t.mouse.up()
        t.wait_for_function("Math.abs(Number(document.getElementById('now').textContent)-120)<2")
        click('startOver')
        assert diff()==0
        print('  pause, resume, modal interruption and drag passed',flush=True)
        t.close()
        if engine!='firefox':
            t=opened(viewport={'width':390,'height':844},has_touch=True,is_mobile=True,
                     device_scale_factor=2,reduced_motion='reduce')
            assert t.evaluate("document.documentElement.scrollWidth<=innerWidth")
            t.locator('#other').tap()
            act('confirm')
            t.locator('#scene').tap(position={'x':101,'y':78})
            act('cure')
            assert diff()>5000
            t.locator('#main').tap()
            act('pick')
            assert diff()==0
            t.locator('#stamp').tap()
            t.locator('#choose').tap(position={'x':110,'y':70})
            assert 1<int(t.locator('#choose').input_value())<153
            t.locator('#replay').tap()
            act('cure')
            assert diff()>0
            print('  phone viewport with touch passed',flush=True)
        assert not failures, failures
    finally:
        b.close()

if __name__ == "__main__":
    with sync_playwright() as pw:
        for engine in (sys.argv[1:] or ['chrome']):
            run(pw,engine)
    print('All browser checks passed offline.')
