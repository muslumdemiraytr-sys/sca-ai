/* Modül 3: Dijital İkizler ile Risk Almadan Simülasyon Yapmak
   Şema: README "İçerik şeması" bölümüne bakın. */
window.COURSE.modules[2] = {
  "id": 3,
  "title": "Dijital İkizler ile Risk Almadan Simülasyon Yapmak",
  "short": "Dijital İkizler",
  "desc": "Canlı veriyle beslenen sanal kopyalar, sektör vakaları, olgunluk seviyeleri ve sayılarla bir senaryo analizi.",
  "sections": [
    {
      "title": "Dijital İkizi Sıradan Bir 3D Modelden Ayıran Nedir?",
      "html": "\n<div class=\"callout info\"><h4>Bu modülde öğrenecekleriniz</h4><ul>\n  <li>Dijital ikizi 3D modelden ve tek seferlik simülasyondan ayırmak.</li>\n  <li>Dijital ikiz olgunluk seviyelerini (betimleyici, öngörücü, kuralcı, otonom) tanımak.</li>\n  <li>Sayılarla bir \"ya şöyle olursa?\" (what-if) senaryosunu adım adım okumak.</li>\n  <li>Dijital ikiz yatırımı için üç karar kriterini uygulamak.</li>\n</ul></div>\n<p class=\"intro\">Bir fabrika yerleşimini değiştirmeden, yeni bir depo kiralamadan veya tedarikçi ağını yeniden kurgulamadan önce olası sonuçlarını sanal ortamda deneyebilseydiniz ne olurdu? <strong>Dijital İkiz (Digital Twin)</strong> tam olarak budur. Sonuçların güvenilirliği, modelin ve verinin kalitesi kadardır; dijital ikiz geleceği kesin olarak göstermez, kararları daha az riskle test etmenizi sağlar.</p>\n<p>Bilgisayarda çizilmiş 3 boyutlu bir fabrika maketi dijital ikiz değildir. Bir yapının dijital ikiz sayılabilmesi için <strong>fiziksel dünyadan düzenli ve mümkünse canlı veri akışıyla</strong> sürekli güncellenmesi gerekir. Bir makinenin ikizi saniyelik sensör verisiyle, bir tedarik ağının ikizi ise günlük veya saatlik ERP ve lojistik verisiyle beslenebilir; önemli olan, ikizin bugünkü gerçek durumu yansıtmasıdır.</p>\n<div class=\"compare\">\n  <div class=\"no\"><b>3D Model</b>Statik bir çizim. Bugün ne olduğunu bilmez; yalnızca nasıl göründüğünü gösterir.</div>\n  <div class=\"yes\"><b>Dijital İkiz</b>IoT sensörleri, hava durumu, stok seviyeleri, siparişler ve makine verileriyle sürekli güncellenen yaşayan bir kopya.</div>\n</div>\n<p>Tıpkı cebimizdeki harita uygulamalarının araçlardan aldığı canlı trafik verisiyle şehrin yaşayan bir modelini oluşturup bize alternatif rota önermesi gibi; tedarik zinciri dijital ikizleri de canlı verilerle sürekli güncellenir ve \"şu yoldan gidersem ne olur?\" sorusuna cevap verir.</p>\n<div class=\"callout info\"><h4>Kontrol kulesiyle farkı</h4><p><strong>Kontrol Kulesi (Control Tower)</strong> uçtan uca görünürlük sağlar ve \"şu an ne oluyor?\" sorusunu cevaplar. Dijital ikiz bunun üzerine bir simülasyon modeli ekler ve \"şunu yaparsam ne olur?\" sorusunu cevaplar. Pek çok şirket önce kontrol kulesiyle görünürlüğü kurar, sonra ikize geçer.</p></div>"
    },
    {
      "title": "Sektörlerden Vaka Örnekleri",
      "html": "\n<p class=\"intro\">Aşağıdaki üç örnek, kamuya açık sektör anlatımlarından derlenmiş ve anonimleştirilmiş temsili vakalardır. Amaç belirli bir şirketi anlatmak değil, dijital ikizin farklı değer kaynaklarını göstermektir: fire kontrolü, senaryo analizi ve uzaktan çalışma.</p>\n<h3>1. Gıda Üretimi — Kapasite ve Fire Kontrolü</h3>\n<p>Çok sayıda üretim tesisi olan bir gıda üreticisi, üretim hatlarının dijital ikizini kurarak makinelerin arıza riskini önceden tespit eder (plansız duruşları azaltır) ve paketli ürünlerde sık yaşanan \"beyan edilen gramajdan fazla dolum\" (overfilling) sorununu hat bazında izleyip ayarlar. Dolum fazlası paket başına birkaç gram görünse de, yılda milyonlarca paket üreten bir tesiste ciddi hammadde maliyetine dönüşür.</p>\n<h3>2. Ağır Sanayi ve Enerji — Excel'den Filo Yönetimine</h3>\n<p>Müşterilerinde kurulu yüzlerce büyük türbinin bakımını Excel tablolarıyla yönetmeye çalışan bir teknoloji şirketi, müşteri verisini, yedek parça tedarikini ve türbin sensörlerini tek bir modelde birleştirir. Böylece <em>\"Ya şu parçanın tedariki 2 hafta gecikirse tüm filoda ne olur?\"</em> (What-if) senaryolarını dakikalar içinde çalıştırabilir; günler süren manuel analizlerin yerini alır.</p>\n<h3>3. Tüketim Malları — 3 Boyutlu Sanal Fabrika</h3>\n<p>Bir temizlik ürünleri üreticisi, fabrikasının içini 3 boyutlu olarak tarayıp sensör verileriyle birleştirir. Farklı ülkelerdeki mühendisler seyahat etmeden sanal fabrikada denetim yapar, yeni bir üretim bandının binaya sığıp sığmayacağını sanal ortamda test eder ve yeni personeli bu ortamda eğitir. 3D tarama burada tek başına değil, canlı veriyle birleştiği için ikiz değeri üretir.</p>\n<div class=\"callout\"><h4>Sunumda kullanmadan önce</h4><p>Bir sağlayıcının veya basının paylaştığı \"milyonlarca dolar tasarruf\" gibi rakamları kendi yönetim kurulunuza taşımadan önce kaynağını, ölçüm yöntemini ve sizin ölçeğinize uyup uymadığını doğrulayın.</p></div>"
    },
    {
      "title": "Yatırım Kararı İçin 3 Altın Kriter",
      "html": "\n<p class=\"intro\">Dijital ikiz ucuz veya \"indir-kur\" tarzı bir yazılım değildir. Şu 3 soruya \"Evet\" diyorsanız yatırımı ciddi olarak değerlendirmelisiniz:</p>\n<div class=\"cards-3\">\n  <div><b>1. Net Kârlılık Etkisi</b>Çözülecek sorun şirketin gelir veya gider tablosunda büyük bir kalem mi? (ör. stok taşıma maliyeti, navlun, plansız duruş, kayıp satış)</div>\n  <div><b>2. Dinamik ve Tekrarlayan Karmaşıklık</b>Sorun tek seferlik bir hesaplama mı, yoksa sürekli değişen ve birbirini tetikleyen çok katmanlı bir problem mi?</div>\n  <div><b>3. Veri Olgunluğu</b>Fiziksel ortamı sanalda yeterli doğrulukla temsil edecek kritik parametreleri (stok, sipariş, tedarik süresi, kapasite, konum vb.) düzenli ve güvenilir şekilde toplayabiliyor musunuz?</div>\n</div>\n<div class=\"callout info\"><h4>Not</h4><p>Tek seferlik işler (örneğin yeni bir deponun raf yerleşimini bir kez belirlemek) için tek seferlik bir simülasyon veya ağ tasarım çalışması yeterlidir. Dijital ikiz, sürekli değişen ve tekrarlayan karmaşıklıkta değer üretir; çünkü bakım maliyeti ancak sürekli kullanımla geri döner.</p></div>"
    },
    {
      "title": "Olgunluk Seviyeleri ve Sayılarla Bir Senaryo",
      "html": "\n<p class=\"intro\">Dijital ikizler tek bir hamlede kurulmaz; genellikle dört olgunluk seviyesinden geçerek gelişir. Hangi seviyede olduğunuzu bilmek, hem beklentiyi hem bütçeyi doğru ayarlamanızı sağlar.</p>\n<div class=\"tbl-wrap\"><table>\n  <thead><tr><th>Seviye</th><th>Cevapladığı soru</th><th>Tedarik zinciri örneği</th></tr></thead>\n  <tbody>\n    <tr><th>1. Betimleyici (Descriptive)</th><td>Şu an ne oluyor?</td><td>Tüm depolardaki stok, yoldaki sevkiyatlar ve gecikmeler tek ekranda.</td></tr>\n    <tr><th>2. Öngörücü (Predictive)</th><td>Ne olacak?</td><td>\"Bu gidişle 5. haftada X ürününde stoksuzluk yaşanacak.\"</td></tr>\n    <tr><th>3. Kuralcı (Prescriptive)</th><td>Ne yapmalıyım?</td><td>\"Alternatif tedarikçiden 3.000 adet sipariş verirsen stoksuzluk önlenir; maliyeti şu kadar.\"</td></tr>\n    <tr><th>4. Otonom (Autonomous)</th><td>Kendisi yapsın mı?</td><td>Belirlenen limitler içinde siparişi veya transferi kendisi başlatır; limit dışında insana sorar.</td></tr>\n  </tbody>\n</table></div>\n<h3>Örnek what-if senaryosu (temsili rakamlar)</h3>\n<p>Bir dağıtım merkezinde tek bir ürün için durum şöyle: haftalık talep 2.000 adet, eldeki stok 9.000 adet, güvenlik stoğu hedefi 2.000 adet. Tedarikçiden 8.000 adetlik bir sevkiyat 3. hafta sonunda gelecek. Limanda yaşanan bir aksaklık nedeniyle sevkiyatın 2 hafta gecikeceği, yani 5. hafta sonunda geleceği haberi geliyor.</p>\n<div class=\"tbl-wrap\"><table>\n  <thead><tr><th>Hafta sonu</th><th>Plan (gecikme yok)</th><th>Önlem alınmazsa</th><th>Seçenek A: Hava kargo, 2.000 adet, 4. hafta</th><th>Seçenek B: Yerel tedarikçi, 3.000 adet, 2. hafta</th></tr></thead>\n  <tbody>\n    <tr><td>1</td><td>7.000</td><td>7.000</td><td>7.000</td><td>7.000</td></tr>\n    <tr><td>2</td><td>5.000</td><td>5.000</td><td>5.000</td><td>8.000</td></tr>\n    <tr><td>3</td><td>11.000</td><td>3.000</td><td>3.000</td><td>6.000</td></tr>\n    <tr><td>4</td><td>9.000</td><td>1.000 (güvenlik stoğunun altında)</td><td>3.000</td><td>4.000</td></tr>\n    <tr><td>5</td><td>7.000</td><td>1.000 adet karşılanamayan talep</td><td>1.000 (güvenlik stoğunun altında)</td><td>2.000</td></tr>\n    <tr><td>6</td><td>5.000</td><td>8.000 (sevkiyat geldi)</td><td>7.000</td><td>8.000</td></tr>\n  </tbody>\n</table></div>\n<p>Şimdi seçenekleri kârlılık açısından karşılaştıralım (birim rakamlar örnektir):</p>\n<ul>\n  <li><strong>Önlem alınmazsa:</strong> 1.000 adet kayıp satış × 150 TL brüt kâr = <strong>150.000 TL</strong> kayıp; buna müşteri cezası ve OTIF düşüşü eklenir.</li>\n  <li><strong>Seçenek A (hava kargo):</strong> 2.000 adet × 12 TL ek navlun = <strong>24.000 TL</strong>. Stoksuzluk önlenir ama 5. haftada güvenlik stoğunun altına inilir.</li>\n  <li><strong>Seçenek B (yerel tedarikçi):</strong> 3.000 adet × 6 TL fiyat farkı = <strong>18.000 TL</strong>. Güvenlik stoğu korunur; ancak yeni tedarikçinin kalite ve teslim riski değerlendirilmelidir.</li>\n</ul>\n<p>Dijital ikizin değeri bu hesabı tek ürün için değil, aynı anda binlerce ürün, onlarca depo ve tedarikçi için dakikalar içinde yapabilmesindedir. Ayrıca talepteki belirsizliği (örneğin ±%15) hesaba katarak her seçeneğin stoksuzluk olasılığını da gösterebilir.</p>\n<div class=\"callout\"><h4>Sık yapılan hatalar</h4><ul>\n  <li>Doğrudan 4. seviyeyi (otonom) hedeflemek; betimleyici seviyedeki veri sorunları çözülmeden üst seviyeler güvenilir olmaz.</li>\n  <li>İkizi kurup karar süreçlerine bağlamamak: Haftalık S&amp;OP (Satış ve Operasyon Planlama) toplantısında senaryolar konuşulmuyorsa ikiz pahalı bir gösterge panelinden ibarettir.</li>\n  <li>Modelin varsayımlarını (tedarik süreleri, kapasiteler) güncellememek; zamanla ikiz gerçeklikten kopar.</li>\n</ul></div>"
    }
  ],
  "quiz": [
    {
      "s": 1,
      "q": "Bir 3D fabrika modelinin dijital ikiz sayılabilmesi için olmazsa olmaz koşul nedir?",
      "options": [
        "Yüksek çözünürlüklü 3D grafikler",
        "Fiziksel sistemden düzenli (ideal olarak canlı) veri alıp bu veriyle sürekli güncellenmesi",
        "Bulutta barındırılması",
        "Sanal gerçeklik gözlüğüyle gezilebilmesi"
      ],
      "answer": 1,
      "explain": "Dijital ikizi sıradan bir modelden ayıran şey görüntü kalitesi değil, gerçek dünyayla veri bağlantısıdır. Grafik, bulut veya VR yalnızca sunum ve altyapı tercihleridir."
    },
    {
      "s": 2,
      "q": "“Ya bir parçanın tedariki 2 hafta gecikirse tüm filoda ne olur?” sorusu hangi analiz türüne örnektir?",
      "options": [
        "Kök neden analizi",
        "Görev madenciliği",
        "Kapsam 3 hesabı",
        "What-if (senaryo) analizi"
      ],
      "answer": 3,
      "explain": "What-if analizi henüz olmamış bir değişikliğin etkisini simüle eder. Kök neden analizi ise geçmişte olmuş bir sorunun nedenini arar; yönü tam terstir."
    },
    {
      "s": 4,
      "q": "Dijital ikiz “bu gidişle 5. haftada stoksuzluk yaşanacak” uyarısı veriyor ama hangi aksiyonun alınması gerektiğini önermiyor. Bu ikiz hangi olgunluk seviyesindedir?",
      "options": [
        "Otonom",
        "Kuralcı (Prescriptive)",
        "Öngörücü (Predictive)",
        "Betimleyici (Descriptive)"
      ],
      "answer": 2,
      "explain": "Gelecekte ne olacağını tahmin eden ama ne yapılacağını önermeyen ikiz öngörücü seviyededir. Seçenekleri ve maliyetlerini önerseydi kuralcı, aksiyonu kendisi alsaydı otonom olurdu."
    },
    {
      "s": 4,
      "q": "Temsili senaryoda haftalık talep 2.000 adet, eldeki stok 9.000 adet ve 3. hafta sonunda gelecek 8.000 adetlik sevkiyat 2 hafta gecikiyor. Hiçbir önlem alınmazsa ilk kez karşılanamayan talep hangi haftada oluşur?",
      "options": [
        "5. hafta",
        "3. hafta",
        "4. hafta",
        "6. hafta"
      ],
      "answer": 0,
      "explain": "Stok her hafta 2.000 azalır: 7.000, 5.000, 3.000, 1.000. 4. hafta sonunda 1.000 adet kalır ve güvenlik stoğunun altına inilir; 5. haftadaki 2.000 adetlik talebin 1.000 adedi karşılanamaz."
    },
    {
      "s": 3,
      "q": "Yeni kiralanan bir deponun raf yerleşimini yalnızca bir kez belirlemeniz gerekiyor. Hangi yaklaşım daha mantıklıdır?",
      "options": [
        "Kapsamlı bir dijital ikiz yatırımı yapmak",
        "Tek seferlik bir simülasyon veya yerleşim analizi yaptırmak",
        "Ajan tabanlı bir YZ sistemi kurmak",
        "Görev madenciliği başlatmak"
      ],
      "answer": 1,
      "explain": "İkinci altın kriter: Dinamik ve tekrarlayan karmaşıklık yoksa sürekli bakım isteyen bir dijital ikizin maliyeti geri dönmez. Tek seferlik soru için tek seferlik analiz yeterlidir."
    }
  ],
  "terms": [
    {
      "term": "Dijital İkiz",
      "en": "Digital Twin",
      "def": "Fiziksel bir varlığın, sürecin veya ağın düzenli ya da canlı veri akışıyla sürekli güncellenen ve senaryo denemeye imkân veren sanal kopyası."
    },
    {
      "term": "Güvenlik Stoğu",
      "en": "Safety Stock",
      "def": "Talep ve tedarik süresindeki belirsizliğe karşı stoksuz kalmamak için ortalama ihtiyacın üzerinde tutulan tampon stok."
    },
    {
      "term": "Kamçı Etkisi",
      "en": "Bullwhip Effect",
      "def": "Tüketici talebindeki küçük dalgalanmaların, tedarik zincirinde yukarı doğru (perakendeciden üreticiye ve tedarikçiye) gidildikçe büyüyerek sipariş ve stoklarda aşırı dalgalanmalara yol açması."
    },
    {
      "term": "Kontrol Kulesi",
      "en": "Control Tower",
      "def": "Tedarik zincirindeki sipariş, stok ve sevkiyat verilerini tek ekranda birleştirerek uçtan uca görünürlük sağlayan ve istisnaları erken uyaran yapı."
    },
    {
      "term": "S&OP",
      "en": "Sales and Operations Planning",
      "def": "Satış ve Operasyon Planlama: talep, tedarik, üretim ve finans planlarını düzenli (genellikle aylık) bir süreçle tek bir uzlaşılmış plana bağlayan yönetim süreci."
    },
    {
      "term": "Talep Algılama",
      "en": "Demand Sensing",
      "def": "Son günlerin sipariş, satış noktası, hava durumu gibi güncel sinyallerini kullanarak kısa vadeli talep tahminini sık aralıklarla güncelleyen yaklaşım."
    }
  ]
};
