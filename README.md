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
| `assets/js/content.js` | Kurs kabuğu ve kontrol listesi |
| `assets/js/modules/m1.js … m7.js` | **Her modülün bölümleri, alıştırmaları ve sözlük terimleri** |
| `assets/js/art.js` | Modül renkleri ve illüstrasyonlar |
| `tools/check.js` | İçerik doğrulayıcı: `node tools/check.js [modül no]` |
| `assets/js/app.js` | Gezinme, ilerleme, alıştırmalar, puanlama aracı |
| `assets/css/style.css` | Tasarım (açık/koyu tema) |

## İçerik düzenleme

Bir modülün bölümlerini, sorularını veya terimlerini değiştirmek için ilgili `assets/js/modules/mN.js` dosyasını düzenleyin, ardından `node tools/check.js N` ile doğrulayın. Şema ve yazım standartları için `.claude/agents/tedarik-zinciri-egitmeni.md` dosyasına bakın.

Alıştırma türleri: çoktan seçmeli (`q`, `options`, `answer`, `explain`) ve açık uçlu (`type: "open"`, `q`, `hint`, `model`). `s` alanı sorunun gösterileceği bölüm numarasıdır.

## Yerelde çalıştırma

```bash
python3 -m http.server 8000
```

## Yayınlama (GitHub Pages)

Settings → Pages → *Deploy from a branch* → `main` / `(root)`.
