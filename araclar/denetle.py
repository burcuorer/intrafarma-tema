#!/usr/bin/env python3
"""Tema kurallarını denetler. Kullanım: python3 araclar/denetle.py
1) tokens.css dışındaki tema dosyalarında ve sayfalarda renk kodu (#hex, rgb(), hsl()) yok.
2) --wp--preset--color--derin yalnız üst menü, alt bilgi ve stil rehberindeki 'derin örneği' kurallarında.
3) Fiziksel yön özelliği (margin-left, padding-right, left:, right:, text-align:left/right) yok → RTL güvenli."""
import re, os, sys
K = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
SAYFALAR = ['index.html', 'brans.html', 'urunler.html', 'urun-detay.html', 'stil-rehberi.html']
TEMA = ['tema/tema.css', 'tema/sayfa.js', 'tema/i18n.js']
hata = []
def oku(p): return open(os.path.join(K, p), encoding='utf-8').read()
RENK = re.compile(r'#[0-9a-fA-F]{3,8}\b(?![\w-])|\brgba?\(|\bhsla?\(')
for p in TEMA + SAYFALAR:
    s = oku(p)
    if p.endswith('.html'): s = re.sub(r'href="#[^"]*"', '', s)
    for m in RENK.finditer(s):
        bas = s.rfind('\n', 0, m.start()) + 1
        satir = s[bas:s.find('\n', m.start())]
        if 'href=' in satir and m.group(0).startswith('#'): continue
        hata.append('%s:%d renk kodu: %s' % (p, s.count('\n', 0, m.start()) + 1, satir.strip()[:90]))
IZIN = ('.ust-menu', '.ana-nav', '.alt-bilgi', '.derin-ornek')
for p in ['tema/tema.css', 'stil-rehberi.html']:
    s = oku(p)
    for m in re.finditer(r'([^{}]*)\{([^{}]*--wp--preset--color--derin[^{}]*)\}', s):
        sec = m.group(1).strip().split('\n')[-1]
        if not any(i in sec for i in IZIN): hata.append('%s derin renk izinsiz yerde: %s' % (p, sec[:80]))
    for m in re.finditer(r'style="[^"]*--wp--preset--color--derin', s):
        hata.append('%s satır içi derin renk' % p)
FIZ = re.compile(r'(?<![\w-])(margin-left|margin-right|padding-left|padding-right|border-left|border-right|text-align:\s*(left|right)|(?<![-\w])left:|(?<![-\w])right:)')
for p in ['tema/tema.css', 'stil-rehberi.html'] + SAYFALAR:
    for m in FIZ.finditer(oku(p)): hata.append('%s fiziksel yön özelliği: %s' % (p, m.group(0)))
print('\n'.join(sorted(set(hata))) or 'Denetim temiz: renk kodu yok, derin yalnız çerçevede, yön özellikleri mantıksal.')
sys.exit(1 if hata else 0)
