"""Build compact OFL webfonts from Google Fonts sources in work/fonts."""
from pathlib import Path
import shutil
from fontTools.ttLib import TTFont
from fontTools import subset
from fontTools.varLib.instancer import instantiateVariableFont
root = Path(__file__).resolve().parents[1]
out = root / "assets/fonts"
out.mkdir(parents=True, exist_ok=True)
inputs = [root / 'index.html', *(root / 'src').glob('*.js')]
chars = set(''.join(p.read_text(encoding='utf-8') for p in inputs))
chars.update(chr(x) for x in range(32,127))
chars.update("。！？：“”‘’（）【】·，、…—％×–《》＋－↗")
def prepare(src, name, text, wt=None):
    f = TTFont(root / 'work/fonts' / (src+'2.ttf'))
    opts = subset.Options()
    opts.hinting = False
    opts.layout_features = ['kern','liga','locl']
    opts.name_IDs = [0,1,2,3,4,5,6,13,14]
    ss = subset.Subsetter(options=opts)
    ss.populate(text=''.join(sorted(text)))
    ss.subset(f)
    if wt is not None:
        instantiateVariableFont(f,{"wght":wt},inplace=True)
    f.flavor='woff2'
    f.save(out / (name+'.woff2'))
    shutil.copyfile(root / 'work/fonts'/ (src+'-license.txt'),out/(name+'-OFL.txt'))
    print(name, len(f.getBestCmap()), (out/(name+'.woff2')).stat().st_size)
prepare('kuaile','comic',chars)
prepare('brush','brush',chars)
prepare('noto','han',chars, (460, 950))
