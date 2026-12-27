"""나눔 글꼴에 없는 수학용 빼기 기호(U+2212)를 줄표 모양으로 추가한다. 없으면 로그 눈금의 10⁻³이 깨진다."""
import glob

from fontTools.ttLib import TTFont

for path in glob.glob("/usr/share/fonts/truetype/nanum/NanumGothic*.ttf"):
    font = TTFont(path)
    for table in font["cmap"].tables:
        if table.isUnicode() and 0x2013 in table.cmap:
            table.cmap.setdefault(0x2212, table.cmap[0x2013])
    font.save(path)
