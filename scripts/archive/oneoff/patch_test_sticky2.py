p = r'C:\Users\Fischer\.gemini\antigravity\brain\1da90a91-c6e7-4045-9e47-1cdef6456810\scratch\test_sticky.py'
s = open(p, encoding='utf-8').read()
s = s.replace("""                sidePos: side ? getComputedStyle(side).position : null,""",
"""                sidePos: side ? getComputedStyle(side).position : null,
                layoutBottom: document.querySelector('.ls-layout') ? Math.round(document.querySelector('.ls-layout').getBoundingClientRect().bottom) : null,
                innerH: window.innerHeight,""")
s = s.replace("""        if st['sideTop'] is not None and st['sidePos'] == 'sticky' and st['scrollY'] > 0:
            ok = ok and st['sideTop'] >= st['headBottom'] - 1""",
"""        if st['sideTop'] is not None and st['sidePos'] == 'sticky' and st['scrollY'] > 0 and st['layoutBottom'] > st['innerH'] + 2:
            ok = ok and st['sideTop'] >= st['headBottom'] - 1""")
s = s.replace("""        print(f"{route:10s} ok={ok} scrollY={st['scrollY']} headTop={st['headTop']} topbarBottom={st['topbarBottom']} children={st['headChildren']} sideTop={st['sideTop']} sidePos={st['sidePos']} vhead={st['vhead']}")""",
"""        print(f"{route:10s} ok={ok} scrollY={st['scrollY']} headTop={st['headTop']} children={st['headChildren']} sideTop={st['sideTop']} layoutBottom={st['layoutBottom']} innerH={st['innerH']} vhead={st['vhead']}")""")
open(p, 'w', encoding='utf-8').write(s)
print('patched')
