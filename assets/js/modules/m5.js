/* Modül 5: Adım Adım Stratejik Yol Haritası Kurgulamak
   Şema: README "İçerik şeması" bölümüne bakın. */
window.COURSE.modules[4] = {
  "id": 5,
  "title": "Adım Adım Stratejik Yol Haritası Kurgulamak",
  "short": "Stratejik Yol Haritası",
  "desc": "İş ihtiyacından SMART hedefe, puanlama çalıştayından değer-karmaşıklık matrisine ve çözümlü bir örneğe.",
  "sections": [
    {
      "title": "Adım 1–2: İş İhtiyacı ve SMART Hedefler",
      "html": "\n<div class=\"callout info\"><h4>Bu modülde öğrenecekleriniz</h4><ul>\n  <li>Bir iş ihtiyacını \"hareketsizlik maliyeti\" ile birlikte, ölçülebilir biçimde yazmak.</li>\n  <li>Belirsiz bir hedefi SMART hedefe dönüştürmek.</li>\n  <li>Aday projeleri değer ve karmaşıklık boyutlarında çapraz fonksiyonlu bir ekiple puanlamak.</li>\n  <li>Puanları değer-karmaşıklık matrisine yerleştirip sıralama ve fazlama kararı vermek.</li>\n</ul></div>\n<p class=\"intro\">Başarılı dönüşümler teknoloji seçimiyle değil, iş probleminin kristal netliğinde tanımlanmasıyla başlar. Yol haritası 5 ardışık adımda inşa edilir.</p>\n<h3>Adım 1: İş İhtiyacını ve \"Hareketsizlik Maliyetini\" Yazmak</h3>\n<p>Yuvarlak ifadeler yasaktır. Hareketsizlik maliyeti (Cost of Inaction), hiçbir şey yapmazsanız her ay veya her yıl kaybetmeye devam edeceğiniz tutardır; yatırım kararının asıl karşılaştırma noktası budur.</p>\n<div class=\"compare\">\n  <div class=\"no\"><b>Yanlış</b>\"Depo süreçlerimizi dijitalleştirmek istiyoruz.\"</div>\n  <div class=\"yes\"><b>Doğru</b>\"Stok sayım hataları nedeniyle acil siparişlerin %18'i iptal ediliyor; bu durum yıllık X TL ciro kaybına ve büyük perakende müşterilerimizin tedarikçi puanımızı düşürmesine yol açıyor.\" (oran örnektir)</div>\n</div>\n<h3>Adım 2: SMART Hedeflere Dönüştürmek</h3>\n<p>SMART, İngilizcedeki beş kriterin baş harflerinden oluşur. Türkçe karşılıklarının baş harfleri <strong>B-Ö-U-S-Z</strong> olduğu için Türkçede bir kelime oluşturmaz; kriterleri tek tek kontrol etmek yeterlidir:</p>\n<div class=\"tbl-wrap\"><table>\n  <thead><tr><th>Harf</th><th>İngilizce</th><th>Türkçe</th><th>Kontrol sorusu</th></tr></thead>\n  <tbody>\n    <tr><th>S</th><td>Specific</td><td><strong>B</strong>elirli</td><td>Hangi süreç, hangi ürün grubu, hangi depo?</td></tr>\n    <tr><th>M</th><td>Measurable</td><td><strong>Ö</strong>lçülebilir</td><td>Hangi metrik? Başlangıç değeri ve hedef değeri ne?</td></tr>\n    <tr><th>A</th><td>Achievable / Attainable</td><td><strong>U</strong>laşılabilir</td><td>Elimizdeki bütçe, veri ve ekiple gerçekçi mi?</td></tr>\n    <tr><th>R</th><td>Relevant / Result-oriented</td><td><strong>S</strong>onuç odaklı</td><td>Şirketin bir iş sonucuna (ciro, maliyet, servis seviyesi) bağlı mı?</td></tr>\n    <tr><th>T</th><td>Time-bound</td><td><strong>Z</strong>aman sınırlı</td><td>Hangi tarihe kadar?</td></tr>\n  </tbody>\n</table></div>\n<p class=\"muted\" style=\"font-size:.9rem\">Not: R harfi çoğu kaynakta \"Relevant\" (ilgili, anlamlı) olarak geçer; bu derste kullanılan \"Result-oriented\" (sonuç odaklı) yaygın bir varyanttır. İkisi de hedefin bir iş sonucuna hizmet etmesini ister.</p>\n<div class=\"callout info\"><h4>Örnek</h4><p>\"Mevcut personel sayısını artırmadan, 2027'nin 2. çeyreğine kadar ana depoda stok doğruluğunu %85'ten %98'e çıkarmak ve stok kaynaklı sipariş iptallerini %5'in altına indirmek.\" (rakamlar örnektir)</p></div>"
    },
    {
      "title": "Adım 3: Mümkün Olanın Sanatı",
      "html": "\n<p class=\"intro\">Bu adımda önce kısıtlamaları bir kenara bırakıp hedefe hizmet edebilecek tüm yapay zeka ve analitik yeteneklerini masaya yatırın; eleme 4. adımda yapılacak.</p>\n<p>Bir problemi parçalara bölün ve her parçayı uygun teknolojiyle eşleştirin:</p>\n<div class=\"cards-3\">\n  <div><b>Kök nedeni bulmak</b>Süreç Madenciliği</div>\n  <div><b>Harcamaları sınıflandırıp izlemek</b>YZ Destekli Harcama Analitiği</div>\n  <div><b>Gelecekteki ağ değişikliklerini test etmek</b>Dijital İkiz</div>\n</div>\n<p>Aynı teknolojinin birden fazla departmanın sorununu çözdüğü <strong>ortak sinerji noktalarını</strong> yakalayın. Örneğin satın almada kurulan süreç madenciliği altyapısı ve veri bağlantıları, depo ve finans süreçlerinde de kullanılabilir; ikinci kullanımın maliyeti ilkinden çok daha düşüktür.</p>\n<div class=\"callout info\"><h4>Pratik ipucu</h4><p>Her fikir için tek satırlık bir \"fikir kartı\" yazın: çözdüğü problem, kullanacağı veri, çıktıyı kullanacak kişi ve tahmini etki. Puanlama çalıştayına bu kartlarla gelin.</p></div>"
    },
    {
      "title": "Adım 4: Çapraz Fonksiyonlu Puanlama Çalıştayı",
      "html": "\n<p class=\"intro\">Bu puanlamayı tek başınıza yapmayın; Finans, BT ve Operasyon liderleriyle ortak bir çalıştay düzenleyin. Kusursuz matematiksel kesinlik aramayın; amacınız projeleri birbirine kıyasla konumlandırmaktır.</p>\n<p class=\"muted\">(1 = En Düşük, 5 = En Yüksek. 2 ve 4 puanlar ara durumlar için kullanılır.)</p>\n<div class=\"tbl-wrap\"><table>\n  <thead><tr><th>Boyut</th><th>1 puan</th><th>3 puan</th><th>5 puan</th></tr></thead>\n  <tbody>\n    <tr><td colspan=\"4\" style=\"background:var(--ok-soft);font-weight:800;font-family:var(--font-head)\">DEĞER BOYUTLARI (yüksek puan = daha değerli)</td></tr>\n    <tr><th>Finansal Etki</th><td>İlgili maliyet veya gelir kaleminde &lt;%5 iyileşme</td><td>%5–%10 arası</td><td>&gt;%10</td></tr>\n    <tr><th>Operasyonel Etki</th><td>Küçük iyileştirmeler</td><td>Mevcut süreçte ciddi hızlanma</td><td>Kritik bir iş akışını baştan sona dönüştürme</td></tr>\n    <tr><th>Stratejik Uyum</th><td>Yalnızca yerel/küçük fayda</td><td>Departman hedeflerine katkı</td><td>Yönetim kurulu hedeflerine doğrudan katkı</td></tr>\n    <tr><td colspan=\"4\" style=\"background:var(--bad-soft);font-weight:800;font-family:var(--font-head)\">KARMAŞIKLIK BOYUTLARI (yüksek puan = daha zor)</td></tr>\n    <tr><th>Teknik Zorluk</th><td>Basit analitik/otomasyon</td><td>Kendini kanıtlamış hazır (ör. bulut) çözümler</td><td>Özel uzmanlık gerektiren ileri düzey YZ modelleri</td></tr>\n    <tr><th>Veri Hazırlığı</th><td>Veri hazır ve temiz</td><td>Veri var ama birleştirme ve temizlik lazım</td><td>Veri hiç yok veya kâğıt üzerinde dağınık</td></tr>\n    <tr><th>Uygulama Çabası</th><td>Mevcut iş akışına hemen uyar (&lt;3 ay)</td><td>Orta düzey süreç değişimi (3–6 ay)</td><td>Köklü organizasyonel değişim (&gt;9 ay)</td></tr>\n  </tbody>\n</table></div>\n<h3>Çalıştayı yönetmek için ipuçları</h3>\n<ul>\n  <li>Her katılımcı önce sessizce kendi puanını versin, sonra puanlar açılsın. Böylece en kıdemli kişinin görüşü herkesi etkilemez.</li>\n  <li>Puanlar arasında 2'den fazla fark varsa tartışın: Genellikle farklı varsayımlar vardır (ör. BT veriyi hazır sanıyor, operasyon dağınık olduğunu biliyor).</li>\n  <li>Finansal etki puanını, Finans'ın onayladığı bir kaba hesaba bağlayın.</li>\n</ul>"
    },
    {
      "title": "Adım 5: Değer-Karmaşıklık Matrisi ve Çözümlü Örnek",
      "html": "\n<p class=\"intro\">Her proje için değer boyutlarının ve karmaşıklık boyutlarının ayrı ayrı ortalamasını alın ve projeyi 4 kutulu matrise yerleştirin. Bu derste kullanılan puanlama aracı şu eşiği uygular: <strong>değer ortalaması 3 veya üzeriyse \"yüksek değer\"</strong>, <strong>karmaşıklık ortalaması 3'ün altındaysa \"düşük karmaşıklık\"</strong>.</p>\n<div class=\"matrix\">\n  <div class=\"axis-y\">Değer →</div>\n  <div class=\"q q-hk\"><b>Hızlı Kazanımlar</b><span>Önce başla</span></div>\n  <div class=\"q q-sp\"><b>Stratejik Öncelikler</b><span>Fazlara böl &amp; planla</span></div>\n  <div class=\"q q-ik\"><b>İvme Kazandırıcılar</b><span>Özgüven için kolay işler</span></div>\n  <div class=\"q q-si\"><b>Soru İşaretleri</b><span>Önceliğini düşür / iptal et</span></div>\n  <div class=\"axis-x\">Karmaşıklık →</div>\n</div>\n<h3>Çözümlü örnek: Dört aday proje (temsili)</h3>\n<p>Bir dağıtım şirketinin çalıştayında dört aday proje puanlanmış olsun:</p>\n<div class=\"tbl-wrap\"><table>\n  <thead><tr><th>Aday proje</th><th>Finansal</th><th>Operasyonel</th><th>Stratejik</th><th>Değer ort.</th><th>Teknik</th><th>Veri</th><th>Uygulama</th><th>Karmaşıklık ort.</th><th>Sonuç</th></tr></thead>\n  <tbody>\n    <tr><th>P1: YZ ile döngüsel sayım önceliklendirme (hangi raf bugün sayılmalı?)</th><td>4</td><td>4</td><td>3</td><td><strong>3,67</strong></td><td>2</td><td>2</td><td>2</td><td><strong>2,00</strong></td><td>Hızlı Kazanım</td></tr>\n    <tr><th>P2: Uçtan uca tedarik ağı dijital ikizi</th><td>5</td><td>4</td><td>5</td><td><strong>4,67</strong></td><td>5</td><td>4</td><td>4</td><td><strong>4,33</strong></td><td>Stratejik Öncelik</td></tr>\n    <tr><th>P3: Satın alma e-postalarını özetleyen GenAI asistanı</th><td>2</td><td>3</td><td>2</td><td><strong>2,33</strong></td><td>2</td><td>1</td><td>2</td><td><strong>1,67</strong></td><td>İvme Kazandırıcı</td></tr>\n    <tr><th>P4: Drone ile depo envanter sayımı (tek depo, düşük raf)</th><td>2</td><td>3</td><td>2</td><td><strong>2,33</strong></td><td>4</td><td>3</td><td>4</td><td><strong>3,67</strong></td><td>Soru İşareti</td></tr>\n  </tbody>\n</table></div>\n<h3>Bu tablodan çıkan yol haritası</h3>\n<ol>\n  <li><strong>0–6 ay:</strong> P1 ile başlayın. Stok doğruluğu hedefine doğrudan hizmet eder ve sonuçları hızla ölçülebilir. Paralelde P3'ü düşük bütçeli bir ivme projesi olarak devreye alın; ekip GenAI ile güvenli çalışmayı öğrenir.</li>\n  <li><strong>6–18 ay:</strong> P2'yi fazlara bölün: önce kontrol kulesi ile görünürlük (betimleyici), sonra kritik ürün grupları için senaryo analizi. P1'de temizlenen stok verisi P2'nin veri karmaşıklığını düşürür; bu bir sinerji noktasıdır.</li>\n  <li><strong>Bekleme listesi:</strong> P4'ü şimdilik rafa kaldırın. Depo yüksek raflı bir yapıya geçerse veya sayım maliyeti büyürse yeniden puanlayın.</li>\n</ol>\n<div class=\"callout\"><h4>Sık yapılan hatalar</h4><ul>\n  <li><strong>Eşik sınırındaki projeleri kesin sanmak.</strong> Değer ortalaması 3,0 ile 2,9 arasındaki fark puanlama belirsizliğinden küçüktür; sınırdaki projeleri tartışarak karara bağlayın.</li>\n  <li><strong>Yalnızca Hızlı Kazanımlarla yetinmek.</strong> Rekabet avantajı genellikle Stratejik Önceliklerden gelir; onları fazlara bölerek mutlaka yol haritasına alın.</li>\n  <li><strong>Puanlamayı bir kez yapıp bırakmak.</strong> Veri hazırlığı iyileştikçe ve iş öncelikleri değiştikçe matrisi her çeyrek güncelleyin.</li>\n</ul></div>"
    },
    {
      "title": "Uygulama: Kendi Projenizi Puanlayın",
      "html": "\n<p class=\"intro\">Şimdi sıra sizde. Masanızdaki gerçek bir aday projeyi düşünün ve 4. adımdaki ölçeğe göre puanlayın.</p>\n<ol>\n  <li>Projenin iş ihtiyacını ve hareketsizlik maliyetini tek cümleyle yazın.</li>\n  <li>Altı boyutun her birine 1–5 arası puan verin; emin olmadığınız boyutu not edin.</li>\n  <li>Sonucu not edin ve çalıştayda Finans, BT ve Operasyon'un puanlarıyla karşılaştırın.</li>\n</ol>\n<h3>Kendi projenizi puanlayın</h3>\n<p>Aşağıdaki kaydırıcılarla bir aday projeyi puanlayın; matris üzerindeki konumu anında güncellenir. Çözümlü örnekteki P1'in puanlarını (4-4-3 / 2-2-2) girerek aracı deneyebilirsiniz.</p>\n<div data-widget=\"scorer\"></div>"
    }
  ],
  "quiz": [
    {
      "s": 1,
      "q": "Hangisi doğru yazılmış bir iş ihtiyacı ifadesidir?",
      "options": [
        "Depo süreçlerimizi dijitalleştirmek istiyoruz.",
        "Yapay zekayı her alanda kullanmalıyız.",
        "Stok sayım hataları nedeniyle acil siparişlerin %18'i iptal ediliyor; bu yıllık X TL ciro kaybına yol açıyor.",
        "Rakiplerimiz gibi modern olmalıyız."
      ],
      "answer": 2,
      "explain": "Doğru ifade sorunu, ölçülebilir etkisini ve hareketsizlik maliyetini açıkça yazar. Diğerleri bir çözüm veya niyet beyanıdır; neyin ne kadar iyileşeceğini söylemez."
    },
    {
      "s": 4,
      "q": "Yüksek değerli ve düşük karmaşıklıklı bir proje matriste nereye yerleşir?",
      "options": [
        "Hızlı Kazanımlar",
        "Stratejik Öncelikler",
        "İvme Kazandırıcılar",
        "Soru İşaretleri"
      ],
      "answer": 0,
      "explain": "Yüksek değer + düşük karmaşıklık = Hızlı Kazanımlar. Yol haritasına bunlarla başlanır; hem değer üretir hem de büyük projeler için güven ve bütçe kazandırır."
    },
    {
      "s": 3,
      "q": "Verinin hiç olmadığı veya kâğıt üzerinde dağınık olduğu bir proje 'Veri Hazırlığı' boyutunda kaç puan alır?",
      "options": [
        "1 puan",
        "3 puan",
        "0 puan",
        "5 puan"
      ],
      "answer": 3,
      "explain": "Karmaşıklık boyutlarında yüksek puan daha zor demektir. Verinin hiç olmaması en zor durumdur, bu yüzden 5 puan alır. Değer boyutlarındaki 'yüksek = iyi' mantığıyla karıştırmayın."
    },
    {
      "s": 5,
      "q": "Bir proje değer boyutlarında 4, 3, 3; karmaşıklık boyutlarında 4, 3, 2 puan aldı. Puanlama aracının kuralına göre (değer ortalaması ≥ 3 yüksek, karmaşıklık ortalaması < 3 düşük) proje nereye düşer?",
      "options": [
        "Hızlı Kazanımlar",
        "Stratejik Öncelikler",
        "İvme Kazandırıcılar",
        "Soru İşaretleri"
      ],
      "answer": 1,
      "explain": "Değer ortalaması 3,33 (yüksek), karmaşıklık ortalaması tam 3,00'tür; 3'ün altında olmadığı için düşük sayılmaz. Sonuç Stratejik Öncelik olur. Sınırdaki projelerde puanları ekip içinde yeniden tartışmak gerekir."
    },
    {
      "s": 1,
      "q": "“Tedarikçi performansını önemli ölçüde iyileştirmek” hedefini SMART hale getirmek için en çok eksik olan nedir?",
      "options": [
        "Hedefe kullanılacak YZ aracının adını eklemek",
        "Hedefe daha fazla departmanı dahil etmek",
        "Ölçülebilir bir metrik, başlangıç ve hedef değeri ile bir tarih eklemek (ör. tedarikçi OTIF'ini 2027 Q2'ye kadar %82'den %92'ye çıkarmak)",
        "Hedefi daha iddialı kelimelerle yeniden yazmak"
      ],
      "answer": 2,
      "explain": "Mevcut ifade belirli, ölçülebilir ve zaman sınırlı değildir. Metrik, başlangıç değeri, hedef değer ve tarih eklendiğinde ilerleme izlenebilir hale gelir. Araç adı bir çözümdür, hedef değildir."
    }
  ],
  "terms": [
    {
      "term": "Değer-Karmaşıklık Matrisi",
      "en": "Value-Complexity Matrix",
      "def": "Aday projeleri değer ve karmaşıklık puanlarına göre Hızlı Kazanımlar, Stratejik Öncelikler, İvme Kazandırıcılar ve Soru İşaretleri olarak dört kutuya yerleştiren önceliklendirme aracı."
    },
    {
      "term": "Hareketsizlik Maliyeti",
      "en": "Cost of Inaction",
      "def": "Bir sorunu çözmek için hiçbir şey yapılmazsa her dönem kaybedilmeye devam edecek tutar; yatırım kararlarında asıl karşılaştırma noktasıdır."
    },
    {
      "term": "SMART Hedef",
      "en": "SMART Goal",
      "def": "Belirli, Ölçülebilir, Ulaşılabilir, Sonuç odaklı (çoğu kaynakta 'ilgili / relevant') ve Zaman sınırlı hedef tanımlama çerçevesi."
    }
  ]
};
