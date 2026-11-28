/* Ders içerikleri — tek kaynak.
   Her modül: bölümler (sections) + modül sonu alıştırma (quiz).
   Bölüm metinleri HTML olarak yazılır; data-widget="..." öğeleri app.js tarafından canlandırılır. */

window.COURSE = {
  title: "Tedarik Zinciri için Yapay Zeka",
  modules: [
    /* ------------------------------------------------------------------ */
    {
      id: 1,
      title: "Tedarik Zinciri Liderleri İçin Yapay Zeka Okuryazarlığı",
      short: "YZ Okuryazarlığı",
      desc: "Temel kavramlar, üç yapay zeka nesli ve projelerin neden başarısız olduğu.",
      sections: [
        {
          title: "Temel Kavramlar Hiyerarşisi",
          html: `
<p class="intro">Bir tedarik zinciri yöneticisinin veri bilimci olmasına gerek yoktur; ancak teknoloji sağlayıcılarıyla masaya oturduğunda veya BT ekibiyle proje geliştirdiğinde doğru soruları sorabilecek bir kavramsal çerçeveye sahip olması şarttır.</p>
<p>Yapay zeka tek bir yazılım değil, iç içe geçmiş halkalardan oluşan bir teknoloji ailesidir:</p>
<div class="rings">
  <svg viewBox="0 0 260 260" role="img" aria-label="İç içe halkalar: Yapay Zeka, Makine Öğrenimi, Derin Öğrenme">
    <circle cx="130" cy="130" r="124" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/>
    <circle cx="130" cy="150" r="88" fill="var(--sun-soft)" stroke="var(--sun)" stroke-width="2"/>
    <circle cx="130" cy="172" r="52" fill="var(--ok-soft)" stroke="var(--ok)" stroke-width="2"/>
    <text x="130" y="40" text-anchor="middle" font-family="Manrope, sans-serif" font-weight="800" font-size="15" fill="var(--ink)">Yapay Zeka</text>
    <text x="130" y="94" text-anchor="middle" font-family="Manrope, sans-serif" font-weight="800" font-size="14" fill="var(--ink)">Makine Öğrenimi</text>
    <text x="130" y="170" text-anchor="middle" font-family="Manrope, sans-serif" font-weight="800" font-size="13" fill="var(--ink)">Derin</text>
    <text x="130" y="187" text-anchor="middle" font-family="Manrope, sans-serif" font-weight="800" font-size="13" fill="var(--ink)">Öğrenme</text>
  </svg>
  <div>
    <p><strong>Yapay Zeka (AI):</strong> Makinelerin insan zekasına özgü problem çözme, karar verme ve örüntü yakalama becerilerini sergilemesini sağlayan en geniş şemsiye kavramdır.</p>
    <p><strong>Makine Öğrenimi (ML):</strong> Yapay zekanın kalbidir. Yazılımcıların her ihtimal için tek tek kural yazması yerine, algoritmanın geçmiş verileri (örneğin son 5 yılın satış ve mevsimsel dalgalanma verilerini) inceleyerek kendi kurallarını çıkarması ve zamanla tahminlerini iyileştirmesidir. Tedarik zincirinde <strong>Öngörücü Analitik (Predictive Analytics)</strong> olarak karşımıza çıkar.</p>
  </div>
</div>
<p><strong>Derin Öğrenme (Deep Learning):</strong> Makine öğreniminin çok daha karmaşık bir alt dalıdır. İnsan beynindeki nöron ağlarını taklit eden yapay sinir ağları kullanır. Binlerce değişkenin aynı anda etkileşime girdiği küresel lojistik ağlarında veya görüntü işleme sistemlerinde kullanılır.</p>
<h3>Tamamlayıcı Teknolojiler: Zincirin Gözü ve Kulağı</h3>
<div class="cards-3" style="grid-template-columns:1fr 1fr">
  <div><b>Doğal Dil İşleme (NLP)</b>Makinelerin sözleşmeleri, e-postaları ve gümrük belgelerini okuyup anlamasını sağlar.</div>
  <div><b>Bilgisayarlı Görü (Computer Vision)</b>Depolardaki hasarlı kolileri veya üretim bandındaki hatalı ürünleri kameralarla tespit eder.</div>
</div>`
        },
        {
          title: "Uygulama Biçimine Göre 3 Yapay Zeka Nesli",
          html: `
<p class="intro">Aynı arıza senaryosu üzerinden bakıldığında, üç yapay zeka neslinin birbirini nasıl tamamladığı netleşir: biri <em>tahmin eder</em>, biri <em>yazar</em>, biri <em>harekete geçer</em>.</p>
<div class="tbl-wrap"><table>
  <thead><tr><th>Özellik</th><th>1. Geleneksel (Analitik) YZ</th><th>2. Üretken YZ (GenAI)</th><th>3. Ajan Tabanlı (Otonom) YZ</th></tr></thead>
  <tbody>
    <tr><th>Temel İşlevi</th><td>Verideki örüntüyü bulur, sınıflandırır ve tahmin eder.</td><td>Mevcut veriden yepyeni metin, rapor, kod veya görsel üretir.</td><td>Karmaşık hedefleri alt adımlara böler ve otonom aksiyon alır.</td></tr>
    <tr><th>Çalışma Mantığı</th><td>İstatistiksel modeller ve kurallar.</td><td>Büyük Dil Modelleri (LLM).</td><td>Birbiriyle konuşan dijital çalışanlar (AI Agents) ağı.</td></tr>
    <tr><th>Tedarik Zinciri Örneği</th><td>Sensör verilerinden (ısı, titreşim) bir fabrikanın paketleme makinesinin 10 gün içinde bozulacağını tahmin etmek.</td><td>Arıza tahminini alıp bakım ekibi için adım adım onarım kılavuzu, özet rapor ve vardiya planı yazmak.</td><td>Yedek parça için 5 tedarikçiye e-posta atıp teklif istemek, teklifleri kıyaslayıp yönetici onayına sunmak ve onay sonrası ERP'de siparişi açıp muhasebeye işlemek.</td></tr>
  </tbody>
</table></div>
<div class="callout info"><h4>Dikkat edin</h4><p>Üç nesil birbirinin rakibi değildir. En güçlü çözümler genellikle analitik YZ'nin tahminini, üretken YZ'nin anlatımını ve ajan YZ'nin aksiyonunu tek bir iş akışında birleştirir.</p></div>`
        },
        {
          title: "Gerçeklik Kontrolü: Projelerin %80'i Neden Başarısız Olur?",
          html: `
<p class="intro">Araştırmalar, kurumsal yapay zeka girişimlerinin büyük çoğunluğunun beklenen değeri üretemediğini gösteriyor. Bunun üç temel sebebi vardır:</p>
<ol>
  <li><strong>Yanlış probleme odaklanmak:</strong> İş etkisini ölçmeden sırf popüler olduğu için teknoloji satın almak.</li>
  <li><strong>Aşırı güven:</strong> Yapay zekanın her sorunu tek tuşla çözeceğine inanmak.</li>
  <li><strong>Basit sorunlara karmaşık çözümler aramak:</strong> Basit bir Excel formülü veya standart bir otomasyon kuralıyla çözülebilecek işler için pahalı yapay zeka modelleri kurmak.</li>
</ol>
<div class="callout"><h4>Unutulmaması Gereken Sınırlar</h4><p>Yapay zeka ürettiği çıktının "anlamını" bilmez; sadece devasa veriler üzerinde istatistiksel olasılık hesabı yapar. Sağduyudan yoksundur. Çok karmaşık modellerde sonuca tam olarak nasıl ulaştığını açıklayamaz (<strong>Kara Kutu / Black Box Sorunu</strong>). En önemlisi; yapay zeka etik veya ticari sorumluluk alamaz. <strong>Son karar ve sorumluluk daima insan liderlerdedir.</strong></p></div>`
        }
      ],
      quiz: [
        {
          q: "Algoritmanın son 5 yılın satış verilerini inceleyerek kendi kurallarını çıkarması ve tahminlerini zamanla iyileştirmesi hangi kavramı tanımlar?",
          options: ["Doğal Dil İşleme (NLP)", "Makine Öğrenimi (ML)", "Bilgisayarlı Görü", "Kural tabanlı otomasyon"],
          answer: 1,
          explain: "Makine öğrenimi, kuralların tek tek yazılması yerine geçmiş veriden öğrenilmesidir. Tedarik zincirinde öngörücü analitik olarak karşımıza çıkar."
        },
        {
          q: "Yedek parça için tedarikçilerden teklif isteyen, teklifleri kıyaslayıp onaya sunan ve onay sonrası ERP'de siparişi açan sistem hangi nesle örnektir?",
          options: ["Geleneksel (Analitik) YZ", "Üretken YZ (GenAI)", "Ajan Tabanlı (Otonom) YZ", "Derin Öğrenme"],
          answer: 2,
          explain: "Hedefi alt adımlara bölüp otonom aksiyon alan, birbiriyle konuşan dijital çalışanlar ağı ajan tabanlı YZ'dir."
        },
        {
          q: "Basit bir Excel formülüyle çözülebilecek bir iş için pahalı bir YZ modeli kurmak hangi başarısızlık nedenine örnektir?",
          options: ["Aşırı güven", "Basit sorunlara karmaşık çözümler aramak", "Kara kutu sorunu", "Veri eksikliği"],
          answer: 1,
          explain: "Projelerin başarısız olmasının üç nedeninden biri, basit kurallarla çözülebilecek işlere karmaşık ve pahalı modeller uygulamaktır."
        }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: 2,
      title: "Operasyonel Röntgen – Süreç ve Görev Madenciliği",
      short: "Süreç ve Görev Madenciliği",
      desc: "Olay günlüklerinden gerçek süreç haritasına; sistem dışındaki manuel işlerin görünür kılınması.",
      sections: [
        {
          title: "Süreç Madenciliği Nasıl Çalışır?",
          html: `
<p class="intro">Rekabet avantajı, süreçlerinizin ne kadar çevik olduğuyla doğrudan bağlantılıdır. Geleneksel yöntemlerle bir süreci analiz etmek için danışmanlar çağrılır, haftalarca çalışanlarla mülakatlar yapılır ve beyaz tahtalara akış şemaları çizilir. Ancak bu şemalar sürecin <em>nasıl olması gerektiğini</em> gösterir, <em>gerçekte ne olduğunu</em> değil.</p>
<p>Kurumsal yazılımlarınızda (ERP, WMS, TMS) yapılan her işlem —bir siparişin açılması, faturanın onaylanması, kolinin barkodunun okutulması— arka planda zaman damgalı bir dijital iz bırakır. Buna <strong>Olay Günlüğü (Event Log)</strong> denir. Süreç madenciliği yazılımları bu kayıtları okur ve operasyonunuzun gerçek röntgenini çeker:</p>
<ul>
  <li><strong>Satın Almada:</strong> Bazı sipariş onaylarının neden 2 saat sürerken bazılarının 3 hafta beklediğini ve hangi onay adımında tıkandığını gösterir.</li>
  <li><strong>Depoda:</strong> Bazı siparişlerin toplama-paketleme hattından hızla akarken hangilerinin sürekli geri döndüğünü ortaya çıkarır.</li>
  <li><strong>Gizli Çözümler (Workarounds):</strong> Ekiplerin sistemdeki zorlukları aşmak için kendi aralarında geliştirdikleri, yönetimin haberdar bile olmadığı standart dışı adımları görünür kılar.</li>
</ul>
<div class="tbl-wrap"><table>
  <thead><tr><th>Sipariş No</th><th>Aktivite</th><th>Kullanıcı</th><th>Zaman Damgası</th></tr></thead>
  <tbody>
    <tr><td>PO-10482</td><td>Sipariş oluşturuldu</td><td>satinalma.ayse</td><td>03.03 09:12:04</td></tr>
    <tr><td>PO-10482</td><td>1. onay</td><td>mudur.can</td><td>03.03 11:40:51</td></tr>
    <tr><td>PO-10482</td><td>2. onay (finans)</td><td>finans.elif</td><td>21.03 16:05:22</td></tr>
    <tr><td>PO-10482</td><td>Tedarikçiye iletildi</td><td>sistem</td><td>21.03 16:05:40</td></tr>
  </tbody>
</table></div>
<p class="muted" style="font-size:.9rem">Örnek olay günlüğü: Finans onayındaki 18 günlük bekleme, süreç madenciliğinin otomatik olarak işaretleyeceği bir darboğazdır.</p>`
        },
        {
          title: "Kör Noktayı Aydınlatmak: Görev Madenciliği",
          html: `
<p class="intro">Süreç madenciliğinin büyük bir sınırı vardır: Sadece kurumsal sistemlerin <em>içindeki</em> hareketleri görür.</p>
<div class="callout info"><h4>Örnek Senaryo</h4><p>Sipariş yönetim sisteminden depo sistemine bir siparişin aktarılması 48 saat sürüyor. Sistem kayıtlarında bu 48 saat koca bir boşluktur. Çünkü bir planlama uzmanı listeyi Excel'e indiriyor, başka bir tablodan stokları gözüyle kontrol ediyor, e-posta ile satış ekibine soruyor ve listeyi güncelleyip sisteme geri yüklüyor.</p></div>
<p><strong>Görev Madenciliği</strong>, kullanıcı seviyesindeki etkileşimleri (tıklamalar, kopyala-yapıştır işlemleri, Excel düzenlemeleri, ekran geçişleri) analiz ederek sistem dışındaki bu manuel dünyayı haritalandırır.</p>
<div class="tbl-wrap"><table>
  <thead><tr><th>Karşılaştırma Kriteri</th><th>Süreç Madenciliği (Process Mining)</th><th>Görev Madenciliği (Task Mining)</th></tr></thead>
  <tbody>
    <tr><th>Veri Kaynağı</th><td>ERP, CRM, WMS gibi sistemlerin olay günlükleri (Event Logs).</td><td>Kullanıcının masaüstü hareketleri, tıklamalar, Excel ve e-posta trafiği.</td></tr>
    <tr><th>Odak Noktası</th><td>Uçtan uca departmanlar arası iş akışı.</td><td>Bireysel çalışanın ekran başında yaptığı mikro görevler.</td></tr>
    <tr><th>Temel Çıktısı</th><td>Süreç darboğazları, sapmalar ve gecikme kök nedenleri.</td><td>Otomasyona (RPA) uygun tekrarlayan manuel işler ve kurumsal hafıza dokümantasyonu.</td></tr>
  </tbody>
</table></div>`
        },
        {
          title: "Liderlik İpucu: Psikolojik Güvenlik",
          html: `
<p class="intro">Görev madenciliği çalışanlar tarafından "Bizi gözetliyorlar mı?" endişesiyle karşılanabilir. Teknoloji ne kadar iyi olursa olsun, güven olmadan veri de olmaz.</p>
<div class="callout ok"><h4>Şeffaf iletişim kurun</h4><p>Amacın bireysel performans takibi değil, çalışanların zamanının %30-40'ını çalan sıkıcı "kopyala-yapıştır" işlerini bulup otomatikleştirmek olduğunu netleştirin. Modern araçlarda çalışanların kaydı istedikleri zaman durdurabildiğini vurgulayın.</p></div>
<h3>Lansman öncesi ekibe söylenecek 3 cümle</h3>
<ol>
  <li>"Bu çalışma kişileri değil, işleri ölçer."</li>
  <li>"Kaydı istediğiniz an durdurabilirsiniz."</li>
  <li>"Bulduğumuz her tekrarlayan işi önce sizinle konuşup sonra otomatikleştireceğiz."</li>
</ol>`
        }
      ],
      quiz: [
        {
          q: "Süreç madenciliği yazılımlarının temel veri kaynağı nedir?",
          options: ["Çalışan mülakatları", "Sistemlerin zaman damgalı olay günlükleri (Event Log)", "Beyaz tahtadaki akış şemaları", "Müşteri anketleri"],
          answer: 1,
          explain: "ERP, WMS, TMS gibi sistemlerde yapılan her işlem zaman damgalı bir iz bırakır; süreç madenciliği bu olay günlüklerini okur."
        },
        {
          q: "Bir siparişin aktarımındaki 48 saatlik boşluk, sistem dışındaki Excel ve e-posta işlerinden kaynaklanıyor. Bunu görünür kılmak için hangisi kullanılır?",
          options: ["Süreç Madenciliği", "Görev Madenciliği", "Dijital İkiz", "RAG"],
          answer: 1,
          explain: "Görev madenciliği kullanıcı seviyesindeki tıklama, kopyala-yapıştır ve Excel düzenlemelerini analiz ederek sistem dışındaki manuel dünyayı haritalandırır."
        },
        {
          q: "Görev madenciliğinin temel çıktılarından biri hangisidir?",
          options: ["Departmanlar arası uçtan uca akış haritası", "Otomasyona (RPA) uygun tekrarlayan manuel işler", "Karbon emisyon raporu", "Talep tahmini"],
          answer: 1,
          explain: "Görev madenciliği bireysel mikro görevlere odaklanır ve RPA'ya uygun tekrarlayan işleri ortaya çıkarır."
        }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: 3,
      title: "Dijital İkizler ile Risk Almadan Simülasyon Yapmak",
      short: "Dijital İkizler",
      desc: "Canlı veriyle beslenen sanal kopyalar, gerçek vakalar ve yatırım kararı için üç kriter.",
      sections: [
        {
          title: "Dijital İkizi Sıradan Bir 3D Modelden Ayıran Nedir?",
          html: `
<p class="intro">Bir fabrika yerleşimini değiştirmeden, yeni bir depo kiralamadan veya tedarikçi ağını yeniden kurgulamadan önce sonuçlarını %100'e yakın doğrulukla sanal ortamda görebilseydiniz ne olurdu? <strong>Dijital İkiz (Digital Twin)</strong> tam olarak budur.</p>
<p>Bilgisayarda çizilmiş 3 boyutlu bir fabrika maketi dijital ikiz değildir. Bir yapının dijital ikiz sayılabilmesi için <strong>gerçek zamanlı (canlı) veri akışıyla</strong> fiziksel dünyaya göbekten bağlı olması gerekir.</p>
<div class="compare">
  <div class="no"><b>3D Model</b>Statik bir çizim. Bugün ne olduğunu bilmez; yalnızca nasıl göründüğünü gösterir.</div>
  <div class="yes"><b>Dijital İkiz</b>IoT sensörleri, hava durumu, stok seviyeleri ve makine verileriyle sürekli güncellenen yaşayan bir kopya.</div>
</div>
<p>Tıpkı cebimizdeki harita uygulamalarının uydulardan ve araçlardan aldığı canlı trafik verisiyle şehrin yaşayan bir ikizini oluşturup bizi kazalardan uzak tutması gibi; tedarik zinciri dijital ikizleri de canlı verilerle sürekli güncellenir.</p>`
        },
        {
          title: "Gerçek Dünya Vaka Analizleri",
          html: `
<p class="intro">Üç farklı sektörden üç vaka, dijital ikizin farklı değer kaynaklarını gösteriyor: fire kontrolü, senaryo analizi ve uzaktan çalışma.</p>
<h3>1. Küresel Gıda Üretimi — Kapasite ve Fire Kontrolü</h3>
<p>160'tan fazla üretim tesisine sahip küresel bir gıda devi, üretim hatlarının dijital ikizini kurarak makinelerin ne zaman arızalanacağını önceden tespit etti (plansız duruşları azalttı) ve paketli ürünlerde sıkça yaşanan "gramajından fazla dolum yapma" (overfilling) sorununu optimize ederek milyonlarca dolarlık hammadde tasarrufu sağladı.</p>
<h3>2. Ağır Sanayi ve Enerji — Excel'den Otonom Filo Yönetimine</h3>
<p>Müşterilerinde kurulu yüzlerce dev gaz türbininin bakımını Excel tablolarıyla yönetmeye çalışan bir teknoloji şirketi, artan karmaşıklık karşısında ajan tabanlı bir dijital ikiz geliştirdi. Müşteri verisi, yedek parça tedariki ve türbin sensörlerini tek merkezde birleştirerek <em>"Ya şu parçanın tedariki 2 hafta gecikirse tüm filoda ne olur?"</em> (What-if) senaryolarını saniyeler içinde çalıştırmaya başladı.</p>
<h3>3. Tüketim Malları — 3 Boyutlu Sanal Fabrika</h3>
<p>Bir deterjan üreticisi, fabrikasının içini özel tarayıcılarla 3 boyutlu olarak tarayıp sensör verileriyle birleştirdi. Böylece dünyanın farklı ülkelerindeki mühendisler fiziksel olarak seyahat etmeden sanal fabrikada yürüyerek denetim yapabiliyor, yeni eklenecek bir üretim bandının binaya sığıp sığmayacağını sanal ortamda test edebiliyor ve yeni personeli bu simülasyonda eğitebiliyor.</p>`
        },
        {
          title: "Yatırım Kararı İçin 3 Altın Kriter",
          html: `
<p class="intro">Dijital ikiz ucuz veya "indir-kur" tarzı bir yazılım değildir. Şu 3 soruya "Evet" diyorsanız yatırım yapmalısınız:</p>
<div class="cards-3">
  <div><b>1. Net Kârlılık Etkisi</b>Çözülecek sorun şirketin gelir veya gider tablosunda büyük bir kalem mi?</div>
  <div><b>2. Dinamik ve Tekrarlayan Karmaşıklık</b>Sorun tek seferlik basit bir hesaplama mı, yoksa sürekli değişen ve birbirini tetikleyen çok katmanlı bir problem mi?</div>
  <div><b>3. Veri Olgunluğu</b>Fiziksel ortamı sanalda birebir taklit edecek tüm kritik parametreleri (sıcaklık, hız, konum, stok vb.) eksiksiz ve canlı olarak toplayabiliyor musunuz?</div>
</div>
<div class="callout info"><h4>Not</h4><p>Tek seferlik işler için basit simülasyonlar yeterlidir. Dijital ikiz, sürekli değişen ve tekrarlayan karmaşıklıkta değer üretir.</p></div>`
        }
      ],
      quiz: [
        {
          q: "Bir 3D fabrika modelinin dijital ikiz sayılabilmesi için olmazsa olmaz koşul nedir?",
          options: ["Yüksek çözünürlüklü grafikler", "Gerçek zamanlı (canlı) veri akışıyla fiziksel dünyaya bağlı olması", "Bulutta barındırılması", "Sanal gerçeklik gözlüğüyle gezilebilmesi"],
          answer: 1,
          explain: "Dijital ikizi sıradan bir modelden ayıran şey, sensörler ve operasyon verileriyle sürekli güncellenmesidir."
        },
        {
          q: "\"Ya bir parçanın tedariki 2 hafta gecikirse tüm filoda ne olur?\" sorusu hangi analiz türüne örnektir?",
          options: ["What-if (senaryo) analizi", "Kök neden analizi", "Görev madenciliği", "Kapsam 3 hesabı"],
          answer: 0,
          explain: "Gaz türbini vakasında dijital ikiz, what-if senaryolarını saniyeler içinde çalıştırmayı mümkün kıldı."
        },
        {
          q: "Sorun tek seferlik basit bir hesaplamaysa ne önerilir?",
          options: ["Hemen dijital ikiz yatırımı", "Basit bir simülasyon yeterlidir", "Ajan tabanlı YZ kurmak", "Görev madenciliği başlatmak"],
          answer: 1,
          explain: "İkinci altın kriter: Dinamik ve tekrarlayan karmaşıklık yoksa basit simülasyonlar yeterlidir."
        }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: 4,
      title: "Sürdürülebilirlik (ESG) ve Kurumsal Üretken Yapay Zeka",
      short: "ESG ve Kurumsal GenAI",
      desc: "Kapsam 1-2-3 emisyonlarında YZ çözümleri; gizlilik ve halüsinasyona karşı güvenli mimari.",
      sections: [
        {
          title: "Üç Kapsamda Emisyon Yönetimi",
          html: `
<p class="intro">Karbon nötr (Net-Sıfır) hedefleri artık şirketlerin itibar meselesi değil; kredi bulabilme, ihracat yapabilme ve büyük müşterilerin tedarikçi listesinde kalabilme şartıdır.</p>
<div class="tbl-wrap"><table>
  <thead><tr><th>Kapsam</th><th>Ne Kapsar?</th><th>YZ Çözümü</th></tr></thead>
  <tbody>
    <tr><th>Kapsam 1<br><span class="muted" style="font-weight:500">Doğrudan Emisyonlar</span></th><td>Şirketin kendi kamyonları, kazanları ve depolarından çıkan gazlar.</td><td>Rota optimizasyonu ile boş kilometreleri ve yakıt tüketimini azaltmak.</td></tr>
    <tr><th>Kapsam 2<br><span class="muted" style="font-weight:500">Satın Alınan Enerji</span></th><td>Fabrika ve ofislerin tükettiği elektrik ve ısıtma enerjisi.</td><td>Akıllı sayaç verilerini dış hava durumu tahminleri ve elektrik tarife saatleriyle birleştirip binanın ısıtma/soğutma sistemini otonom yönetmek.</td></tr>
    <tr><th>Kapsam 3<br><span class="muted" style="font-weight:500">Değer Zinciri</span></th><td>Ham maddenin topraktan çıkmasından, tedarikçilerin üretimine ve ürünün tüketici elinde çöpe gitmesine kadar olan en büyük ve ölçmesi en zor halka.</td><td>Tarımda dronlarla tarlaları tarayıp sadece gereken noktaya su ve gübre vermek; inşaatta öngörücü modellerle malzeme israfını %30'a kadar kesmek.</td></tr>
  </tbody>
</table></div>
<div class="callout ok"><h4>Sahadan bir sonuç</h4><p>İlaç sektöründe yapılan bir uygulamada %99,6 tahmin doğruluğu ile bina elektriğinde %16 tasarruf sağlanmıştır (Kapsam 2).</p></div>`
        },
        {
          title: "Gizlilik ve Halüsinasyon Engeli",
          html: `
<p class="intro">Şirketin özel tedarikçi sözleşmelerini ve emisyon verilerini halka açık ücretsiz yapay zeka sohbet botlarına yüklemek büyük bir veri güvenliği ihlalidir.</p>
<p>Üstelik standart dil modelleri, bilmedikleri bir yasal mevzuat sorulduğunda kendinden emin bir dille sahte bilgi uydurabilir (<strong>Halüsinasyon</strong>). Denetçilerin ve yatırımcıların incelediği ESG raporlarında tek bir uydurma veri bile büyük cezalara yol açar.</p>
<div class="callout"><h4>İki risk, tek soru</h4><p>"Verimiz nereye gidiyor?" ve "Bu cevabın kaynağı ne?" sorularına net cevap veremeyen hiçbir üretken YZ çözümü ESG raporlamasında kullanılmamalıdır.</p></div>`
        },
        {
          title: "Güvenli Kurumsal Mimari: Fine-Tuning ve RAG",
          html: `
<p class="intro">Güvenli kurumsal mimari için iki tamamlayıcı yaklaşım vardır: biri modelin <em>nerede ve neyle</em> eğitildiğini, diğeri <em>neye dayanarak</em> cevap verdiğini kontrol eder.</p>
<h3>1. İnce Ayar (Fine-Tuning)</h3>
<p>Sıfırdan milyarlarca dolara model üretmek yerine, açık kaynaklı veya kurumsal güvenlikli hazır bir dil modeli alınır; sadece şirketin kendi kapalı sunucularında iç prosedürler, geçmiş raporlar ve sensör verileriyle eğitilir. <strong>Veri dışarı çıkmaz.</strong></p>
<h3>2. RAG (Bilgi Getirme Destekli Üretim)</h3>
<p>Modelin bilgisini güncel tutmak için onu sürekli yeniden eğitmek çok pahalıdır. Bunun yerine RAG tekniğiyle model, güncel çevre mevzuatlarının ve kamuya açık şirket bilançolarının bulunduğu güvenilir veri tabanlarına bağlanır. Yapay zeka yanıt üretmeden önce bu resmi kaynakları tarar, cevabını doğrular ve cümlenin sonuna hangi yönetmeliğin hangi maddesinden bilgi aldığını <strong>kaynak (referans) olarak ekler</strong>.</p>
<svg viewBox="0 0 700 150" role="img" aria-label="RAG akışı: Soru, kaynak tarama, doğrulama, referanslı yanıt" style="margin:24px 0;display:block">
  <g font-family="Inter, sans-serif" font-size="13" font-weight="600" fill="var(--ink)" text-anchor="middle">
    <rect x="4" y="45" width="140" height="60" rx="12" fill="var(--bg-soft)" stroke="var(--line)"/><text x="74" y="80">Kullanıcı sorusu</text>
    <rect x="184" y="45" width="150" height="60" rx="12" fill="var(--accent-soft)" stroke="var(--accent)"/><text x="259" y="72">Güvenilir kaynakları</text><text x="259" y="90">tara</text>
    <rect x="374" y="45" width="140" height="60" rx="12" fill="var(--sun-soft)" stroke="var(--sun)"/><text x="444" y="80">Doğrula</text>
    <rect x="554" y="45" width="142" height="60" rx="12" fill="var(--ok-soft)" stroke="var(--ok)"/><text x="625" y="72">Referanslı</text><text x="625" y="90">yanıt</text>
  </g>
  <g stroke="var(--muted)" stroke-width="2" fill="none"><path d="M146 75h34M336 75h34M516 75h34"/></g>
  <g fill="var(--muted)"><path d="M180 70l8 5-8 5zM370 70l8 5-8 5zM550 70l8 5-8 5z"/></g>
</svg>`
        }
      ],
      quiz: [
        {
          q: "Fabrika ve ofislerin tükettiği elektrik enerjisinden kaynaklanan emisyonlar hangi kapsama girer?",
          options: ["Kapsam 1", "Kapsam 2", "Kapsam 3", "Hiçbiri"],
          answer: 1,
          explain: "Kapsam 2, satın alınan enerjiden (elektrik, ısıtma) kaynaklanan dolaylı emisyonlardır."
        },
        {
          q: "Modelin yanıt üretmeden önce güvenilir kaynakları taraması ve cevabına referans eklemesi hangi tekniğin özelliğidir?",
          options: ["Fine-Tuning", "RAG (Bilgi Getirme Destekli Üretim)", "Görev Madenciliği", "Derin Öğrenme"],
          answer: 1,
          explain: "RAG, modeli yeniden eğitmeden güncel ve güvenilir veri tabanlarına bağlar; cevabı kaynakla destekler."
        },
        {
          q: "Halüsinasyon nedir?",
          options: ["Modelin yavaş çalışması", "Modelin kulağa mantıklı gelen ama gerçekte var olmayan bilgi uydurması", "Verinin dışarı sızması", "Sensörlerin hatalı ölçüm yapması"],
          answer: 1,
          explain: "Halüsinasyon, özellikle ESG raporlarında büyük cezalara yol açabilecek uydurma yanıtlardır."
        }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: 5,
      title: "Adım Adım Stratejik Yol Haritası Kurgulamak",
      short: "Stratejik Yol Haritası",
      desc: "İş ihtiyacından SMART hedefe, puanlama çalıştayından değer-karmaşıklık matrisine.",
      sections: [
        {
          title: "Adım 1–2: İş İhtiyacı ve SMART Hedefler",
          html: `
<p class="intro">Başarılı dönüşümler teknoloji seçimiyle değil, iş probleminin kristal netliğinde tanımlanmasıyla başlar. Yol haritası 5 ardışık adımda inşa edilir.</p>
<h3>Adım 1: İş İhtiyacını ve "Hareketsizlik Maliyetini" Yazmak</h3>
<p>Yuvarlak ifadeler yasaktır.</p>
<div class="compare">
  <div class="no"><b>Yanlış</b>"Depo süreçlerimizi dijitalleştirmek istiyoruz."</div>
  <div class="yes"><b>Doğru</b>"Stok sayım hataları nedeniyle acil siparişlerin %18'i iptal ediliyor; bu durum yıllık X TL ciro kaybına ve büyük perakende müşterilerimizin tedarikçi puanımızı düşürmesine yol açıyor."</div>
</div>
<h3>Adım 2: SMART Hedeflere Dönüştürmek</h3>
<p>Her problem; <strong>B</strong>elirli (Specific), <strong>Ö</strong>lçülebilir (Measurable), <strong>U</strong>laşılabilir (Attainable), <strong>S</strong>onuç Odaklı (Result-oriented) ve <strong>Z</strong>aman Sınırlı (Time-bound) bir hedefe bağlanmalıdır.</p>
<div class="callout info"><h4>Örnek</h4><p>"Mevcut personel sayısını artırmadan, 2027'nin 2. çeyreğine kadar stok doğruluğunu %85'ten %98'e çıkarmak ve stok kaynaklı sipariş iptallerini %5'in altına indirmek."</p></div>`
        },
        {
          title: "Adım 3: Mümkün Olanın Sanatı",
          html: `
<p class="intro">Kısıtlamaları düşünmeden hedefe hizmet edebilecek tüm yapay zeka yeteneklerini masaya yatırın.</p>
<p>Bir problemi parçalara bölün ve her parçayı uygun teknolojiyle eşleştirin:</p>
<div class="cards-3">
  <div><b>Kök nedeni bulmak</b>Süreç Madenciliği</div>
  <div><b>Anlık harcamaları izlemek</b>YZ Destekli Harcama Analitiği</div>
  <div><b>Gelecekteki ağ değişikliklerini test etmek</b>Dijital İkiz</div>
</div>
<p>Aynı teknolojinin birden fazla departmanın sorununu çözdüğü <strong>ortak sinerji noktalarını</strong> yakalayın. Örneğin satın almada kurulan süreç madenciliği altyapısı, depo ve finans süreçlerinde de kullanılabilir.</p>`
        },
        {
          title: "Adım 4: Çapraz Fonksiyonlu Puanlama Çalıştayı",
          html: `
<p class="intro">Bu puanlamayı tek başınıza yapmayın; Finans, BT ve Operasyon liderleriyle ortak bir çalıştay düzenleyin. Kusursuz matematiksel kesinlik aramayın; amacınız projeleri birbirine kıyasla konumlandırmaktır.</p>
<p class="muted">(1 = En Düşük, 5 = En Yüksek)</p>
<div class="tbl-wrap"><table>
  <thead><tr><th>Boyut</th><th>1 puan</th><th>3 puan</th><th>5 puan</th></tr></thead>
  <tbody>
    <tr><td colspan="4" style="background:var(--ok-soft);font-weight:800;font-family:var(--font-head)">DEĞER BOYUTLARI</td></tr>
    <tr><th>Finansal Etki</th><td>Maliyet düşüşü / gelir artışı &lt;%5</td><td>%5–%10 arası</td><td>&gt;%10</td></tr>
    <tr><th>Operasyonel Etki</th><td>Küçük iyileştirmeler</td><td>Mevcut süreçte ciddi hızlanma</td><td>Kritik bir iş akışını baştan sona dönüştürme</td></tr>
    <tr><th>Stratejik Uyum</th><td>Sadece yerel/küçük fayda</td><td>Departman hedeflerine katkı</td><td>Yönetim kurulu hedeflerine doğrudan katkı</td></tr>
    <tr><td colspan="4" style="background:var(--bad-soft);font-weight:800;font-family:var(--font-head)">KARMAŞIKLIK BOYUTLARI</td></tr>
    <tr><th>Teknik Zorluk</th><td>Basit analitik/otomasyon</td><td>Kendini kanıtlamış bulut çözümleri</td><td>Özel uzmanlık gerektiren en uç YZ modelleri</td></tr>
    <tr><th>Veri Hazırlığı</th><td>Veri hazır ve temiz</td><td>Veri var ama birleştirme ve temizlik lazım</td><td>Veri hiç yok veya kağıt üzerinde dağınık</td></tr>
    <tr><th>Uygulama Çabası</th><td>Mevcut iş akışına hemen uyar (&lt;3 ay)</td><td>Orta düzey süreç değişimi (3–6 ay)</td><td>Köklü organizasyonel değişim (&gt;9–12 ay)</td></tr>
  </tbody>
</table></div>`
        },
        {
          title: "Adım 5: Değer-Karmaşıklık Matrisi",
          html: `
<p class="intro">Puanların ortalamasını alıp projeleri 4 kutulu matrise yerleştirin.</p>
<div class="matrix">
  <div class="axis-y">Değer →</div>
  <div class="q q-hk"><b>Hızlı Kazanımlar</b><span>Önce başla</span></div>
  <div class="q q-sp"><b>Stratejik Öncelikler</b><span>Fazlara böl &amp; planla</span></div>
  <div class="q q-ik"><b>İvme Kazandırıcılar</b><span>Özgüven için kolay işler</span></div>
  <div class="q q-si"><b>Soru İşaretleri</b><span>Önceliğini düşür / iptal et</span></div>
  <div class="axis-x">Karmaşıklık →</div>
</div>
<h3>Kendi projenizi puanlayın</h3>
<p>Aşağıdaki kaydırıcılarla bir aday projeyi puanlayın; matris üzerindeki konumu anında güncellenir.</p>
<div data-widget="scorer"></div>`
        }
      ],
      quiz: [
        {
          q: "Hangisi doğru yazılmış bir iş ihtiyacı ifadesidir?",
          options: [
            "Depo süreçlerimizi dijitalleştirmek istiyoruz.",
            "Yapay zekayı her alanda kullanmalıyız.",
            "Stok sayım hataları nedeniyle acil siparişlerin %18'i iptal ediliyor; bu yıllık X TL ciro kaybına yol açıyor.",
            "Rakiplerimiz gibi modern olmalıyız."
          ],
          answer: 2,
          explain: "Doğru ifade, sorunun ölçülebilir etkisini ve hareketsizlik maliyetini açıkça yazar."
        },
        {
          q: "Yüksek değerli ve düşük karmaşıklıklı bir proje matriste nereye yerleşir?",
          options: ["Stratejik Öncelikler", "Hızlı Kazanımlar", "İvme Kazandırıcılar", "Soru İşaretleri"],
          answer: 1,
          explain: "Yüksek değer + düşük karmaşıklık = Hızlı Kazanımlar. Önce bunlarla başlanır."
        },
        {
          q: "Verinin hiç olmadığı veya kağıt üzerinde dağınık olduğu bir proje 'Veri Hazırlığı' boyutunda kaç puan alır?",
          options: ["1 puan", "3 puan", "5 puan", "0 puan"],
          answer: 2,
          explain: "Karmaşıklık boyutlarında 5 en zor durumu gösterir; verinin olmaması en yüksek karmaşıklıktır."
        }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: 6,
      title: "Kusursuz Uygulama – Çevik Yönetim, Veri ve ROI",
      short: "Çevik Uygulama, Veri ve ROI",
      desc: "Beş çevik ilke, sağlam veri temeli ve başarıyı üç boyutta ölçen dengeli puan kartı.",
      sections: [
        {
          title: "Yapay Zekada Neden Çevik Olmak Zorundayız?",
          html: `
<p class="intro">Geleneksel ERP kurulumlarında aylar süren hazırlık yapılır ve bir sabah şalter kaldırılıp sistem canlıya alınır (Go/No-Go). Yapay zekada bu yöntem çalışmaz.</p>
<p>Çünkü laboratuvar ortamında %95 doğrulukla çalışan bir tahmin algoritması, gerçek dünyanın kaotik verisiyle karşılaştığında beklenmedik tepkiler verebilir. Ayrıca yapay zeka kullanıldıkça yeni veri üretir, yeni veriyle beslendikçe akıllanır (<strong>Erdemli Döngü</strong>).</p>
<h3>Sahada Uygulanacak 5 Çevik İlke</h3>
<ol>
  <li><strong>Küçük Başla, Kanıtla, Ölçeklendir:</strong> Süreç madenciliğini aynı anda 10 depoda başlatmayın. Tek bir deponun sadece "mal kabul" sürecinde başlatın, değeri kanıtlayın, hataları öğrenip diğer 9 depoya yayın.</li>
  <li><strong>Hızlı Prototipleme (PoC):</strong> Tüm şirket verisinin yıllarca temizlenmesini beklemeyin. Satın alma verisinin sadece %15'lik temiz bir kısmını alıp en büyük tasarruf fırsatlarını gösteren hızlı bir prototip çıkarın.</li>
  <li><strong>Hızlı Başarısız Ol (Fail Fast):</strong> İşe yaramayan bir yapay zeka denemesini gurur meselesi yapıp sürdürmeyin; erken aşamada fişini çekin ve bütçeyi koruyun.</li>
  <li><strong>Son Kullanıcıyı İlk Gün Masaya Oturtun:</strong> Depo şefinin veya talep planlama uzmanının fikrini almadan BT ekibinin kapalı kapılar ardında geliştirdiği "teknik olarak harika" bir arayüz, sahada kimse kullanmadığı için çöp olacaktır.</li>
  <li><strong>Karma Ekipler:</strong> İşi bilen operasyoncu ile kodu yazan yazılımcı aynı haftalık toplantılarda yan yana çalışmalıdır.</li>
</ol>`
        },
        {
          title: "Veri Temeli: Çöp Girerse, Önyargı Çıkar",
          html: `
<p class="intro">Kötü veri sadece yanlış sayı üretmez; sistematik körlük ve ticari adaletsizlik üretir.</p>
<div class="callout"><h4>Örnek</h4><p>Geçmişteki hatalı dağıtım verileriyle eğitilen bir algoritma, belirli bölgeleri kârsız sanıp teslimat kapsamından çıkarabilir.</p></div>
<ul>
  <li><strong>Veri Karnesi Oluşturun:</strong> Verilerinizi eksiksizlik, doğruluk, tutarlılık ve güncellik açısından puanlayın.</li>
  <li><strong>Ortak Dil (Standardizasyon):</strong> A deposunda "Koli", B deposunda "Paket", muhasebede "Adet" olarak geçen birimleri Ana Veri Yönetimi (Master Data Management) ile tekilleştirin.</li>
  <li><strong>Veri Sahipliği (Data Stewards):</strong> Veri kalitesi sadece BT'nin işi değildir. Satın alma müdürü tedarikçi verisinin, lojistik müdürü nakliye verisinin doğruluğundan sorumlu atanmalıdır.</li>
</ul>`
        },
        {
          title: "Yatırım Getirisini Ölçmek: Dengeli Puan Kartı",
          html: `
<p class="intro">Yapay zeka projelerinde modelin sürekli yeniden eğitilmesi maliyet doğururken; veri altyapısı veya siber güvenlik gibi yatırımlar doğrudan "satış artışı" olarak görünmez. Sadece klasik muhasebe formülleriyle bakarsanız doğru projeleri yanlışlıkla iptal edebilirsiniz.</p>
<p>Başarıyı 3 boyutta izleyin:</p>
<div class="cards-3">
  <div><b>Finansal Metrikler</b>Stok taşıma maliyetinde % düşüş, navlun giderlerinde tasarruf, bakım bütçesinde azalma.</div>
  <div><b>Operasyonel Metrikler</b>Tahmin doğruluğu artışı, hammadde tedarik süresinin (lead time) kısalması, plansız makine duruş saatlerinin düşmesi.</div>
  <div><b>Stratejik Metrikler</b>Tedarikçi çeşitlendirme endeksi (risk dağılımı), karbon ayak izi düşüşü, müşteri memnuniyeti (OTIF).</div>
</div>`
        }
      ],
      quiz: [
        {
          q: "Süreç madenciliğini aynı anda 10 depo yerine tek bir deponun mal kabul sürecinde başlatmak hangi çevik ilkedir?",
          options: ["Hızlı Başarısız Ol", "Küçük Başla, Kanıtla, Ölçeklendir", "Karma Ekipler", "Erdemli Döngü"],
          answer: 1,
          explain: "Önce küçük bir alanda değeri kanıtlayıp hatalardan öğrenmek, sonra yaymak."
        },
        {
          q: "Farklı depolarda 'Koli', 'Paket' ve 'Adet' olarak geçen birimleri tekilleştirmek hangi uygulamanın konusudur?",
          options: ["Veri Karnesi", "Ana Veri Yönetimi (Master Data Management)", "Fine-Tuning", "Görev Madenciliği"],
          answer: 1,
          explain: "Ortak dil (standardizasyon), Ana Veri Yönetimi ile sağlanır."
        },
        {
          q: "OTIF (On-Time In-Full) dengeli puan kartında hangi boyutta yer alır?",
          options: ["Finansal", "Operasyonel", "Stratejik", "Teknik"],
          answer: 2,
          explain: "Müşteri memnuniyeti (OTIF), tedarikçi çeşitlendirme ve karbon ayak izi stratejik metriklerdir."
        }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: 7,
      title: "Kalıcı Dönüşümün Sırrı – Dijital Zihniyet ve İnovasyon",
      short: "Dijital Zihniyet ve İnovasyon",
      desc: "%30 Kuralı, ekipte dijital okuryazarlık ve inovasyonu kurumsallaştıran iki etkinlik modeli.",
      sections: [
        {
          title: "%30 Kuralı ile Dijital IQ'yu Yükseltmek",
          html: `
<p class="intro">Teknoloji satın alınabilir, kopyalanabilir; ancak şirket kültürü kopyalanamaz.</p>
<p>Araştırmacılar Paul Leonardi ve Tsedal Neeley'nin ortaya koyduğu <strong>%30 Kuralı</strong>, çalışanların üzerindeki "teknoloji korkusunu" yıkan en güçlü yaklaşımdır:</p>
<div class="quote">Bir yabancı dilde edebi eser yazmak için 12.000 kelime bilmeniz gerekir. Ancak o ülkede iş yapmak, toplantı yönetmek ve derdinizi akıcı şekilde anlatmak için bu kelimelerin sadece %30'unu (yaklaşık 3.500 kelime) bilmeniz yeterlidir.</div>
<p>Tedarik zinciri profesyonellerinin Python kodu yazmasına gerek yoktur. Verinin nereden doğduğunu, nasıl temizlendiğini, algoritmanın ne tür bir mantıkla tahmin ürettiğini ve bu çıktının hangi iş kararında kullanılacağını <strong>%30 derinlikte</strong> anlamaları, teknik ekiplerle kusursuz iş birliği yapmaları için yeterlidir.</p>
<h3>Ekipte Dijital Okuryazarlığı Artırma Taktikleri</h3>
<ul>
  <li><strong>Öğrenme Maratonları:</strong> 2 haftalık veya 1 aylık odaklanmış öğrenme kampanyaları düzenleyip en çok gelişim gösteren çalışanları hediye çekleri veya prestijli uzmanlık sertifikası sponsorluklarıyla ödüllendirin.</li>
  <li><strong>İçerik Kürasyonu ve Şampiyonlar:</strong> İnternetteki binlerce rastgele kurs içinde çalışanları boğmayın. Şirket içinden meraklı "öğrenme şampiyonları" seçin; sadece sizin iş süreçlerinize hitap eden seçilmiş eğitim listeleri (öğrenme patikaları) hazırlayın.</li>
</ul>`
        },
        {
          title: "İnovasyonu Kurumsallaştıran 2 Etkinlik Modeli",
          html: `
<p class="intro">İnovasyon bir kerelik ilham değil, takvime yazılmış bir alışkanlıktır.</p>
<h3>1. Yapay Zeka Tasarım Sprintleri (AI Design Sprints)</h3>
<p><strong>Süre:</strong> 2 ila 5 gün. 5-7 kişilik departmanlar arası küçük bir ekip normal işlerinden tamamen izole olur.</p>
<div class="tbl-wrap"><table>
  <thead><tr><th>1. Gün</th><th>2. Gün</th><th>3. Gün</th><th>4.–5. Gün</th></tr></thead>
  <tbody><tr><td>Problemi derinlemesine analiz</td><td>Çözüm fikirleri üretimi</td><td>Teknik yapılabilirlik seçimi</td><td>Yazılımcılarla birlikte çalışan ilk taslak prototip</td></tr></tbody>
</table></div>
<h3>2. Tedarik Zinciri Hackathon'ları</h3>
<p><strong>Süre:</strong> 48 saat ile 1 hafta arası yoğun maraton. Şirket içinden farklı takımlar gerçek bir tedarik zinciri sorununu çözmek için tatlı bir rekabete girer.</p>
<div class="callout ok"><h4>Örnek</h4><p>Perakende devi Bunnings, düzenlediği şirket içi etkinlikte sadece 2 saat içinde 25'ten fazla üretken yapay zeka fikri toplamış ve en iyi 10 tanesini 3 ay içinde sahada devreye almıştır.</p></div>`
        }
      ],
      quiz: [
        {
          q: "%30 Kuralı'na göre tedarik zinciri profesyonellerinden beklenen nedir?",
          options: ["Python ile model yazabilmek", "Veri, algoritma mantığı ve çıktının iş kararındaki kullanımını %30 derinlikte anlamak", "Tüm YZ terminolojisini ezberlemek", "Veri bilimci sertifikası almak"],
          answer: 1,
          explain: "Teknik ekiplerle etkili iş birliği için %30 derinlikte anlayış yeterlidir; kod yazmak gerekmez."
        },
        {
          q: "5-7 kişilik bir ekibin 2-5 gün izole çalışarak ilk taslak prototipi çıkardığı etkinlik hangisidir?",
          options: ["Hackathon", "Öğrenme Maratonu", "Yapay Zeka Tasarım Sprinti", "Puanlama Çalıştayı"],
          answer: 2,
          explain: "Tasarım sprinti; analiz, fikir, yapılabilirlik ve prototip adımlarıyla 2-5 günde ilerler."
        }
      ]
    }
  ],

  /* ---------------------------------------------------------------- */
  glossary: [
    { term: "Ajan Tabanlı YZ", en: "Agentic AI", def: "Karmaşık hedefleri alt adımlara bölen ve birbiriyle konuşan dijital çalışanlar (AI Agents) aracılığıyla otonom aksiyon alan yapay zeka nesli.", m: 1 },
    { term: "Ana Veri Yönetimi", en: "Master Data Management", def: "Farklı birim ve sistemlerde farklı adlarla geçen verileri (örneğin Koli / Paket / Adet) tek bir ortak tanımda tekilleştirme disiplini.", m: 6 },
    { term: "Bilgisayarlı Görü", en: "Computer Vision", def: "Depolardaki hasarlı kolileri veya üretim bandındaki hatalı ürünleri kameralarla tespit eden yapay zeka teknolojisi.", m: 1 },
    { term: "Derin Öğrenme", en: "Deep Learning", def: "İnsan beynindeki nöron ağlarını taklit eden yapay sinir ağlarını kullanan, makine öğreniminin karmaşık alt dalı.", m: 1 },
    { term: "Dijital İkiz", en: "Digital Twin", def: "Fiziksel bir varlığın, sürecin veya ağın gerçek zamanlı veri akışıyla sürekli güncellenen sanal kopyası.", m: 3 },
    { term: "Doğal Dil İşleme", en: "NLP", def: "Makinelerin sözleşmeleri, e-postaları ve gümrük belgelerini okuyup anlamasını sağlayan teknoloji.", m: 1 },
    { term: "Erdemli Döngü", en: "Virtuous Cycle", def: "Yapay zekanın kullanıldıkça yeni veri üretmesi ve bu yeni veriyle beslendikçe daha isabetli hale gelmesi.", m: 6 },
    { term: "Görev Madenciliği", en: "Task Mining", def: "Kullanıcı seviyesindeki tıklama, kopyala-yapıştır, Excel düzenlemesi ve ekran geçişlerini analiz ederek sistem dışındaki manuel işleri haritalandırma tekniği.", m: 2 },
    { term: "Halüsinasyon", en: "Hallucination", def: "Üretken yapay zeka modellerinin eğitim verisinde bulunmayan bir bilgi sorulduğunda, istatistiksel olarak kulağa mantıklı gelen ancak gerçekte var olmayan uydurma yanıtlar üretmesi.", m: 4 },
    { term: "İnce Ayar", en: "Fine-Tuning", def: "Hazır bir dil modelinin, şirketin kendi kapalı sunucularında iç prosedürler ve geçmiş verilerle yeniden eğitilmesi; veri dışarı çıkmaz.", m: 4 },
    { term: "Kapsam 1, 2, 3 Emisyonları", en: "Scope 1, 2, 3", def: "Kapsam 1: doğrudan emisyonlar (kendi araç ve kazanlar). Kapsam 2: satın alınan enerji. Kapsam 3: ham maddeden ürünün ömrünün sonuna kadar tüm değer zinciri emisyonları.", m: 4 },
    { term: "Kara Kutu", en: "Black Box", def: "Çok katmanlı derin öğrenme modellerinin doğru sonuç üretmesine rağmen, bu sonuca hangi matematiksel ağırlıklarla ulaştığının insan tarafından geriye dönük izlenememesi durumu.", m: 1 },
    { term: "Makine Öğrenimi", en: "Machine Learning", def: "Algoritmanın geçmiş verileri inceleyerek kendi kurallarını çıkarması ve zamanla tahminlerini iyileştirmesi.", m: 1 },
    { term: "MVP / MVM", en: "Minimum Viable Model", def: "Tüm özelliklerin bitmesini beklemeden, temel iş problemini çözecek en sade haliyle sahaya sürülen ve kullanıcı geri bildirimiyle geliştirilen ilk çalışan yapay zeka modeli.", m: 6 },
    { term: "Olay Günlüğü", en: "Event Log", def: "Kurumsal yazılımlarda gerçekleştirilen her işlemin kullanıcı, işlem türü ve tam zaman damgasıyla (tarih/saat/saniye) tutulan dijital kaydı.", m: 2 },
    { term: "Öngörücü Analitik", en: "Predictive Analytics", def: "Makine öğreniminin tedarik zincirindeki karşılığı: geçmiş veriden talep, arıza veya gecikme tahmini üretmek.", m: 1 },
    { term: "OTIF", en: "On-Time In-Full", def: "Siparişlerin müşteriye söz verilen tarihte (zamanında) ve talep edilen miktarda/kalitede (eksiksiz) teslim edilme oranı.", m: 6 },
    { term: "PoC", en: "Proof of Concept", def: "Bir fikrin değerini sınırlı ve temiz bir veri kümesiyle hızla kanıtlamak için yapılan prototip çalışması.", m: 6 },
    { term: "RAG", en: "Retrieval-Augmented Generation", def: "Modelin yanıt üretmeden önce güvenilir veri tabanlarını tarayıp cevabını doğruladığı ve kaynak gösterdiği bilgi getirme destekli üretim tekniği.", m: 4 },
    { term: "RPA", en: "Robotic Process Automation", def: "Ekran başında yapılan kural tabanlı, tekrarlayan manuel işlerin yazılım robotlarıyla otomatikleştirilmesi.", m: 2 },
    { term: "SMART Hedef", en: "SMART Goal", def: "Belirli, Ölçülebilir, Ulaşılabilir, Sonuç Odaklı ve Zaman Sınırlı hedef tanımlama çerçevesi.", m: 5 },
    { term: "Süreç Madenciliği", en: "Process Mining", def: "ERP, WMS, TMS gibi sistemlerin olay günlüklerini okuyarak süreçlerin gerçekte nasıl işlediğini, darboğazları ve sapmaları ortaya çıkaran teknik.", m: 2 },
    { term: "Tedarik Süresi", en: "Lead Time", def: "Bir siparişin verilmesinden malzemenin teslim alınmasına kadar geçen süre.", m: 6 },
    { term: "Üretken YZ", en: "Generative AI", def: "Büyük Dil Modelleri (LLM) ile mevcut veriden yepyeni metin, rapor, kod veya görsel üreten yapay zeka nesli.", m: 1 },
    { term: "Veri Sorumlusu", en: "Data Steward", def: "BT departmanı dışında, kendi iş birimindeki (örneğin satın alma veya lojistik) verilerin doğruluğundan, standartlara uygunluğundan ve güncelliğinden sorumlu olan iş birimi uzmanı.", m: 6 }
  ],

  /* ---------------------------------------------------------------- */
  checklist: [
    { t: "Çözmeye çalıştığımız iş problemi net ve finansal/operasyonel etkisi ölçülmüş durumda mı?", m: 5 },
    { t: "Bu problemi çözmek için gerçekten yapay zekaya ihtiyacımız var mı, yoksa standart bir yazılım kuralı yeterli mi?", m: 1 },
    { t: "Hedeflerimiz SMART kriterlerine (belirli, ölçülebilir, ulaşılabilir, sonuç odaklı, zaman sınırlı) uygun mu?", m: 5 },
    { t: "Projeleri puanlarken Finans, BT ve Saha Operasyon ekipleri aynı masada buluştu mu?", m: 5 },
    { t: "İlk 6 ayda üst yönetime ve ekibe moral verecek \"Hızlı Kazanım\" projelerimiz seçildi mi?", m: 5 },
    { t: "Şirket içi gizli verilerin halka açık yapay zeka araçlarına yüklenmesini önleyecek güvenlik sınırları (Fine-tuning / RAG) çizildi mi?", m: 4 },
    { t: "Kusursuz veriyi beklemek yerine eldeki en temiz veri kümesiyle küçük bir pilot (MVP) başlatıldı mı?", m: 6 },
    { t: "Çözümü sahada kullanacak son kullanıcılar (planlamacılar, depo uzmanları) projenin ilk gününden itibaren sürece dahil edildi mi?", m: 6 },
    { t: "Başarıyı sadece finansal kârla değil, operasyonel hız ve sürdürülebilirlik KPI'larıyla ölçen Dengeli Puan Kartımız hazır mı?", m: 6 },
    { t: "Ekibimize hatalardan ders çıkarmayı teşvik eden güvenli bir deneme ortamı ve %30 dijital okuryazarlık desteği sunuyor muyuz?", m: 7 }
  ]
};
