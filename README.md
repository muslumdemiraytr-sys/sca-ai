# SCA·AI — Tedarik Zinciri için Yapay Zeka

Tedarik zinciri liderleri için yazılı, ücretsiz ve uygulamalı bir yapay zeka e-öğrenme sitesi.
7 modül, modül sonu alıştırmalar, etkileşimli proje puanlama aracı, terimler sözlüğü, bitirme projesi ve liderin kontrol listesi içerir.

Saf HTML/CSS/JS — derleme adımı yoktur. İlerleme ziyaretçinin tarayıcısında (localStorage) tutulur.

## Yapı

| Dosya | İçerik |
| --- | --- |
| `index.html` | Ana sayfa, müfredat, ek kaynaklar |
| `kurs.html?m=<modül>&s=<bölüm>` | Ders okuyucu (son bölüm = alıştırma) |
| `sozluk.html` | Aranabilir terimler sözlüğü |
| `vaka.html` | Bitirme projesi (Anadolu Hızlı Tüketim A.Ş.) |
| `kontrol-listesi.html` | 10 maddelik kontrol listesi, PDF olarak yazdırılabilir |
| `assets/js/content.js` | **Tüm ders içerikleri, sorular, sözlük ve kontrol listesi** |
| `assets/js/app.js` | Gezinme, ilerleme, alıştırmalar, puanlama aracı |
| `assets/css/style.css` | Tasarım (açık/koyu tema) |

## İçerik düzenleme

Yeni bir bölüm, soru veya sözlük terimi eklemek için yalnızca `assets/js/content.js` dosyasını düzenleyin.

## Yerelde çalıştırma

```bash
python3 -m http.server 8000
```

## Yayınlama (GitHub Pages)

Settings → Pages → *Deploy from a branch* → `main` / `(root)`.
