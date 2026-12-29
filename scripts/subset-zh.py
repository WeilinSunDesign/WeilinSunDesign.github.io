"""Run from repo root after Chinese copy changes. Requires fonttools, brotli
and a directory containing NotoSansSC-VF.ttf and NotoSerifSC-VF.ttf.
"""
import re
import sys
from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont

copy = Path('src/portfolio.zh.ts').read_text(encoding='utf-8')
labels = Path('src/LanguageContext.tsx').read_text(encoding='utf-8')
titles = re.findall(r'^\s*(?:name|headline|title|heading|closing|question):.*', copy, re.M)
titles.append(copy.split('homeNav: {')[-1].split('projects: {')[0])
for family, text in [('Serif', ''.join(titles) + labels), ('Sans', copy + labels)]:
    chars = set(re.findall(r'[\u3000-\u303f\u3400-\u9fff\uff01-\uff60]', text))
    font = TTFont(Path(sys.argv[1]) / f'Noto{family}SC-VF.ttf')
    options = subset.Options()
    options.layout_features = []
    options.hinting = False
    options.name_IDs += [13, 14]
    subsetter = subset.Subsetter(options)
    subsetter.populate(text=''.join(sorted(chars)))
    subsetter.subset(font)
    font.flavor = 'woff2'
    output = Path(f'src/fonts/Noto{family}SC-zh.woff2')
    font.save(output)
    assert set(map(ord, chars)) <= TTFont(output).getBestCmap().keys()
    print(output, len(chars), output.stat().st_size)
