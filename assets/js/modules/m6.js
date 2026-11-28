/* Modül 6: Kusursuz Uygulama – Çevik Yönetim, Veri ve ROI
   Şema: README "İçerik şeması" bölümüne bakın. */
window.COURSE.modules[5] = {
  "id": 6,
  "title": "Kusursuz Uygulama – Çevik Yönetim, Veri ve ROI",
  "short": "Çevik Uygulama, Veri ve ROI",
  "desc": "Beş çevik ilke, sağlam veri temeli, dengeli puan kartı, 90 günlük pilot planı ve model izleme.",
  "sections": [
    {
      "title": "Yapay Zekada Neden Çevik Olmak Zorundayız?",
      "html": "\n<div class=\"callout info\"><h4>Bu modülde öğrenecekleriniz</h4><ul>\n  <li>YZ projelerinde çevik yaklaşımın beş ilkesini sahaya uygulamak.</li>\n  <li>Veri kalitesini ölçmek ve veri sahipliğini iş birimlerine dağıtmak.</li>\n  <li>Bir YZ projesinin değerini finansal, operasyonel ve stratejik boyutlarda ölçmek; TL bazında basit bir ROI hesabı okumak.</li>\n  <li>90 günlük bir pilot planlamak ve canlıdaki bir modelin performans kaybını (model kayması) izlemek.</li>\n</ul></div>\n<p class=\"intro\">Geleneksel ERP kurulumlarında aylar süren hazırlık yapılır ve belirlenen bir tarihte sistem tek seferde canlıya alınır (big bang geçiş). Yapay zekada bu yöntem genellikle çalışmaz.</p>\n<p>Çünkü test ortamında yüksek doğrulukla çalışan bir tahmin algoritması (örneğin %95), gerçek dünyanın kaotik verisiyle karşılaştığında beklenmedik tepkiler verebilir. Ayrıca yapay zeka kullanıldıkça yeni veri üretir, yeni veriyle beslendikçe iyileşir (<strong>Erdemli Döngü / Virtuous Cycle</strong>).</p>\n<div class=\"callout\"><h4>Erdemli döngünün tersi de olabilir</h4><p>Stoksuz kalınan haftalarda satış sıfır görünür, ama talep sıfır değildir. Model bu veriyi \"talep yok\" diye öğrenirse daha az stok önerir, daha çok stoksuzluk yaşanır ve döngü kısır hale gelir. Stoksuzluk dönemlerini işaretlemek ve planlamacı müdahalelerini kayıt altına almak bu yüzden önemlidir.</p></div>\n<h3>Sahada Uygulanacak 5 Çevik İlke</h3>\n<ol>\n  <li><strong>Küçük Başla, Kanıtla, Ölçeklendir:</strong> Süreç madenciliğini aynı anda 10 depoda başlatmayın. Tek bir deponun yalnızca \"mal kabul\" sürecinde başlatın, değeri kanıtlayın, hataları öğrenip diğer 9 depoya yayın.</li>\n  <li><strong>Hızlı Prototipleme (Proof of Concept, PoC):</strong> Tüm şirket verisinin yıllarca temizlenmesini beklemeyin. Örneğin satın alma verisinin yalnızca %15'lik temiz bir kısmını alıp en büyük tasarruf fırsatlarını gösteren hızlı bir prototip çıkarın. Ardından sahada kullanılabilecek en sade modeli, yani <strong>asgari uygulanabilir modeli (Minimum Viable Model, MVM)</strong> devreye alın.</li>\n  <li><strong>Hızlı Başarısız Ol (Fail Fast):</strong> İşe yaramayan bir yapay zeka denemesini gurur meselesi yapıp sürdürmeyin; önceden belirlenmiş başarı kriterleri karşılanmıyorsa erken aşamada durdurun ve bütçeyi koruyun.</li>\n  <li><strong>Son Kullanıcıyı İlk Gün Masaya Oturtun:</strong> Depo şefinin veya talep planlama uzmanının fikrini almadan BT ekibinin kapalı kapılar ardında geliştirdiği \"teknik olarak harika\" bir arayüz, sahada kimse kullanmadığı için değer üretmez.</li>\n  <li><strong>Karma Ekipler:</strong> İşi bilen operasyoncu ile modeli geliştiren veri uzmanı aynı haftalık toplantılarda yan yana çalışmalıdır.</li>\n</ol>"
    },
    {
      "title": "Veri Temeli: Çöp Girerse, Önyargı Çıkar",
      "html": "\n<p class=\"intro\">Kötü veri yalnızca yanlış sayı üretmez; sistematik körlük ve ticari adaletsizlik üretir.</p>\n<div class=\"callout\"><h4>Örnek</h4><p>Geçmişteki hatalı dağıtım verileriyle eğitilen bir algoritma, belirli bölgeleri kârsız sanıp teslimat kapsamından çıkarabilir. Sorun algoritmada değil, ona verilen geçmişin yanlı olmasındadır.</p></div>\n<ul>\n  <li><strong>Veri Karnesi Oluşturun:</strong> Verilerinizi eksiksizlik, doğruluk, tutarlılık ve güncellik açısından puanlayın. Örneğin: \"Malzeme ana verisinde tedarik süresi alanı dolu olan kayıt oranı %72\" gibi somut, aylık izlenen göstergeler.</li>\n  <li><strong>Ortak Dil (Standardizasyon):</strong> A deposunda \"Koli\", B deposunda \"Paket\", muhasebede \"Adet\" olarak geçen birimleri Ana Veri Yönetimi (Master Data Management, MDM) ile tekilleştirin; birim dönüşüm katsayılarını tek bir yerde tutun.</li>\n  <li><strong>Veri Sahipliği (Data Stewards):</strong> Veri kalitesi yalnızca BT'nin işi değildir. Satın alma müdürü tedarikçi verisinin, lojistik müdürü nakliye verisinin doğruluğundan sorumlu atanmalıdır.</li>\n</ul>\n<div class=\"callout info\"><h4>Pazartesi sabahı</h4><p>Pilot yapmayı düşündüğünüz süreçte modelin kullanacağı en kritik 5 veri alanını seçin ve her biri için doluluk ve doğruluk oranını ölçtürün. Bu tek tablo, projenin gerçek karmaşıklığını sunumlardan daha iyi anlatır.</p></div>"
    },
    {
      "title": "Yatırım Getirisini Ölçmek: Dengeli Puan Kartı",
      "html": "\n<p class=\"intro\">Yapay zeka projelerinde modelin izlenmesi ve yeniden eğitilmesi sürekli maliyet doğururken; veri altyapısı veya siber güvenlik gibi yatırımlar doğrudan \"satış artışı\" olarak görünmez. Yalnızca klasik muhasebe formülleriyle bakarsanız doğru projeleri yanlışlıkla iptal edebilirsiniz.</p>\n<p>Kaplan ve Norton'un <strong>Dengeli Puan Kartı (Balanced Scorecard)</strong> yaklaşımı aslında dört perspektif kullanır: finansal, müşteri, iç süreçler, öğrenme ve gelişme. YZ projeleri için bunu üç boyutlu sade bir versiyona indirgeyebilirsiniz:</p>\n<div class=\"cards-3\">\n  <div><b>Finansal Metrikler</b>Stok taşıma maliyetinde % düşüş, navlun giderlerinde tasarruf, bakım bütçesinde azalma, serbest kalan işletme sermayesi.</div>\n  <div><b>Operasyonel Metrikler</b>Tahmin doğruluğu (MAPE) ve sapma, tedarik süresinin (lead time) kısalması, plansız makine duruş saatleri, müşteriye zamanında ve eksiksiz teslimat (OTIF).</div>\n  <div><b>Stratejik Metrikler</b>Tedarikçi çeşitlendirme endeksi (risk dağılımı), karbon ayak izi düşüşü, aracın gerçek kullanım oranı, ekibin dijital yetkinlik seviyesi.</div>\n</div>\n<h3>Çözümlü ROI örneği (temsili rakamlar, TL)</h3>\n<p>Bir şirket, bir ürün kategorisinde YZ destekli talep tahminini devreye alıyor:</p>\n<div class=\"tbl-wrap\"><table>\n  <thead><tr><th>Kalem</th><th>Hesap</th><th>1. yıl</th><th>2. yıl</th></tr></thead>\n  <tbody>\n    <tr><th>Yazılım lisansı</th><td>Yıllık</td><td>900.000</td><td>900.000</td></tr>\n    <tr><th>Entegrasyon ve danışmanlık</th><td>Tek seferlik</td><td>600.000</td><td>—</td></tr>\n    <tr><th>İç ekip zamanı (proje dönemi)</th><td>Tek seferlik</td><td>300.000</td><td>—</td></tr>\n    <tr><th>Model izleme ve yeniden eğitim</th><td>Yıllık</td><td>200.000</td><td>200.000</td></tr>\n    <tr><th>Toplam maliyet</th><td></td><td><strong>2.000.000</strong></td><td><strong>1.100.000</strong></td></tr>\n    <tr><th>Stok taşıma maliyeti tasarrufu</th><td>Ortalama stok 40 M TL'den %10 azalıyor (4 M TL) × %25 yıllık taşıma maliyeti oranı</td><td>1.000.000</td><td>1.000.000</td></tr>\n    <tr><th>Kayıp satışın azalması</th><td>Stoksuzluk kaynaklı 3 M TL kayıp brüt kârda %30 azalma</td><td>900.000</td><td>900.000</td></tr>\n    <tr><th>Acil navlun tasarrufu</th><td>800.000 TL acil sevkiyat maliyetinde %40 azalma</td><td>320.000</td><td>320.000</td></tr>\n    <tr><th>Toplam yıllık fayda</th><td></td><td><strong>2.220.000</strong></td><td><strong>2.220.000</strong></td></tr>\n    <tr><th>ROI = (Fayda − Maliyet) / Maliyet</th><td></td><td><strong>≈ %11</strong></td><td><strong>≈ %102</strong></td></tr>\n  </tbody>\n</table></div>\n<ul>\n  <li><strong>İki yıllık toplam:</strong> 4,44 M TL fayda, 3,1 M TL maliyet; net 1,34 M TL, ROI ≈ %43.</li>\n  <li><strong>Geri ödeme süresi:</strong> Aylık fayda 185.000 TL, aylık tekrarlayan maliyet ≈ 91.700 TL; net ≈ 93.300 TL/ay. 900.000 TL'lik tek seferlik yatırım yaklaşık 10 ayda geri döner.</li>\n  <li><strong>Nakit etkisi:</strong> Stoktaki 4 M TL azalma her yıl tekrarlanan bir kâr değil, bir kerelik <em>nakit serbest bırakma</em>dır. Yıllık kazanç, bu stokun taşıma maliyetidir. İkisini karıştırmak ROI'yi olduğundan çok yüksek gösterir.</li>\n</ul>\n<p class=\"muted\" style=\"font-size:.9rem\">Türkiye notu: Yüksek enflasyon ve finansman maliyeti dönemlerinde stok taşıma maliyeti oranı yükselir; bu da stok azaltan projelerin değerini artırır. Yıllar arası karşılaştırmaları sabit fiyatlarla veya reel olarak yapın ve oranı Finans ile birlikte belirleyin.</p>"
    },
    {
      "title": "90 Günlük Pilot Planı ve Model İzleme",
      "html": "\n<p class=\"intro\">İyi bir pilot, \"bakalım ne olacak\" değil, başlamadan önce başarı kriterleri yazılmış bir deneydir. Aşağıdaki şablonu kendi projenize uyarlayabilirsiniz.</p>\n<div class=\"tbl-wrap\"><table>\n  <thead><tr><th>Dönem</th><th>Odak</th><th>Somut çıktılar</th></tr></thead>\n  <tbody>\n    <tr><th>Gün 1–15<br><span class=\"muted\" style=\"font-weight:500\">Hazırlık</span></th><td>Problem, kapsam ve başarı kriterleri</td><td>Tek sayfalık pilot tanımı; başlangıç ölçümü (ör. mevcut MAPE, OTIF); veri erişimi onayı; ürün sahibi, veri sorumlusu ve son kullanıcılardan oluşan ekip.</td></tr>\n    <tr><th>Gün 16–45<br><span class=\"muted\" style=\"font-weight:500\">Geliştirme</span></th><td>Asgari uygulanabilir model (MVM)</td><td>Veri hazırlığı; ilk model; geçmiş dönem üzerinde test; son kullanıcıyla haftalık gözden geçirme.</td></tr>\n    <tr><th>Gün 46–75<br><span class=\"muted\" style=\"font-weight:500\">Gölge çalıştırma</span></th><td>Modeli gerçek kararları değiştirmeden paralel çalıştırmak (shadow mode)</td><td>Model önerisi ile planlamacı kararının haftalık karşılaştırması; planlamacının öneriyi değiştirme oranı ve nedenleri.</td></tr>\n    <tr><th>Gün 76–90<br><span class=\"muted\" style=\"font-weight:500\">Karar</span></th><td>Ölçekle / iyileştir / durdur</td><td>Başarı kriterlerine karşı sonuç; ROI güncellemesi; ölçeklenecekse yaygınlaştırma planı ve izleme sorumluları.</td></tr>\n  </tbody>\n</table></div>\n<div class=\"callout info\"><h4>Başarı kriteri örneği</h4><p>\"Pilot kategoride 8 haftalık gölge çalıştırmada model, planlamacı tahminine göre MAPE'de en az 5 puan iyileşme sağlar ve sapma ±%5 aralığında kalırsa ölçeklendirilir.\" (rakamlar örnektir)</p></div>\n<h3>Canlıya aldıktan sonra: Model kaymasını izlemek</h3>\n<p>Modeller zamanla eskir. <strong>Model Kayması (Model Drift)</strong>, modelin eğitildiği koşullar ile bugünkü koşullar arasındaki farkın büyümesiyle performansın düşmesidir. İki tipik kaynağı vardır: verinin yapısının değişmesi (yeni ürünler, yeni kanal, farklı sipariş büyüklükleri) ve ilişkilerin değişmesi (fiyat artışından sonra müşterinin tepkisinin farklılaşması gibi).</p>\n<ul>\n  <li><strong>Haftalık izleme panosu:</strong> MAPE ve sapmayı ürün grubu bazında izleyin; önceden belirlenmiş bir eşiği aşınca sorumlu kişiye otomatik alarm gitsin.</li>\n  <li><strong>Planlamacı müdahale oranı:</strong> Önerilerin ne kadarının elle değiştirildiğini izleyin. Ani artış, ya modelin bozulduğunu ya da güvenin azaldığını gösterir.</li>\n  <li><strong>Veri hattı kontrolleri:</strong> Gelen verinin zamanında ve eksiksiz geldiğini kontrol edin; kaymaların önemli bir kısmı modelden değil, kopan bir veri bağlantısından kaynaklanır.</li>\n  <li><strong>Olay takvimi:</strong> Kampanya, fiyat değişikliği, yeni müşteri, tatil kayması gibi olayları modele ve izleme ekibine önceden bildirin.</li>\n  <li><strong>Yeniden eğitim kuralı:</strong> Ne zaman (takvime bağlı veya alarm ile), kimin onayıyla ve hangi testten sonra yeni modelin devreye alınacağını yazılı hale getirin.</li>\n</ul>\n<div class=\"callout\"><h4>Sık yapılan hatalar</h4><ul>\n  <li>Başarı kriterini pilot bittikten sonra belirlemek; bu durumda her sonuç \"başarı\" ilan edilebilir.</li>\n  <li>Batık maliyet etkisiyle (sunk cost) kriterleri karşılamayan bir pilotu yine de ölçeklemek.</li>\n  <li>Canlıya alıp izleme sorumlusu atamamak; model sessizce kötüleşir ve güven kaybolur.</li>\n</ul></div>"
    }
  ],
  "quiz": [
    {
      "s": 1,
      "q": "Süreç madenciliğini aynı anda 10 depo yerine tek bir deponun mal kabul sürecinde başlatmak hangi çevik ilkedir?",
      "options": [
        "Hızlı Başarısız Ol",
        "Karma Ekipler",
        "Erdemli Döngü",
        "Küçük Başla, Kanıtla, Ölçeklendir"
      ],
      "answer": 3,
      "explain": "Önce küçük ve kontrol edilebilir bir alanda değeri kanıtlamak, hatalardan öğrenmek ve sonra yaymak riski ve maliyeti düşürür."
    },
    {
      "s": 2,
      "q": "Farklı depolarda 'Koli', 'Paket' ve 'Adet' olarak geçen birimleri tekilleştirmek hangi uygulamanın konusudur?",
      "options": [
        "Ana Veri Yönetimi (Master Data Management)",
        "Veri Karnesi",
        "İnce Ayar (Fine-Tuning)",
        "Görev Madenciliği"
      ],
      "answer": 0,
      "explain": "Ortak dil, Ana Veri Yönetimi ile sağlanır. Veri karnesi sorunu ölçer ve görünür kılar; tekilleştirmeyi ve birim dönüşüm kurallarını ise MDM yapar."
    },
    {
      "s": 4,
      "q": "Canlıya alındıktan 8 ay sonra talep tahmin modelinin MAPE'si %14'ten %23'e çıktı; bu dönemde büyük bir müşteri satış kanalını değiştirdi. En olası açıklama ve doğru aksiyon hangisidir?",
      "options": [
        "Modelde yazılım hatası vardır; model kalıcı olarak kapatılmalıdır.",
        "Model kaymasıdır; alarmı izleyip kök nedeni doğrulamak, değişikliği yansıtan güncel veriyle modeli yeniden eğitmek ve test etmek gerekir.",
        "Halüsinasyondur; modele RAG eklenmelidir.",
        "Planlamacılar modeli yanlış kullanıyordur; yalnızca eğitim verilmelidir."
      ],
      "answer": 1,
      "explain": "Koşullar değişince modelin öğrendiği örüntüler geçerliliğini yitirir; bu model kaymasıdır. Çözüm modeli atmak değil, izleme, kök neden analizi ve kontrollü yeniden eğitimdir. Halüsinasyon üretken modellere özgü bir kavramdır."
    },
    {
      "s": 3,
      "q": "Temsili ROI örneğinde ortalama stok 40 milyon TL'den 36 milyon TL'ye düşüyor. Bu 4 milyon TL'lik azalmanın doğru yorumu hangisidir?",
      "options": [
        "Her yıl tekrarlanan 4 milyon TL'lik kârdır.",
        "Projenin maliyetidir.",
        "Bir kerelik nakit serbest bırakmadır; yıllık kazanç bu stokun taşıma maliyetidir (örnekte %25 ile yılda 1 milyon TL).",
        "Muhasebede doğrudan gelir olarak kaydedilir."
      ],
      "answer": 2,
      "explain": "Stok azalması işletme sermayesini bir kez serbest bırakır. Her yıl tekrar eden fayda, artık taşınmayan stokun finansman, depolama ve fire maliyetidir. İkisini karıştırmak ROI'yi şişirir."
    },
    {
      "s": 4,
      "q": "90 günlük pilotun sonunda model, planlamacı tahminine göre MAPE'de yalnızca 1 puan iyileşme sağladı ve planlamacılar önerilerin %70'ini elle değiştiriyor. Başta belirlenen kriter 'en az 5 puan iyileşme' idi. En doğru karar hangisidir?",
      "options": [
        "Kriter karşılanmadı; ölçeklemeyin. Kök nedeni (veri, model, güven) inceleyip ya sınırlı bir iyileştirme döngüsü planlayın ya da durdurun.",
        "Bu kadar emek harcandığı için tüm kategorilere yayın.",
        "Kriteri sonradan 1 puana düşürüp başarı ilan edin.",
        "Planlamacıların önerileri değiştirmesini yasaklayın."
      ],
      "answer": 0,
      "explain": "Önceden yazılmış kriter, batık maliyet etkisine karşı en iyi korumadır. Yüksek müdahale oranı da güven veya kalite sorununa işaret eder; yasaklamak değil, nedenini anlamak gerekir."
    }
  ],
  "terms": [
    {
      "term": "Ana Veri Yönetimi",
      "en": "Master Data Management",
      "def": "Malzeme, tedarikçi, müşteri gibi temel verilerin tüm sistemlerde tek, tutarlı tanımla tutulmasını sağlayan disiplin (örneğin Koli / Paket / Adet birimlerinin tekilleştirilmesi)."
    },
    {
      "term": "Dengeli Puan Kartı",
      "en": "Balanced Scorecard",
      "def": "Başarıyı yalnızca finansal sonuçlarla değil, müşteri, süreç ve öğrenme gibi farklı perspektiflerle birlikte ölçen yönetim çerçevesi; bu derste finansal, operasyonel ve stratejik olarak sadeleştirilmiştir."
    },
    {
      "term": "Erdemli Döngü",
      "en": "Virtuous Cycle",
      "def": "Yapay zekanın kullanıldıkça yeni veri üretmesi ve bu yeni veriyle beslendikçe daha isabetli hale gelmesi; veri yanlıysa döngü kısır döngüye dönüşebilir."
    },
    {
      "term": "Model Kayması",
      "en": "Model Drift",
      "def": "Verinin veya veri ile sonuç arasındaki ilişkilerin zamanla değişmesi nedeniyle canlıdaki bir modelin performansının düşmesi; düzenli izleme ve yeniden eğitim gerektirir."
    },
    {
      "term": "MVP / MVM",
      "en": "Minimum Viable Product / Model",
      "def": "Tüm özelliklerin bitmesini beklemeden, temel iş problemini çözecek en sade haliyle sahaya sürülen ve kullanıcı geri bildirimiyle geliştirilen ilk çalışan ürün veya model."
    },
    {
      "term": "OTIF",
      "en": "On-Time In-Full",
      "def": "Siparişlerin söz verilen tarihte (zamanında) ve talep edilen miktarda (eksiksiz) teslim edilme oranı."
    },
    {
      "term": "PoC",
      "en": "Proof of Concept",
      "def": "Bir fikrin değerini sınırlı ve temiz bir veri kümesiyle hızla kanıtlamak için yapılan prototip çalışması."
    },
    {
      "term": "Tedarik Süresi",
      "en": "Lead Time",
      "def": "Bir siparişin verilmesinden malzemenin teslim alınmasına kadar geçen süre."
    },
    {
      "term": "Veri Sorumlusu",
      "en": "Data Steward",
      "def": "Kendi iş birimindeki (ör. satın alma veya lojistik) verilerin doğruluğundan, standartlara uygunluğundan ve güncelliğinden sorumlu iş birimi uzmanı."
    }
  ]
};
