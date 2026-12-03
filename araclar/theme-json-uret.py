#!/usr/bin/env python3
"""tema/tokens.css → theme.json.taslak. Kullanım: python3 araclar/theme-json-uret.py
Değişkenler tek kaynaktan (tokens.css) okunur; theme.json elle düzenlenmez."""
import re, json, os, collections
K = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
css = open(os.path.join(K, 'tema', 'tokens.css'), encoding='utf-8').read()
css = re.sub(r'/\*.*?\*/', '', css, flags=re.S)
V = collections.OrderedDict(re.findall(r'(--[a-z0-9-]+)\s*:\s*([^;]+);', css))
AD = {'ana':'Ana mavi','acik':'Açık mavi','derin':'Derin lacivert','teal':'Teal','buz':'Buz','notr':'Sıcak nötr','metin':'Metin','ikincil':'İkincil metin','beyaz':'Beyaz',
      'baslik':'Başlık','govde':'Gövde','arapca':'Arapça','mono':'Mono',
      'kucuk':'Küçük','normal':'Normal','orta':'Orta','buyuk':'Büyük','x-buyuk':'Çok büyük','xx-buyuk':'En büyük','hafif':'Hafif','yuksek':'Yüksek'}
def grup(on):
    return [(k[len(on):], v.strip()) for k, v in V.items() if k.startswith(on)]
custom = {}
for k, v in grup('--wp--custom--'):
    a, b = k.split('--', 1)
    custom.setdefault(a, {})[b] = v
tj = {
 "$schema": "https://schemas.wp.org/trunk/theme.json", "version": 3,
 "settings": {
  "appearanceTools": True,
  "color": {"defaultPalette": False, "defaultGradients": False, "custom": False, "customGradient": False,
            "palette": [{"slug": s, "name": AD.get(s, s), "color": c} for s, c in grup('--wp--preset--color--')]},
  "typography": {"defaultFontSizes": False, "customFontSize": False, "fluid": False,
            "fontFamilies": [{"slug": s, "name": AD.get(s, s), "fontFamily": c} for s, c in grup('--wp--preset--font-family--')],
            "fontSizes": [{"slug": s, "name": AD.get(s, s), "size": c} for s, c in grup('--wp--preset--font-size--')]},
  "spacing": {"defaultSpacingSizes": False, "units": ["px", "rem", "%", "vw"],
            "spacingSizes": [{"slug": s, "name": s, "size": c} for s, c in grup('--wp--preset--spacing--')]},
  "shadow": {"defaultPresets": False, "presets": [{"slug": s, "name": AD.get(s, s), "shadow": c} for s, c in grup('--wp--preset--shadow--')]},
  "layout": {"contentSize": V['--wp--style--global--content-size'], "wideSize": V['--wp--style--global--wide-size']},
  "custom": custom
 },
 "styles": {
  "color": {"background": "var(--wp--preset--color--beyaz)", "text": "var(--wp--preset--color--metin)"},
  "typography": {"fontFamily": "var(--wp--preset--font-family--govde)", "fontSize": "var(--wp--preset--font-size--normal)", "lineHeight": "var(--wp--custom--yazi--satir-govde)"},
  "elements": {
   "heading": {"typography": {"fontFamily": "var(--wp--preset--font-family--baslik)", "lineHeight": "var(--wp--custom--yazi--satir-baslik)", "letterSpacing": "var(--wp--custom--yazi--harf-baslik)"}, "color": {"text": "var(--wp--preset--color--metin)"}},
   "link": {"color": {"text": "var(--wp--preset--color--ana)"}, ":hover": {"color": {"text": "var(--wp--preset--color--acik)"}}},
   "button": {"color": {"background": "var(--wp--preset--color--ana)", "text": "var(--wp--preset--color--beyaz)"}, "border": {"radius": "var(--wp--custom--kose--tam)"}, ":hover": {"color": {"background": "var(--wp--preset--color--acik)"}}}
  }
 }
}
open(os.path.join(K, 'theme.json.taslak'), 'w', encoding='utf-8', newline='\n').write(json.dumps(tj, ensure_ascii=False, indent=2) + '\n')
print('theme.json.taslak:', len(tj['settings']['color']['palette']), 'renk,', len(tj['settings']['typography']['fontSizes']), 'yazı ölçüsü,', len(tj['settings']['spacing']['spacingSizes']), 'boşluk,', sum(len(x) for x in custom.values()), 'özel değer')
