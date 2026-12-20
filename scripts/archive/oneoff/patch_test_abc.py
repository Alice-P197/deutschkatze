p = r'C:\Users\Fischer\.gemini\antigravity\brain\1da90a91-c6e7-4045-9e47-1cdef6456810\scratch\test_abc.py'
s = open(p, encoding='utf-8').read()
s = s.replace("print('1d. plan after srs:', stp['vocabCount'], stp['vocabDone'], stp['readingId'], stp['listeningId'])", "print('1d. plan after srs:', stp['vocabCount'], stp['vocabDone'], stp['plan']['readingId'], stp['plan']['listeningId'])")
s = s.replace("assert active_rid == stp['readingId']", "assert active_rid == stp['plan']['readingId']")
open(p, 'w', encoding='utf-8').write(s)
print('patched')
