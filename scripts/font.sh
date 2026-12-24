#!/bin/sh
# 改了文案后重跑：把得意黑裁剪到只剩代码里用到的字。
# 用法：sh scripts/font.sh /path/to/SmileySans-Oblique.ttf（需要 pip install fonttools brotli）
set -e
cd "$(dirname "$0")/.."
python3 - "$1" <<'PY'
import glob, sys
from fontTools import subset
from fontTools.ttLib import TTFont
text = ''.join(open(f, encoding='utf8').read() for f in glob.glob('public/js/**/*.js', recursive=True) + ['public/index.html'])
text = ''.join(sorted(set(text) | set(map(chr, range(32, 127)))))
f = TTFont(sys.argv[1])
s = subset.Subsetter(subset.Options(layout_features=['*'])); s.populate(text=text); s.subset(f)
# OFL 保留字体名：裁剪版必须改名
for n in f['name'].names:
    if n.nameID in (1, 3, 4, 6, 16): n.string = 'JLDisplay' if n.nameID == 6 else 'JL Display'
f.flavor = 'woff2'; f.save('public/fonts/jl-display.woff2')
PY
ls -l public/fonts/jl-display.woff2
