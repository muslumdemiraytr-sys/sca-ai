/* Modül 1: Tedarik Zinciri Liderleri İçin Yapay Zeka Okuryazarlığı
   Şema: README "İçerik şeması" bölümüne bakın. */
window.COURSE.modules[0] = {
  "id": 1,
  "title": "Tedarik Zinciri Liderleri İçin Yapay Zeka Okuryazarlığı",
  "short": "YZ Okuryazarlığı",
  "desc": "Temel kavramlar, üç yapay zeka nesli, projelerin neden başarısız olduğu ve sağlayıcıya sorulacak doğru sorular.",
  "sections": [
    {
      "title": "Temel Kavramlar Hiyerarşisi",
      "html": "\n<div class=\"callout info\"><h4>Bu modülde öğrenecekleriniz</h4><ul>\n  <li>Yapay zeka, makine öğrenimi, derin öğrenme ve üretken YZ arasındaki farkı kendi cümlelerinizle açıklamak.</li>\n  <li>Analitik, üretken ve ajan tabanlı YZ'yi aynı iş akışında konumlandırmak.</li>\n  <li>YZ projelerinin neden değer üretemediğini ve bir problemin gerçekten YZ gerektirip gerektirmediğini ayırt etmek.</li>\n  <li>Bir sağlayıcının \"doğruluk\" iddiasını MAPE ve sapma (bias) gibi metriklerle sorgulamak.</li>\n</ul></div>\n<p class=\"intro\">Bir tedarik zinciri yöneticisinin veri bilimci olmasına gerek yoktur; ancak teknoloji sağlayıcılarıyla masaya oturduğunda veya BT ekibiyle proje geliştirdiğinde doğru soruları sorabilecek bir kavramsal çerçeveye sahip olması şarttır.</p>\n<p>Yapay zeka tek bir yazılım değil, iç içe geçmiş halkalardan oluşan bir teknoloji ailesidir:</p>\n<div class=\"rings\">\n  <svg viewBox=\"0 0 260 260\" role=\"img\" aria-label=\"İç içe halkalar: Yapay Zeka, Makine Öğrenimi, Derin Öğrenme\">\n    <circle cx=\"130\" cy=\"130\" r=\"124\" fill=\"var(--accent-soft)\" stroke=\"var(--accent)\" stroke-width=\"2\"/>\n    <circle cx=\"130\" cy=\"150\" r=\"88\" fill=\"var(--sun-soft)\" stroke=\"var(--sun)\" stroke-width=\"2\"/>\n    <circle cx=\"130\" cy=\"172\" r=\"52\" fill=\"var(--ok-soft)\" stroke=\"var(--ok)\" stroke-width=\"2\"/>\n    <text x=\"130\" y=\"40\" text-anchor=\"middle\" font-family=\"Manrope, sans-serif\" font-weight=\"800\" font-size=\"15\" fill=\"var(--ink)\">Yapay Zeka</text>\n    <text x=\"130\" y=\"94\" text-anchor=\"middle\" font-family=\"Manrope, sans-serif\" font-weight=\"800\" font-size=\"14\" fill=\"var(--ink)\">Makine Öğrenimi</text>\n    <text x=\"130\" y=\"170\" text-anchor=\"middle\" font-family=\"Manrope, sans-serif\" font-weight=\"800\" font-size=\"13\" fill=\"var(--ink)\">Derin</text>\n    <text x=\"130\" y=\"187\" text-anchor=\"middle\" font-family=\"Manrope, sans-serif\" font-weight=\"800\" font-size=\"13\" fill=\"var(--ink)\">Öğrenme</text>\n  </svg>\n  <div>\n    <p><strong>Yapay Zeka (Artificial Intelligence, AI):</strong> Makinelerin insan zekasına özgü problem çözme, karar verme ve örüntü yakalama becerilerini sergilemesini sağlayan en geniş şemsiye kavramdır. Kural tabanlı uzman sistemler de bu şemsiyenin altındadır.</p>\n    <p><strong>Makine Öğrenimi (Machine Learning, ML):</strong> Bugünkü kurumsal YZ uygulamalarının büyük kısmının kalbidir. Yazılımcıların her ihtimal için tek tek kural yazması yerine, algoritmanın geçmiş verileri (örneğin son 5 yılın satış ve mevsimsel dalgalanma verilerini) inceleyerek kendi kurallarını çıkarması ve yeni veriyle güncellendikçe tahminlerini iyileştirmesidir. Tedarik zincirinde en sık <strong>Öngörücü Analitik (Predictive Analytics)</strong> olarak karşımıza çıkar: talep, gecikme veya arıza tahmini.</p>\n  </div>\n</div>\n<p><strong>Derin Öğrenme (Deep Learning):</strong> Makine öğreniminin, insan beynindeki nöronlardan esinlenen çok katmanlı yapay sinir ağlarını kullanan alt dalıdır. Özellikle görüntü, ses, serbest metin ve yoğun sensör verisi gibi yapılandırılmamış verilerde güçlüdür. Bugün konuştuğumuz <strong>Büyük Dil Modelleri (Large Language Models, LLM)</strong> ve üretken yapay zeka da derin öğrenmenin ürünüdür.</p>\n<div class=\"callout info\"><h4>Pratik not</h4><p>Her tahmin probleminde derin öğrenme gerekmez. Haftalık talep tahmini gibi tablo verisiyle çalışan pek çok işte daha basit istatistiksel veya klasik makine öğrenimi modelleri aynı ya da daha iyi sonuç verir; üstelik daha kolay açıklanır. \"Daha karmaşık model = daha iyi\" varsayımını sorgulayın.</p></div>\n<h3>Tamamlayıcı Teknolojiler: Zincirin Gözü ve Kulağı</h3>\n<div class=\"cards-3\" style=\"grid-template-columns:1fr 1fr\">\n  <div><b>Doğal Dil İşleme (Natural Language Processing, NLP)</b>Makinelerin sözleşmeleri, e-postaları ve gümrük belgelerini okuyup anlamasını, örneğin bir faturadaki tutarı ve vadeyi otomatik çıkarmasını sağlar.</div>\n  <div><b>Bilgisayarlı Görü (Computer Vision)</b>Depolardaki hasarlı kolileri, yanlış etiketleri veya üretim bandındaki hatalı ürünleri kameralarla tespit eder.</div>\n</div>"
    },
    {
      "title": "Uygulama Biçimine Göre 3 Yapay Zeka Nesli",
      "html": "\n<p class=\"intro\">Aynı arıza senaryosu üzerinden bakıldığında, üç yapay zeka neslinin birbirini nasıl tamamladığı netleşir: biri <em>tahmin eder</em>, biri <em>yazar</em>, biri <em>harekete geçer</em>.</p>\n<div class=\"tbl-wrap\"><table>\n  <thead><tr><th>Özellik</th><th>1. Geleneksel (Analitik) YZ</th><th>2. Üretken YZ (GenAI)</th><th>3. Ajan Tabanlı YZ (Agentic AI)</th></tr></thead>\n  <tbody>\n    <tr><th>Temel İşlevi</th><td>Verideki örüntüyü bulur, sınıflandırır ve tahmin eder.</td><td>Öğrendiği örüntülerden yeni metin, rapor, kod veya görsel üretir.</td><td>Bir hedefi alt adımlara böler, araçları (e-posta, ERP, web) kullanarak adımları yürütür ve sonucu kontrol eder.</td></tr>\n    <tr><th>Çalışma Mantığı</th><td>İstatistiksel ve makine öğrenimi modelleri.</td><td>Büyük Dil Modelleri (LLM) ve benzeri üretken modeller.</td><td>Genellikle bir LLM'in planlama yeteneği + sistemlere bağlanan araçlar + kurallar ve onay adımları. Tek bir ajan da olabilir, birlikte çalışan birden fazla ajan da.</td></tr>\n    <tr><th>Tedarik Zinciri Örneği</th><td>Sensör verilerinden (ısı, titreşim) bir paketleme makinesinin önümüzdeki günlerde arızalanma olasılığının yükseldiğini tahmin etmek.</td><td>Arıza tahminini alıp bakım ekibi için adım adım onarım kılavuzu, özet rapor ve vardiya planı taslağı yazmak.</td><td>Yedek parça için 5 tedarikçiye e-posta atıp teklif istemek, teklifleri kıyaslayıp yönetici onayına sunmak ve onay sonrası ERP'de siparişi açmak.</td></tr>\n  </tbody>\n</table></div>\n<div class=\"callout info\"><h4>Dikkat edin</h4><p>\"Nesil\" kelimesi bir öncekinin yerini aldığı anlamına gelmez; üçü birbirinin rakibi değildir. En güçlü çözümler genellikle analitik YZ'nin tahminini, üretken YZ'nin anlatımını ve ajan YZ'nin aksiyonunu tek bir iş akışında birleştirir.</p></div>\n<div class=\"callout\"><h4>Döngüdeki insan (Human-in-the-loop)</h4><p>Yukarıdaki ajan örneğinde siparişi açmadan önce bir yöneticinin onayı vardır. Bu tesadüf değildir: para harcatan, sözleşme bağlayan veya müşteriye giden aksiyonlarda onay adımlarını, harcama limitlerini ve geri alma imkânını baştan tasarlayın. Ajanın neyi <em>kendi başına</em>, neyi <em>onayla</em> yapabileceğini yazılı bir yetki matrisiyle belirleyin.</p></div>"
    },
    {
      "title": "Gerçeklik Kontrolü: YZ Projelerinin Çoğu Neden Değer Üretemez?",
      "html": "\n<p class=\"intro\">Sektör araştırmaları, kurumsal yapay zeka girişimlerinin önemli bir kısmının pilot aşamasını geçemediğini veya beklenen değeri üretemediğini gösteriyor. Sıkça dile getirilen tahminlere göre bu oran %80'e kadar çıkabiliyor (örneğin RAND Corporation'ın 2024 tarihli raporu bu tür tahminleri aktarır). Kesin oran kaynağa ve \"başarısızlık\" tanımına göre değişir; ancak mesaj nettir: Teknoloji tek başına değer üretmez.</p>\n<p>En sık görülen dört sebep:</p>\n<ol>\n  <li><strong>Yanlış probleme odaklanmak:</strong> İş etkisini ölçmeden sırf popüler olduğu için teknoloji satın almak.</li>\n  <li><strong>Aşırı güven:</strong> Yapay zekanın her sorunu tek tuşla çözeceğine inanmak; süreç, rol ve karar kurallarını değiştirmeden aracı eklemek.</li>\n  <li><strong>Basit sorunlara karmaşık çözümler aramak:</strong> Basit bir Excel formülü veya standart bir otomasyon kuralıyla çözülebilecek işler için pahalı yapay zeka modelleri kurmak.</li>\n  <li><strong>Veri ve altyapı hazırlığını hafife almak:</strong> Ana veri dağınıkken, geçmiş veri eksikken veya sistemler birbirine bağlı değilken model kurmaya çalışmak.</li>\n</ol>\n<div class=\"callout\"><h4>Unutulmaması Gereken Sınırlar</h4><p>Yapay zeka ürettiği çıktının anlamını insan gibi kavramaz; büyük veri üzerinde istatistiksel olasılık hesabı yapar ve sağduyudan yoksundur. Çok karmaşık modellerde sonuca tam olarak nasıl ulaştığını açıklamak zordur (<strong>Kara Kutu / Black Box Sorunu</strong>); <strong>Açıklanabilir YZ (Explainable AI, XAI)</strong> teknikleri bu sorunu azaltır ama tamamen ortadan kaldırmaz. En önemlisi: yapay zeka etik veya ticari sorumluluk alamaz. <strong>Son karar ve sorumluluk daima insan liderlerdedir.</strong></p></div>\n<h3>Bu problem gerçekten YZ gerektiriyor mu? Hızlı test</h3>\n<ul>\n  <li>Kural net ve az sayıdaysa (\"stok 100'ün altına düşerse sipariş aç\") → standart yazılım kuralı veya otomasyon yeterlidir.</li>\n  <li>Karar çok sayıda değişkene ve değişen örüntülere bağlıysa (talep, hava, kampanya, rakip fiyatı) → makine öğrenimi değer katabilir.</li>\n  <li>İş serbest metin, belge veya yazışma üretmek/okumak ise → üretken YZ adaydır.</li>\n  <li>Hiçbiri değil de süreç tıkanıklığı varsa → önce süreci düzeltin (Modül 2).</li>\n</ul>"
    },
    {
      "title": "Doğru Soruları Sormak: Sağlayıcıya ve BT'ye 10 Soru",
      "html": "\n<p class=\"intro\">Bir YZ çözümünü satın almadan veya geliştirmeye onay vermeden önce, teknik ayrıntıya girmeden şu soruları sorabilirsiniz. Cevapların netliği, çözümün olgunluğu hakkında çok şey söyler.</p>\n<h3>Sağlayıcı ve BT değerlendirme listesi</h3>\n<ol>\n  <li><strong>Hangi iş kararını iyileştiriyor?</strong> Çıktıyı kim, hangi sıklıkla, hangi kararda kullanacak?</li>\n  <li><strong>Başarıyı nasıl ölçüyoruz?</strong> Hangi metrik (ör. MAPE, sapma, OTIF), hangi başlangıç değerine (baseline) göre?</li>\n  <li><strong>Hangi verilerle çalışıyor?</strong> Kaç yıllık geçmiş, hangi sistemlerden, hangi sıklıkta güncelleniyor?</li>\n  <li><strong>Doğruluk nasıl test edildi?</strong> Modelin eğitimde hiç görmediği bir dönemde mi (out-of-sample), yoksa eğitim verisinin kendisinde mi?</li>\n  <li><strong>Hangi seviyede ölçüldü?</strong> Toplam şirket düzeyinde mi, SKU-depo-hafta düzeyinde mi? Hangi tahmin ufkunda (1 hafta mı, tedarik süresi kadar mı)?</li>\n  <li><strong>Basit bir alternatife göre ne kadar iyi?</strong> \"Geçen yılın aynı haftası\" veya hareketli ortalama gibi basit (naive) bir yönteme karşı kaç puan kazandırıyor?</li>\n  <li><strong>Çıktıyı açıklayabiliyor mu?</strong> Planlamacı \"bu tahmin neden yükseldi?\" diye sorduğunda hangi etkenleri görüyor?</li>\n  <li><strong>Verimiz nereye gidiyor?</strong> Nerede barındırılıyor, sağlayıcı modelini bizim verimizle eğitiyor mu, KVKK ve sözleşme koşulları ne?</li>\n  <li><strong>Performans düşerse ne olacak?</strong> Model kayması (model drift) nasıl izleniyor, kim alarm alıyor, yeniden eğitimi kim yapıyor?</li>\n  <li><strong>Toplam maliyet ne?</strong> Lisans dışında entegrasyon, veri hazırlığı, iç ekip zamanı ve yıllık bakım maliyeti dahil.</li>\n</ol>\n<h3>Doğruluk metriklerini okumak: MAPE ve sapma</h3>\n<p><strong>MAPE (Mean Absolute Percentage Error, Ortalama Mutlak Yüzde Hata)</strong>, her dönemdeki hatanın gerçekleşene oranının ortalamasıdır. <strong>Sapma (Bias)</strong> ise hataların bir yöne yığılıp yığılmadığını gösterir. İkisi birlikte okunmalıdır. Aşağıdaki örnek rakamlar temsilidir:</p>\n<div class=\"tbl-wrap\"><table>\n  <thead><tr><th>Hafta</th><th>A ürünü: gerçek / tahmin</th><th>A ürünü: yüzde hata</th><th>B ürünü: gerçek / tahmin</th><th>B ürünü: yüzde hata</th></tr></thead>\n  <tbody>\n    <tr><td>1</td><td>100 / 90</td><td>%10 (eksik)</td><td>100 / 115</td><td>%15 (fazla)</td></tr>\n    <tr><td>2</td><td>80 / 100</td><td>%25 (fazla)</td><td>100 / 110</td><td>%10 (fazla)</td></tr>\n    <tr><td>3</td><td>120 / 110</td><td>%8,3 (eksik)</td><td>100 / 120</td><td>%20 (fazla)</td></tr>\n    <tr><th>Sonuç</th><td colspan=\"2\">MAPE ≈ %14,4 · Toplam sapma: 0 (hatalar dengeli)</td><td colspan=\"2\">MAPE = %15 · Toplam sapma: +45 adet (+%15, sürekli fazla)</td></tr>\n  </tbody>\n</table></div>\n<p>İki ürünün MAPE'si neredeyse aynı, ama anlamları çok farklı: B ürününde model <em>sistematik olarak</em> fazla tahmin ediyor. Bu, her hafta gereğinden fazla stok ve bağlanan sermaye demektir. Sürekli eksik tahmin ise stoksuzluk ve kayıp satış üretir.</p>\n<div class=\"callout\"><h4>Sık yapılan hatalar</h4><ul>\n  <li><strong>\"%95 doğruluk\" cümlesini olduğu gibi kabul etmek.</strong> Hangi metrik, hangi seviye, hangi ufuk ve hangi test dönemi sorularını sormadan rakam anlamsızdır.</li>\n  <li><strong>Düşük hacimli ürünlerde MAPE'ye bakmak.</strong> Gerçekleşen 2 adet, tahmin 4 adetse hata %100 görünür. Bu tür ürünlerde hacim ağırlıklı MAPE (WMAPE) gibi metrikler daha anlamlıdır (yukarıdaki A ürünü için WMAPE = 40 / 300 ≈ %13,3).</li>\n  <li><strong>Sapmayı hiç ölçmemek.</strong> Ortalama hata iyi görünürken stoklar sessizce şişebilir.</li>\n</ul></div>"
    }
  ],
  "quiz": [
    {
      "s": 1,
      "q": "Algoritmanın son 5 yılın satış verilerini inceleyerek kendi kurallarını çıkarması ve yeni veriyle tahminlerini iyileştirmesi hangi kavramı tanımlar?",
      "options": [
        "Doğal Dil İşleme (NLP)",
        "Kural tabanlı otomasyon",
        "Makine Öğrenimi (ML)",
        "Bilgisayarlı Görü"
      ],
      "answer": 2,
      "explain": "Makine öğreniminde kurallar tek tek yazılmaz, geçmiş veriden öğrenilir. Kural tabanlı otomasyonda ise kuralları insan yazar; veri arttıkça kendiliğinden iyileşmez."
    },
    {
      "s": 2,
      "q": "Yedek parça için tedarikçilerden teklif isteyen, teklifleri kıyaslayıp yönetici onayına sunan ve onay sonrası ERP'de siparişi açan sistem hangi nesle örnektir?",
      "options": [
        "Ajan Tabanlı YZ (Agentic AI)",
        "Üretken YZ (GenAI)",
        "Geleneksel (Analitik) YZ",
        "Derin Öğrenme"
      ],
      "answer": 0,
      "explain": "Hedefi alt adımlara bölüp sistemlerde aksiyon alan yapı ajan tabanlı YZ'dir. Üretken YZ yalnızca metni (örneğin teklif e-postasını) yazar; aksiyonu almaz. Onay adımı ise döngüdeki insan ilkesinin gereğidir."
    },
    {
      "s": 3,
      "q": "Ekip, “stok 100 adedin altına düşünce otomatik sipariş öner” kuralı için bir makine öğrenimi platformu satın almayı öneriyor. Bu hangi başarısızlık nedenine örnektir?",
      "options": [
        "Aşırı güven",
        "Kara kutu sorunu",
        "Veri ve altyapı hazırlığını hafife almak",
        "Basit sorunlara karmaşık çözümler aramak"
      ],
      "answer": 3,
      "explain": "Kural net ve tek değişkenliyse standart bir yazılım kuralı yeterlidir. Pahalı bir YZ platformu maliyet ve karmaşıklık ekler, değer eklemez."
    },
    {
      "s": 4,
      "q": "Bir sağlayıcı iki ürün için de MAPE'nin yaklaşık %15 olduğunu söylüyor. A ürününde tahminler bazen fazla bazen eksik; B ürününde ise her hafta gerçekleşenin üzerinde. Hangi yorum doğrudur?",
      "options": [
        "MAPE eşit olduğu için iki modelin performansı da aynıdır.",
        "B ürününde sistematik pozitif sapma (bias) var; bu sürekli fazla stok riski demektir.",
        "A ürünü daha kötüdür çünkü hataları dalgalanıyor.",
        "MAPE %15 olduğu için iki model de kullanılamaz."
      ],
      "answer": 1,
      "explain": "MAPE hatanın büyüklüğünü, sapma ise yönünü gösterir. Hataları tek yöne yığılan model, ortalama hata aynı olsa bile stokları sistematik olarak şişirir. Bu yüzden ikisi birlikte okunmalıdır."
    },
    {
      "s": 4,
      "q": "Bir sağlayıcı “modelimiz %95 doğru” diyor. İlk sormanız gereken soru hangisidir?",
      "options": [
        "Model hangi programlama diliyle yazıldı?",
        "Model kaç katmanlı bir sinir ağı kullanıyor?",
        "Bu doğruluk hangi metrikle, hangi seviyede (ör. SKU-depo-hafta), hangi ufukta ve eğitimde kullanılmamış hangi dönemle ölçüldü?",
        "Lisans fiyatında indirim yapılabilir mi?"
      ],
      "answer": 2,
      "explain": "Doğruluk rakamı; metrik, toplulaştırma seviyesi, tahmin ufku ve test dönemi bilinmeden yorumlanamaz. Şirket toplamında %95 olan doğruluk SKU-depo seviyesinde çok daha düşük olabilir."
    }
  ],
  "terms": [
    {
      "term": "Açıklanabilir YZ",
      "en": "Explainable AI (XAI)",
      "def": "Bir modelin belirli bir sonuca hangi etkenler nedeniyle ulaştığını insanların anlayabileceği biçimde gösteren yöntemler; kara kutu sorununu azaltır."
    },
    {
      "term": "Ajan Tabanlı YZ",
      "en": "Agentic AI",
      "def": "Bir hedefi alt adımlara bölen ve araçlar (e-posta, ERP, web) aracılığıyla adımları yürüten yapay zeka; tek bir ajan veya birlikte çalışan birden fazla ajandan oluşabilir."
    },
    {
      "term": "Bilgisayarlı Görü",
      "en": "Computer Vision",
      "def": "Kamera görüntülerinden nesneleri, hasarları veya hataları tespit eden yapay zeka teknolojisi; örneğin hasarlı kolilerin veya hatalı ürünlerin bulunması."
    },
    {
      "term": "Büyük Dil Modeli",
      "en": "Large Language Model (LLM)",
      "def": "Çok büyük metin verisiyle eğitilmiş, metin anlayıp üretebilen derin öğrenme modeli; üretken YZ uygulamalarının temelidir."
    },
    {
      "term": "Derin Öğrenme",
      "en": "Deep Learning",
      "def": "İnsan beynindeki nöronlardan esinlenen çok katmanlı yapay sinir ağlarını kullanan makine öğrenimi alt dalı; görüntü, metin ve ses gibi yapılandırılmamış verilerde güçlüdür."
    },
    {
      "term": "Doğal Dil İşleme",
      "en": "Natural Language Processing (NLP)",
      "def": "Makinelerin sözleşme, e-posta ve gümrük belgesi gibi insan dilindeki metinleri okuyup anlamasını ve işlemesini sağlayan teknoloji."
    },
    {
      "term": "Döngüdeki İnsan",
      "en": "Human-in-the-loop",
      "def": "YZ sisteminin belirli kararları veya aksiyonları bir insanın onayı ya da denetimi olmadan uygulayamadığı tasarım ilkesi."
    },
    {
      "term": "Kara Kutu",
      "en": "Black Box",
      "def": "Karmaşık modellerin bir sonuca hangi etkenlerle ulaştığının insan tarafından kolayca izlenip açıklanamaması durumu."
    },
    {
      "term": "MAPE",
      "en": "Mean Absolute Percentage Error",
      "def": "Ortalama Mutlak Yüzde Hata: her dönemdeki tahmin hatasının gerçekleşene oranının ortalaması. Hatanın büyüklüğünü gösterir, yönünü göstermez; düşük hacimli ürünlerde yanıltıcı olabilir."
    },
    {
      "term": "Makine Öğrenimi",
      "en": "Machine Learning",
      "def": "Algoritmanın kuralları geçmiş veriden kendisinin çıkarması ve yeni veriyle tahminlerini iyileştirmesi."
    },
    {
      "term": "Öngörücü Analitik",
      "en": "Predictive Analytics",
      "def": "Geçmiş veriden talep, arıza veya gecikme gibi gelecekteki olaylar için tahmin üretmek; tedarik zincirinde makine öğreniminin en yaygın kullanım alanıdır."
    },
    {
      "term": "Sapma",
      "en": "Forecast Bias",
      "def": "Tahmin hatalarının sistematik olarak tek yöne yığılması; sürekli fazla tahmin stok şişkinliğine, sürekli eksik tahmin stoksuzluğa yol açar."
    },
    {
      "term": "Üretken YZ",
      "en": "Generative AI",
      "def": "Büyük Dil Modelleri (LLM) gibi modellerle yeni metin, rapor, kod veya görsel üreten yapay zeka nesli."
    }
  ]
};
