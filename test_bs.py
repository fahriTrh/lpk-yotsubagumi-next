from bs4 import BeautifulSoup
html = '<p>Hiragana, Katakana, Kanji, JFT-Basic &amp; JLPT N5-N4.</p><span>日本語教師・スタッフ</span>'
soup = BeautifulSoup(html, 'html.parser')
out = []
out.append("ORIGINAL: " + repr(html))
out.append("DUMP: " + repr(str(soup)))
open('test_bs_out.txt','w',encoding='utf-8').write("\n".join(out))
