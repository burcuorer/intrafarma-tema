# Intrafarma · açık tema prototipi

Intrafarma web sitesi için açık tonlu yeni tema. Bu repo yalnız tema prototipidir. Eski prototip (`burcuorer/intrafarma`) ayrı bir repodadır ve bu repoda ona dokunulmaz.

## Sayfalar
| Dosya | İçerik |
|---|---|
| `stil-rehberi.html` | Renkler ve kontrast oranları, yazı, boşluk, köşe, gölge, bileşenler, RTL, theme.json eşlemesi |
| `index.html` | Ana sayfa: giriş, etkileşimli hücre + Pro, branşlar, ürün grupları, özel üretim |
| `brans.html?b=<branş>` | Branşa göre ürün grupları ve ürünler |
| `urunler.html` | Ürün listesi: arama, grup ve branş süzgeci (adres çubuğunda saklanır) |
| `urun-detay.html?u=<ürün>` | Ürün detayı. Kapalı ürünlerde önce sağlık çalışanı onayı istenir |

Dil seçmek için adrese `?dil=tr|en|es|fr|ar|it|ru` eklenir ya da üst menüdeki seçici kullanılır. Arapça'da sayfa yönü sağdan sola döner.

## Klasörler
- `tema/tokens.css`: tüm tasarım değerleri, CSS değişkeni olarak. Adlar WordPress theme.json'ın ürettiği adlarla aynıdır.
- `tema/tema.css`: bileşenler. Bu dosyada renk kodu geçmez, yalnız değişken kullanılır.
- `tema/sayfa.js`, `tema/i18n.js`, `tema/veri.js`: üst menü ve alt bilgi, 7 dilli metinler, ürün/branş verisi (eski siteden alındı).
- `theme.json.taslak`: `python3 araclar/theme-json-uret.py` komutuyla `tokens.css` dosyasından üretilir.
- `araclar/denetle.py`: kural denetimi. Renk kodu yok mu, derin lacivert yalnız menü ve footer'da mı, yön özellikleri mantıksal mı, bunlara bakar.

## Hücre ve Pro (eski repodan)
- `hucre.html` ve `assets/`: eski sitenin derlenmiş kabuğu ve dosyaları, `burcuorer/intrafarma@54f56aa` sürümünden değiştirilmeden kopyalandı. `index.html` bu sayfayı iframe içinde gösterir. Pro'ya girildiğinde iframe tam ekrana açılır.
- Eskiye göre yapılan değişiklikler yalnız şunlar:
  - `hucre.html` içine üç satır köprü eklendi (`tema/hucre-kopru.css`, `tema/hucre-kopru.js`).
  - `assets/cell.js` içinde arayüz ve zemin renkleri CSS değişkenine bağlandı. Organel renkleri aynen duruyor.
- `kaynak/hucre/`: `cell3.js` ve kaynak parçaları, `kaynak/pro/`: Pro betikleri ve dil anahtarları (başvuru için, değiştirilmedi).

## Görseller
Tüm görsel alanları yer tutucudur. Fotoğraflar üzerine perde konmadan, metnin yanına yerleşecek biçimde tasarlandı.
