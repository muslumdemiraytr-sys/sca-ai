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
      desc: "Temel kavramlar, üç yapay zeka nesli, projelerin neden başarısız olduğu ve sağlayıcıya sorulacak doğru sorular.",
      sections: [
        {
          title: "Temel Kavramlar Hiyerarşisi",
          html: `
<div class="callout info"><h4>Bu modülde öğrenecekleriniz</h4><ul>
  <li>Yapay zeka, makine öğrenimi, derin öğrenme ve üretken YZ arasındaki farkı kendi cümlelerinizle açıklamak.</li>
  <li>Analitik, üretken ve ajan tabanlı YZ'yi aynı iş akışında konumlandırmak.</li>
  <li>YZ projelerinin neden değer üretemediğini ve bir problemin gerçekten YZ gerektirip gerektirmediğini ayırt etmek.</li>
  <li>Bir sağlayıcının "doğruluk" iddiasını MAPE ve sapma (bias) gibi metriklerle sorgulamak.</li>
</ul></div>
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
    <p><strong>Yapay Zeka (Artificial Intelligence, AI):</strong> Makinelerin insan zekasına özgü problem çözme, karar verme ve örüntü yakalama becerilerini sergilemesini sağlayan en geniş şemsiye kavramdır. Kural tabanlı uzman sistemler de bu şemsiyenin altındadır.</p>
    <p><strong>Makine Öğrenimi (Machine Learning, ML):</strong> Bugünkü kurumsal YZ uygulamalarının büyük kısmının kalbidir. Yazılımcıların her ihtimal için tek tek kural yazması yerine, algoritmanın geçmiş verileri (örneğin son 5 yılın satış ve mevsimsel dalgalanma verilerini) inceleyerek kendi kurallarını çıkarması ve yeni veriyle güncellendikçe tahminlerini iyileştirmesidir. Tedarik zincirinde en sık <strong>Öngörücü Analitik (Predictive Analytics)</strong> olarak karşımıza çıkar: talep, gecikme veya arıza tahmini.</p>
  </div>
</div>
<p><strong>Derin Öğrenme (Deep Learning):</strong> Makine öğreniminin, insan beynindeki nöronlardan esinlenen çok katmanlı yapay sinir ağlarını kullanan alt dalıdır. Özellikle görüntü, ses, serbest metin ve yoğun sensör verisi gibi yapılandırılmamış verilerde güçlüdür. Bugün konuştuğumuz <strong>Büyük Dil Modelleri (Large Language Models, LLM)</strong> ve üretken yapay zeka da derin öğrenmenin ürünüdür.</p>
<div class="callout info"><h4>Pratik not</h4><p>Her tahmin probleminde derin öğrenme gerekmez. Haftalık talep tahmini gibi tablo verisiyle çalışan pek çok işte daha basit istatistiksel veya klasik makine öğrenimi modelleri aynı ya da daha iyi sonuç verir; üstelik daha kolay açıklanır. "Daha karmaşık model = daha iyi" varsayımını sorgulayın.</p></div>
<h3>Tamamlayıcı Teknolojiler: Zincirin Gözü ve Kulağı</h3>
<div class="cards-3" style="grid-template-columns:1fr 1fr">
  <div><b>Doğal Dil İşleme (Natural Language Processing, NLP)</b>Makinelerin sözleşmeleri, e-postaları ve gümrük belgelerini okuyup anlamasını, örneğin bir faturadaki tutarı ve vadeyi otomatik çıkarmasını sağlar.</div>
  <div><b>Bilgisayarlı Görü (Computer Vision)</b>Depolardaki hasarlı kolileri, yanlış etiketleri veya üretim bandındaki hatalı ürünleri kameralarla tespit eder.</div>
</div>`
        },
        {
          title: "Uygulama Biçimine Göre 3 Yapay Zeka Nesli",
          html: `
<p class="intro">Aynı arıza senaryosu üzerinden bakıldığında, üç yapay zeka neslinin birbirini nasıl tamamladığı netleşir: biri <em>tahmin eder</em>, biri <em>yazar</em>, biri <em>harekete geçer</em>.</p>
<div class="tbl-wrap"><table>
  <thead><tr><th>Özellik</th><th>1. Geleneksel (Analitik) YZ</th><th>2. Üretken YZ (GenAI)</th><th>3. Ajan Tabanlı YZ (Agentic AI)</th></tr></thead>
  <tbody>
    <tr><th>Temel İşlevi</th><td>Verideki örüntüyü bulur, sınıflandırır ve tahmin eder.</td><td>Öğrendiği örüntülerden yeni metin, rapor, kod veya görsel üretir.</td><td>Bir hedefi alt adımlara böler, araçları (e-posta, ERP, web) kullanarak adımları yürütür ve sonucu kontrol eder.</td></tr>
    <tr><th>Çalışma Mantığı</th><td>İstatistiksel ve makine öğrenimi modelleri.</td><td>Büyük Dil Modelleri (LLM) ve benzeri üretken modeller.</td><td>Genellikle bir LLM'in planlama yeteneği + sistemlere bağlanan araçlar + kurallar ve onay adımları. Tek bir ajan da olabilir, birlikte çalışan birden fazla ajan da.</td></tr>
    <tr><th>Tedarik Zinciri Örneği</th><td>Sensör verilerinden (ısı, titreşim) bir paketleme makinesinin önümüzdeki günlerde arızalanma olasılığının yükseldiğini tahmin etmek.</td><td>Arıza tahminini alıp bakım ekibi için adım adım onarım kılavuzu, özet rapor ve vardiya planı taslağı yazmak.</td><td>Yedek parça için 5 tedarikçiye e-posta atıp teklif istemek, teklifleri kıyaslayıp yönetici onayına sunmak ve onay sonrası ERP'de siparişi açmak.</td></tr>
  </tbody>
</table></div>
<div class="callout info"><h4>Dikkat edin</h4><p>"Nesil" kelimesi bir öncekinin yerini aldığı anlamına gelmez; üçü birbirinin rakibi değildir. En güçlü çözümler genellikle analitik YZ'nin tahminini, üretken YZ'nin anlatımını ve ajan YZ'nin aksiyonunu tek bir iş akışında birleştirir.</p></div>
<div class="callout"><h4>Döngüdeki insan (Human-in-the-loop)</h4><p>Yukarıdaki ajan örneğinde siparişi açmadan önce bir yöneticinin onayı vardır. Bu tesadüf değildir: para harcatan, sözleşme bağlayan veya müşteriye giden aksiyonlarda onay adımlarını, harcama limitlerini ve geri alma imkânını baştan tasarlayın. Ajanın neyi <em>kendi başına</em>, neyi <em>onayla</em> yapabileceğini yazılı bir yetki matrisiyle belirleyin.</p></div>`
        },
        {
          title: "Gerçeklik Kontrolü: YZ Projelerinin Çoğu Neden Değer Üretemez?",
          html: `
<p class="intro">Sektör araştırmaları, kurumsal yapay zeka girişimlerinin önemli bir kısmının pilot aşamasını geçemediğini veya beklenen değeri üretemediğini gösteriyor. Sıkça dile getirilen tahminlere göre bu oran %80'e kadar çıkabiliyor (örneğin RAND Corporation'ın 2024 tarihli raporu bu tür tahminleri aktarır). Kesin oran kaynağa ve "başarısızlık" tanımına göre değişir; ancak mesaj nettir: Teknoloji tek başına değer üretmez.</p>
<p>En sık görülen dört sebep:</p>
<ol>
  <li><strong>Yanlış probleme odaklanmak:</strong> İş etkisini ölçmeden sırf popüler olduğu için teknoloji satın almak.</li>
  <li><strong>Aşırı güven:</strong> Yapay zekanın her sorunu tek tuşla çözeceğine inanmak; süreç, rol ve karar kurallarını değiştirmeden aracı eklemek.</li>
  <li><strong>Basit sorunlara karmaşık çözümler aramak:</strong> Basit bir Excel formülü veya standart bir otomasyon kuralıyla çözülebilecek işler için pahalı yapay zeka modelleri kurmak.</li>
  <li><strong>Veri ve altyapı hazırlığını hafife almak:</strong> Ana veri dağınıkken, geçmiş veri eksikken veya sistemler birbirine bağlı değilken model kurmaya çalışmak.</li>
</ol>
<div class="callout"><h4>Unutulmaması Gereken Sınırlar</h4><p>Yapay zeka ürettiği çıktının anlamını insan gibi kavramaz; büyük veri üzerinde istatistiksel olasılık hesabı yapar ve sağduyudan yoksundur. Çok karmaşık modellerde sonuca tam olarak nasıl ulaştığını açıklamak zordur (<strong>Kara Kutu / Black Box Sorunu</strong>); <strong>Açıklanabilir YZ (Explainable AI, XAI)</strong> teknikleri bu sorunu azaltır ama tamamen ortadan kaldırmaz. En önemlisi: yapay zeka etik veya ticari sorumluluk alamaz. <strong>Son karar ve sorumluluk daima insan liderlerdedir.</strong></p></div>
<h3>Bu problem gerçekten YZ gerektiriyor mu? Hızlı test</h3>
<ul>
  <li>Kural net ve az sayıdaysa ("stok 100'ün altına düşerse sipariş aç") → standart yazılım kuralı veya otomasyon yeterlidir.</li>
  <li>Karar çok sayıda değişkene ve değişen örüntülere bağlıysa (talep, hava, kampanya, rakip fiyatı) → makine öğrenimi değer katabilir.</li>
  <li>İş serbest metin, belge veya yazışma üretmek/okumak ise → üretken YZ adaydır.</li>
  <li>Hiçbiri değil de süreç tıkanıklığı varsa → önce süreci düzeltin (Modül 2).</li>
</ul>`
        },
        {
          title: "Doğru Soruları Sormak: Sağlayıcıya ve BT'ye 10 Soru",
          html: `
<p class="intro">Bir YZ çözümünü satın almadan veya geliştirmeye onay vermeden önce, teknik ayrıntıya girmeden şu soruları sorabilirsiniz. Cevapların netliği, çözümün olgunluğu hakkında çok şey söyler.</p>
<h3>Sağlayıcı ve BT değerlendirme listesi</h3>
<ol>
  <li><strong>Hangi iş kararını iyileştiriyor?</strong> Çıktıyı kim, hangi sıklıkla, hangi kararda kullanacak?</li>
  <li><strong>Başarıyı nasıl ölçüyoruz?</strong> Hangi metrik (ör. MAPE, sapma, OTIF), hangi başlangıç değerine (baseline) göre?</li>
  <li><strong>Hangi verilerle çalışıyor?</strong> Kaç yıllık geçmiş, hangi sistemlerden, hangi sıklıkta güncelleniyor?</li>
  <li><strong>Doğruluk nasıl test edildi?</strong> Modelin eğitimde hiç görmediği bir dönemde mi (out-of-sample), yoksa eğitim verisinin kendisinde mi?</li>
  <li><strong>Hangi seviyede ölçüldü?</strong> Toplam şirket düzeyinde mi, SKU-depo-hafta düzeyinde mi? Hangi tahmin ufkunda (1 hafta mı, tedarik süresi kadar mı)?</li>
  <li><strong>Basit bir alternatife göre ne kadar iyi?</strong> "Geçen yılın aynı haftası" veya hareketli ortalama gibi basit (naive) bir yönteme karşı kaç puan kazandırıyor?</li>
  <li><strong>Çıktıyı açıklayabiliyor mu?</strong> Planlamacı "bu tahmin neden yükseldi?" diye sorduğunda hangi etkenleri görüyor?</li>
  <li><strong>Verimiz nereye gidiyor?</strong> Nerede barındırılıyor, sağlayıcı modelini bizim verimizle eğitiyor mu, KVKK ve sözleşme koşulları ne?</li>
  <li><strong>Performans düşerse ne olacak?</strong> Model kayması (model drift) nasıl izleniyor, kim alarm alıyor, yeniden eğitimi kim yapıyor?</li>
  <li><strong>Toplam maliyet ne?</strong> Lisans dışında entegrasyon, veri hazırlığı, iç ekip zamanı ve yıllık bakım maliyeti dahil.</li>
</ol>
<h3>Doğruluk metriklerini okumak: MAPE ve sapma</h3>
<p><strong>MAPE (Mean Absolute Percentage Error, Ortalama Mutlak Yüzde Hata)</strong>, her dönemdeki hatanın gerçekleşene oranının ortalamasıdır. <strong>Sapma (Bias)</strong> ise hataların bir yöne yığılıp yığılmadığını gösterir. İkisi birlikte okunmalıdır. Aşağıdaki örnek rakamlar temsilidir:</p>
<div class="tbl-wrap"><table>
  <thead><tr><th>Hafta</th><th>A ürünü: gerçek / tahmin</th><th>A ürünü: yüzde hata</th><th>B ürünü: gerçek / tahmin</th><th>B ürünü: yüzde hata</th></tr></thead>
  <tbody>
    <tr><td>1</td><td>100 / 90</td><td>%10 (eksik)</td><td>100 / 115</td><td>%15 (fazla)</td></tr>
    <tr><td>2</td><td>80 / 100</td><td>%25 (fazla)</td><td>100 / 110</td><td>%10 (fazla)</td></tr>
    <tr><td>3</td><td>120 / 110</td><td>%8,3 (eksik)</td><td>100 / 120</td><td>%20 (fazla)</td></tr>
    <tr><th>Sonuç</th><td colspan="2">MAPE ≈ %14,4 · Toplam sapma: 0 (hatalar dengeli)</td><td colspan="2">MAPE = %15 · Toplam sapma: +45 adet (+%15, sürekli fazla)</td></tr>
  </tbody>
</table></div>
<p>İki ürünün MAPE'si neredeyse aynı, ama anlamları çok farklı: B ürününde model <em>sistematik olarak</em> fazla tahmin ediyor. Bu, her hafta gereğinden fazla stok ve bağlanan sermaye demektir. Sürekli eksik tahmin ise stoksuzluk ve kayıp satış üretir.</p>
<div class="callout"><h4>Sık yapılan hatalar</h4><ul>
  <li><strong>"%95 doğruluk" cümlesini olduğu gibi kabul etmek.</strong> Hangi metrik, hangi seviye, hangi ufuk ve hangi test dönemi sorularını sormadan rakam anlamsızdır.</li>
  <li><strong>Düşük hacimli ürünlerde MAPE'ye bakmak.</strong> Gerçekleşen 2 adet, tahmin 4 adetse hata %100 görünür. Bu tür ürünlerde hacim ağırlıklı MAPE (WMAPE) gibi metrikler daha anlamlıdır (yukarıdaki A ürünü için WMAPE = 40 / 300 ≈ %13,3).</li>
  <li><strong>Sapmayı hiç ölçmemek.</strong> Ortalama hata iyi görünürken stoklar sessizce şişebilir.</li>
</ul></div>`
        }
      ],
      quiz: [
        {
          s: 1,
          q: "Algoritmanın son 5 yılın satış verilerini inceleyerek kendi kurallarını çıkarması ve yeni veriyle tahminlerini iyileştirmesi hangi kavramı tanımlar?",
          options: ["Doğal Dil İşleme (NLP)", "Kural tabanlı otomasyon", "Makine Öğrenimi (ML)", "Bilgisayarlı Görü"],
          answer: 2,
          explain: "Makine öğreniminde kurallar tek tek yazılmaz, geçmiş veriden öğrenilir. Kural tabanlı otomasyonda ise kuralları insan yazar; veri arttıkça kendiliğinden iyileşmez."
        },
        {
          s: 2,
          q: "Yedek parça için tedarikçilerden teklif isteyen, teklifleri kıyaslayıp yönetici onayına sunan ve onay sonrası ERP'de siparişi açan sistem hangi nesle örnektir?",
          options: ["Ajan Tabanlı YZ (Agentic AI)", "Üretken YZ (GenAI)", "Geleneksel (Analitik) YZ", "Derin Öğrenme"],
          answer: 0,
          explain: "Hedefi alt adımlara bölüp sistemlerde aksiyon alan yapı ajan tabanlı YZ'dir. Üretken YZ yalnızca metni (örneğin teklif e-postasını) yazar; aksiyonu almaz. Onay adımı ise döngüdeki insan ilkesinin gereğidir."
        },
        {
          s: 3,
          q: "Ekip, “stok 100 adedin altına düşünce otomatik sipariş öner” kuralı için bir makine öğrenimi platformu satın almayı öneriyor. Bu hangi başarısızlık nedenine örnektir?",
          options: ["Aşırı güven", "Kara kutu sorunu", "Veri ve altyapı hazırlığını hafife almak", "Basit sorunlara karmaşık çözümler aramak"],
          answer: 3,
          explain: "Kural net ve tek değişkenliyse standart bir yazılım kuralı yeterlidir. Pahalı bir YZ platformu maliyet ve karmaşıklık ekler, değer eklemez."
        },
        {
          s: 4,
          q: "Bir sağlayıcı iki ürün için de MAPE'nin yaklaşık %15 olduğunu söylüyor. A ürününde tahminler bazen fazla bazen eksik; B ürününde ise her hafta gerçekleşenin üzerinde. Hangi yorum doğrudur?",
          options: [
            "MAPE eşit olduğu için iki modelin performansı da aynıdır.",
            "B ürününde sistematik pozitif sapma (bias) var; bu sürekli fazla stok riski demektir.",
            "A ürünü daha kötüdür çünkü hataları dalgalanıyor.",
            "MAPE %15 olduğu için iki model de kullanılamaz."
          ],
          answer: 1,
          explain: "MAPE hatanın büyüklüğünü, sapma ise yönünü gösterir. Hataları tek yöne yığılan model, ortalama hata aynı olsa bile stokları sistematik olarak şişirir. Bu yüzden ikisi birlikte okunmalıdır."
        },
        {
          s: 4,
          q: "Bir sağlayıcı “modelimiz %95 doğru” diyor. İlk sormanız gereken soru hangisidir?",
          options: [
            "Model hangi programlama diliyle yazıldı?",
            "Model kaç katmanlı bir sinir ağı kullanıyor?",
            "Bu doğruluk hangi metrikle, hangi seviyede (ör. SKU-depo-hafta), hangi ufukta ve eğitimde kullanılmamış hangi dönemle ölçüldü?",
            "Lisans fiyatında indirim yapılabilir mi?"
          ],
          answer: 2,
          explain: "Doğruluk rakamı; metrik, toplulaştırma seviyesi, tahmin ufku ve test dönemi bilinmeden yorumlanamaz. Şirket toplamında %95 olan doğruluk SKU-depo seviyesinde çok daha düşük olabilir."
        }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: 2,
      title: "Operasyonel Röntgen – Süreç ve Görev Madenciliği",
      short: "Süreç ve Görev Madenciliği",
      desc: "Olay günlüklerinden gerçek süreç haritasına; sistem dışındaki manuel işlerin görünür kılınması ve adım adım pilot planı.",
      sections: [
        {
          title: "Süreç Madenciliği Nasıl Çalışır?",
          html: `
<div class="callout info"><h4>Bu modülde öğrenecekleriniz</h4><ul>
  <li>Süreç madenciliğinin olay günlüklerinden gerçek süreç haritasını nasıl çıkardığını açıklamak.</li>
  <li>Süreç madenciliği ile görev madenciliği arasındaki farkı ve hangisinin hangi soruya cevap verdiğini ayırt etmek.</li>
  <li>Bir olay günlüğünün asgari alanlarını (vaka kimliği, aktivite, zaman damgası) tanımak ve bir pilotu adım adım planlamak.</li>
  <li>Görev madenciliğinde KVKK ve çalışan güveni konularını doğru yönetmek.</li>
</ul></div>
<p class="intro">Rekabet avantajı, süreçlerinizin ne kadar çevik olduğuyla doğrudan bağlantılıdır. Geleneksel yöntemlerle bir süreci analiz etmek için danışmanlar çağrılır, haftalarca çalışanlarla mülakatlar yapılır ve beyaz tahtalara akış şemaları çizilir. Ancak bu şemalar çoğu zaman sürecin <em>nasıl olması gerektiğini</em> gösterir, <em>gerçekte ne olduğunu</em> değil.</p>
<p>Kurumsal yazılımlarınızda (ERP, WMS, TMS) yapılan her işlem —bir siparişin açılması, faturanın onaylanması, kolinin barkodunun okutulması— arka planda zaman damgalı bir dijital iz bırakır. Buna <strong>Olay Günlüğü (Event Log)</strong> denir. Süreç madenciliği (Process Mining) yazılımları bu kayıtları okur ve operasyonunuzun gerçek röntgenini çeker:</p>
<ul>
  <li><strong>Satın Almada:</strong> Bazı sipariş onaylarının neden 2 saat sürerken bazılarının 3 hafta beklediğini ve hangi onay adımında tıkandığını gösterir.</li>
  <li><strong>Depoda:</strong> Bazı siparişler toplama-paketleme hattından hızla akarken hangilerinin sürekli geri döndüğünü (yeniden işleme, rework) ortaya çıkarır.</li>
  <li><strong>Gizli Çözümler (Workarounds):</strong> Ekiplerin sistemdeki zorlukları aşmak için kendi aralarında geliştirdikleri, yönetimin haberdar bile olmadığı standart dışı adımları görünür kılar.</li>
  <li><strong>Uygunluk Kontrolü (Conformance Checking):</strong> Gerçek akışı tanımlı süreçle karşılaştırır; örneğin onaysız açılan siparişleri veya sipariş onayından önce girilen faturaları işaretler.</li>
</ul>
<div class="tbl-wrap"><table>
  <thead><tr><th>Sipariş No (Vaka Kimliği)</th><th>Aktivite</th><th>Kullanıcı</th><th>Zaman Damgası</th></tr></thead>
  <tbody>
    <tr><td>PO-10482</td><td>Sipariş oluşturuldu</td><td>satinalma.ayse</td><td>03.03 09:12:04</td></tr>
    <tr><td>PO-10482</td><td>1. onay</td><td>mudur.can</td><td>03.03 11:40:51</td></tr>
    <tr><td>PO-10482</td><td>2. onay (finans)</td><td>finans.elif</td><td>21.03 16:05:22</td></tr>
    <tr><td>PO-10482</td><td>Tedarikçiye iletildi</td><td>sistem</td><td>21.03 16:05:40</td></tr>
  </tbody>
</table></div>
<p class="muted" style="font-size:.9rem">Örnek olay günlüğü: Finans onayındaki yaklaşık 18 günlük bekleme, süreç madenciliğinin otomatik olarak işaretleyeceği bir darboğazdır. Tek bir sipariş anlamlı değildir; yazılım binlerce siparişte aynı bekleme örüntüsünü görünce darboğazı istatistiksel olarak ortaya koyar.</p>`
        },
        {
          title: "Kör Noktayı Aydınlatmak: Görev Madenciliği",
          html: `
<p class="intro">Süreç madenciliğinin büyük bir sınırı vardır: Yalnızca kurumsal sistemlerin <em>içindeki</em> hareketleri görür.</p>
<div class="callout info"><h4>Örnek Senaryo</h4><p>Sipariş yönetim sisteminden depo sistemine bir siparişin aktarılması 48 saat sürüyor. Sistem kayıtlarında bu 48 saat koca bir boşluktur. Çünkü bir planlama uzmanı listeyi Excel'e indiriyor, başka bir tablodan stokları gözüyle kontrol ediyor, e-posta ile satış ekibine soruyor ve listeyi güncelleyip sisteme geri yüklüyor.</p></div>
<p><strong>Görev Madenciliği (Task Mining)</strong>, kullanıcı seviyesindeki etkileşimleri (tıklamalar, kopyala-yapıştır işlemleri, Excel düzenlemeleri, ekran geçişleri) analiz ederek sistem dışındaki bu manuel dünyayı haritalandırır. Veriyi çalışanın bilgisayarına kurulan bir yazılım ajanı toplar; bu yüzden kişisel veri ve çalışan güveni boyutu süreç madenciliğine göre çok daha hassastır.</p>
<div class="tbl-wrap"><table>
  <thead><tr><th>Karşılaştırma Kriteri</th><th>Süreç Madenciliği (Process Mining)</th><th>Görev Madenciliği (Task Mining)</th></tr></thead>
  <tbody>
    <tr><th>Veri Kaynağı</th><td>ERP, CRM, WMS gibi sistemlerin olay günlükleri (Event Logs).</td><td>Kullanıcının masaüstü hareketleri, tıklamalar, Excel ve e-posta trafiği.</td></tr>
    <tr><th>Odak Noktası</th><td>Uçtan uca, departmanlar arası iş akışı.</td><td>Bireysel çalışanın ekran başında yaptığı mikro görevler.</td></tr>
    <tr><th>Temel Çıktısı</th><td>Süreç darboğazları, sapmalar ve gecikme kök nedenleri.</td><td>Otomasyona (RPA) uygun tekrarlayan manuel işler ve kurumsal hafıza dokümantasyonu.</td></tr>
    <tr><th>Mahremiyet Hassasiyeti</th><td>Orta: işlem kayıtlarında kullanıcı adları bulunur.</td><td>Yüksek: ekran içerikleri kişisel ve gizli bilgi içerebilir.</td></tr>
  </tbody>
</table></div>
<p>En güçlü sonuç ikisinin birlikte kullanılmasıyla alınır: süreç madenciliği <em>nerede</em> zaman kaybedildiğini, görev madenciliği o boşlukta <em>ne</em> yapıldığını gösterir.</p>`
        },
        {
          title: "Liderlik İpucu: Psikolojik Güvenlik",
          html: `
<p class="intro">Görev madenciliği çalışanlar tarafından "Bizi gözetliyorlar mı?" endişesiyle karşılanabilir. Teknoloji ne kadar iyi olursa olsun, güven olmadan veri de olmaz.</p>
<div class="callout ok"><h4>Şeffaf iletişim kurun</h4><p>Amacın bireysel performans takibi değil, çalışanların zamanının önemli bir kısmını alan sıkıcı "kopyala-yapıştır" işlerini bulup otomatikleştirmek olduğunu netleştirin. Pek çok araçta kaydı kullanıcının duraklatabileceği, belirli uygulamaların ve alanların kayıt dışı bırakılabileceği şekilde yapılandırma yapılabilir; seçtiğiniz aracın bunu desteklediğini lansmandan önce doğrulayın.</p></div>
<h3>Lansman öncesi ekibe söylenecek 3 cümle</h3>
<ol>
  <li>"Bu çalışma kişileri değil, işleri ölçer; sonuçlar kişi bazında raporlanmayacak."</li>
  <li>"Hangi uygulamaların kaydedildiğini ve kaydı nasıl duraklatacağınızı size göstereceğiz."</li>
  <li>"Bulduğumuz her tekrarlayan işi önce sizinle konuşup sonra otomatikleştireceğiz; açılan zaman daha değerli işlere gidecek."</li>
</ol>
<p>Son cümle en kritik olanıdır. Çalışanların asıl korkusu çoğu zaman gözetim değil, işini kaybetmektir. Otomasyonla açılan zamanın nereye yönlendirileceğini (istisna yönetimi, tedarikçi ilişkileri, analiz) somut olarak anlatın.</p>`
        },
        {
          title: "Adım Adım Pilot Planı ve KVKK Notu",
          html: `
<p class="intro">Süreç madenciliği pilotu genellikle tek bir süreçte, 8-12 haftada sonuç verecek şekilde kurgulanır. Aşağıdaki plan, satın alma (siparişten ödemeye, Purchase-to-Pay) süreci için temsili bir örnektir.</p>
<h3>1. Süreci ve soruyu seçin</h3>
<p>"Satın alma sürecini analiz edelim" değil, "Siparişlerin neden %30'u 10 günden uzun sürede tedarikçiye ulaşıyor?" gibi tek ve ölçülebilir bir soru belirleyin (oran örnektir).</p>
<h3>2. Olay günlüğünün asgari alanlarını tanımlayın</h3>
<div class="tbl-wrap"><table>
  <thead><tr><th>Alan</th><th>Anlamı</th><th>Satın alma örneği</th></tr></thead>
  <tbody>
    <tr><th>Vaka Kimliği (Case ID)</th><td>Takip edilen tek bir iş öğesinin kimliği; tüm adımları birbirine bağlar.</td><td>Sipariş numarası (PO-10482)</td></tr>
    <tr><th>Aktivite (Activity)</th><td>Gerçekleşen adımın adı.</td><td>"Sipariş oluşturuldu", "Finans onayı"</td></tr>
    <tr><th>Zaman Damgası (Timestamp)</th><td>Adımın tarih ve saati.</td><td>21.03 16:05:22</td></tr>
    <tr><th>Ek nitelikler (isteğe bağlı)</th><td>Analizi zenginleştiren bilgiler.</td><td>Tedarikçi, tutar, malzeme grubu, fabrika, kullanıcı rolü</td></tr>
  </tbody>
</table></div>
<h3>3. Veriyi çıkarın ve doğrulayın</h3>
<ul>
  <li>BT ile birlikte ERP tablolarından ilgili kayıtları çıkarın; çoğu araçta yaygın ERP'ler için hazır bağlayıcılar bulunur, ama alan eşleştirmesi yine de emek ister.</li>
  <li>Saat dilimi, eksik zaman damgası, tekrarlanan kayıt ve test kayıtlarını temizleyin.</li>
  <li>İş tarafından birinin 10-20 örnek siparişi sistemde tek tek açıp günlükle karşılaştırması, veri hatalarını erkenden yakalamanın en ucuz yoludur.</li>
</ul>
<h3>4. Keşif ve uygunluk kontrolü</h3>
<ul>
  <li><strong>Süreç keşfi (Process Discovery):</strong> Gerçek akış haritasını ve varyantları (aynı işin farklı yolları) görün.</li>
  <li><strong>Uygunluk kontrolü (Conformance Checking):</strong> Gerçek akışı tanımlı süreçle karşılaştırın: onay atlanan siparişler, siparişten önce girilen faturalar, sonradan değiştirilen fiyatlar.</li>
  <li><strong>Darboğaz analizi:</strong> En uzun bekleme hangi adımlar arasında, hangi tedarikçi veya fabrikada yoğunlaşıyor?</li>
</ul>
<h3>5. Aksiyon ve ölçüm</h3>
<p>Her bulgu için bir sahip, bir aksiyon ve bir hedef metrik belirleyin (ör. "finans onayı için 3 günlük hizmet seviyesi; aşan siparişlerde otomatik hatırlatma"). Pilotun sonunda aynı metriği yeniden ölçün.</p>
<div class="callout"><h4>KVKK ve çalışan rızası notu</h4><p>Olay günlüklerindeki kullanıcı adları ve özellikle görev madenciliğinin topladığı ekran verileri, 6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) kapsamında kişisel veridir. Genel çerçevede şunlara dikkat edin: çalışanlara amacı, kapsamı ve saklama süresini açıklayan bir aydınlatma metni sunun; yalnızca amaç için gerekli veriyi toplayın (ölçülülük), ekrandaki isim, TC kimlik no, IBAN gibi alanları maskeleyin; analizleri mümkün olduğunca anonim veya toplulaştırılmış raporlayın; erişimi sınırlayın. İş ilişkisindeki güç dengesizliği nedeniyle "açık rıza"nın her durumda geçerli bir dayanak olup olmayacağı tartışmalıdır; hangi hukuki dayanağa ve hangi bilgilendirmeye ihtiyaç duyduğunuzu başlamadan önce hukuk ve KVKK sorumlunuzla netleştirin. Varsa işyeri temsilcileri veya sendikayla önceden konuşun.</p></div>
<div class="callout"><h4>Sık yapılan hatalar</h4><ul>
  <li>Soruyu netleştirmeden "tüm süreçleri" madencilikle taramak ve renkli ama aksiyonsuz haritalarla kalmak.</li>
  <li>Veri çıkarma ve temizlemeyi bir haftalık iş sanmak; çoğu pilotta en uzun adım budur.</li>
  <li>Bulguları kişileri suçlamak için kullanmak; bir kez olursa ekip bir daha gerçek veriyi paylaşmaz.</li>
</ul></div>`
        }
      ],
      quiz: [
        {
          s: 1,
          q: "Süreç madenciliği yazılımlarının temel veri kaynağı nedir?",
          options: ["Çalışan mülakatları", "Beyaz tahtadaki akış şemaları", "Müşteri memnuniyet anketleri", "Kurumsal sistemlerin zaman damgalı olay günlükleri (Event Log)"],
          answer: 3,
          explain: "ERP, WMS, TMS gibi sistemlerdeki her işlem zaman damgalı bir iz bırakır. Süreç madenciliği bu kayıtları okuduğu için sürecin olması gereken halini değil, gerçek halini gösterir."
        },
        {
          s: 2,
          q: "Bir siparişin aktarımındaki 48 saatlik boşluk, sistem dışında yapılan Excel ve e-posta işlerinden kaynaklanıyor. Bu boşlukta ne yapıldığını görünür kılmak için hangisi kullanılır?",
          options: ["Süreç Madenciliği", "Dijital İkiz", "Görev Madenciliği", "RAG"],
          answer: 2,
          explain: "Süreç madenciliği boşluğun varlığını gösterir ama içini göremez, çünkü işler sistem dışında yapılıyor. Görev madenciliği masaüstü etkileşimlerini analiz ederek o boşluğu doldurur."
        },
        {
          s: 4,
          q: "Bir süreç madenciliği pilotu için olay günlüğünde mutlaka bulunması gereken üç alan hangisidir?",
          options: ["Vaka kimliği, aktivite ve zaman damgası", "Kullanıcı adı, departman ve unvan", "Ürün fotoğrafı, fiyat ve tedarikçi adı", "Yalnızca aktivite adları"],
          answer: 0,
          explain: "Vaka kimliği adımları aynı iş öğesine bağlar, aktivite ne olduğunu, zaman damgası ne zaman olduğunu söyler. Bu üçü olmadan akış haritası ve süre analizi kurulamaz; diğer alanlar analizi yalnızca zenginleştirir."
        },
        {
          s: 1,
          q: "Analiz, satın alma siparişlerinin bir kısmında faturanın sipariş onayından önce sisteme girildiğini gösteriyor. Bu bulgu hangi analiz türünün tipik çıktısıdır?",
          options: ["Talep tahmini", "Uygunluk kontrolü (Conformance Checking)", "Görev madenciliği", "İnce ayar (Fine-Tuning)"],
          answer: 1,
          explain: "Uygunluk kontrolü gerçekleşen akışı tanımlı süreçle karşılaştırır ve kural dışı sıralamaları, atlanan onayları işaretler. Bu bulgular hem verimlilik hem iç kontrol açısından değerlidir."
        },
        {
          s: 4,
          q: "Depo planlama ekibinde görev madenciliği pilotu başlatmak istiyorsunuz. Başlamadan önce yapılması gereken en doğru adım hangisidir?",
          options: [
            "Davranışlar değişmesin diye çalışanlara haber vermeden iki hafta kayıt almak.",
            "Yalnızca BT onayı almak; konu teknik olduğu için yeterlidir.",
            "Kayıtları kişisel performans primlerinde de kullanmayı planlamak.",
            "Aydınlatma metni hazırlamak, hassas alanları maskelemek, amacı ve saklama süresini sınırlamak ve hukuki dayanağı hukukçuyla netleştirmek."
          ],
          answer: 3,
          explain: "Ekran verileri KVKK kapsamında kişisel veridir. Şeffaflık, ölçülülük ve maskeleme hem yasal riski hem de güven kaybını önler. Gizli kayıt veya performans takibi pilotu ve gelecekteki tüm veri çalışmalarını tehlikeye atar."
        }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: 3,
      title: "Dijital İkizler ile Risk Almadan Simülasyon Yapmak",
      short: "Dijital İkizler",
      desc: "Canlı veriyle beslenen sanal kopyalar, sektör vakaları, olgunluk seviyeleri ve sayılarla bir senaryo analizi.",
      sections: [
        {
          title: "Dijital İkizi Sıradan Bir 3D Modelden Ayıran Nedir?",
          html: `
<div class="callout info"><h4>Bu modülde öğrenecekleriniz</h4><ul>
  <li>Dijital ikizi 3D modelden ve tek seferlik simülasyondan ayırmak.</li>
  <li>Dijital ikiz olgunluk seviyelerini (betimleyici, öngörücü, kuralcı, otonom) tanımak.</li>
  <li>Sayılarla bir "ya şöyle olursa?" (what-if) senaryosunu adım adım okumak.</li>
  <li>Dijital ikiz yatırımı için üç karar kriterini uygulamak.</li>
</ul></div>
<p class="intro">Bir fabrika yerleşimini değiştirmeden, yeni bir depo kiralamadan veya tedarikçi ağını yeniden kurgulamadan önce olası sonuçlarını sanal ortamda deneyebilseydiniz ne olurdu? <strong>Dijital İkiz (Digital Twin)</strong> tam olarak budur. Sonuçların güvenilirliği, modelin ve verinin kalitesi kadardır; dijital ikiz geleceği kesin olarak göstermez, kararları daha az riskle test etmenizi sağlar.</p>
<p>Bilgisayarda çizilmiş 3 boyutlu bir fabrika maketi dijital ikiz değildir. Bir yapının dijital ikiz sayılabilmesi için <strong>fiziksel dünyadan düzenli ve mümkünse canlı veri akışıyla</strong> sürekli güncellenmesi gerekir. Bir makinenin ikizi saniyelik sensör verisiyle, bir tedarik ağının ikizi ise günlük veya saatlik ERP ve lojistik verisiyle beslenebilir; önemli olan, ikizin bugünkü gerçek durumu yansıtmasıdır.</p>
<div class="compare">
  <div class="no"><b>3D Model</b>Statik bir çizim. Bugün ne olduğunu bilmez; yalnızca nasıl göründüğünü gösterir.</div>
  <div class="yes"><b>Dijital İkiz</b>IoT sensörleri, hava durumu, stok seviyeleri, siparişler ve makine verileriyle sürekli güncellenen yaşayan bir kopya.</div>
</div>
<p>Tıpkı cebimizdeki harita uygulamalarının araçlardan aldığı canlı trafik verisiyle şehrin yaşayan bir modelini oluşturup bize alternatif rota önermesi gibi; tedarik zinciri dijital ikizleri de canlı verilerle sürekli güncellenir ve "şu yoldan gidersem ne olur?" sorusuna cevap verir.</p>
<div class="callout info"><h4>Kontrol kulesiyle farkı</h4><p><strong>Kontrol Kulesi (Control Tower)</strong> uçtan uca görünürlük sağlar ve "şu an ne oluyor?" sorusunu cevaplar. Dijital ikiz bunun üzerine bir simülasyon modeli ekler ve "şunu yaparsam ne olur?" sorusunu cevaplar. Pek çok şirket önce kontrol kulesiyle görünürlüğü kurar, sonra ikize geçer.</p></div>`
        },
        {
          title: "Sektörlerden Vaka Örnekleri",
          html: `
<p class="intro">Aşağıdaki üç örnek, kamuya açık sektör anlatımlarından derlenmiş ve anonimleştirilmiş temsili vakalardır. Amaç belirli bir şirketi anlatmak değil, dijital ikizin farklı değer kaynaklarını göstermektir: fire kontrolü, senaryo analizi ve uzaktan çalışma.</p>
<h3>1. Gıda Üretimi — Kapasite ve Fire Kontrolü</h3>
<p>Çok sayıda üretim tesisi olan bir gıda üreticisi, üretim hatlarının dijital ikizini kurarak makinelerin arıza riskini önceden tespit eder (plansız duruşları azaltır) ve paketli ürünlerde sık yaşanan "beyan edilen gramajdan fazla dolum" (overfilling) sorununu hat bazında izleyip ayarlar. Dolum fazlası paket başına birkaç gram görünse de, yılda milyonlarca paket üreten bir tesiste ciddi hammadde maliyetine dönüşür.</p>
<h3>2. Ağır Sanayi ve Enerji — Excel'den Filo Yönetimine</h3>
<p>Müşterilerinde kurulu yüzlerce büyük türbinin bakımını Excel tablolarıyla yönetmeye çalışan bir teknoloji şirketi, müşteri verisini, yedek parça tedarikini ve türbin sensörlerini tek bir modelde birleştirir. Böylece <em>"Ya şu parçanın tedariki 2 hafta gecikirse tüm filoda ne olur?"</em> (What-if) senaryolarını dakikalar içinde çalıştırabilir; günler süren manuel analizlerin yerini alır.</p>
<h3>3. Tüketim Malları — 3 Boyutlu Sanal Fabrika</h3>
<p>Bir temizlik ürünleri üreticisi, fabrikasının içini 3 boyutlu olarak tarayıp sensör verileriyle birleştirir. Farklı ülkelerdeki mühendisler seyahat etmeden sanal fabrikada denetim yapar, yeni bir üretim bandının binaya sığıp sığmayacağını sanal ortamda test eder ve yeni personeli bu ortamda eğitir. 3D tarama burada tek başına değil, canlı veriyle birleştiği için ikiz değeri üretir.</p>
<div class="callout"><h4>Sunumda kullanmadan önce</h4><p>Bir sağlayıcının veya basının paylaştığı "milyonlarca dolar tasarruf" gibi rakamları kendi yönetim kurulunuza taşımadan önce kaynağını, ölçüm yöntemini ve sizin ölçeğinize uyup uymadığını doğrulayın.</p></div>`
        },
        {
          title: "Yatırım Kararı İçin 3 Altın Kriter",
          html: `
<p class="intro">Dijital ikiz ucuz veya "indir-kur" tarzı bir yazılım değildir. Şu 3 soruya "Evet" diyorsanız yatırımı ciddi olarak değerlendirmelisiniz:</p>
<div class="cards-3">
  <div><b>1. Net Kârlılık Etkisi</b>Çözülecek sorun şirketin gelir veya gider tablosunda büyük bir kalem mi? (ör. stok taşıma maliyeti, navlun, plansız duruş, kayıp satış)</div>
  <div><b>2. Dinamik ve Tekrarlayan Karmaşıklık</b>Sorun tek seferlik bir hesaplama mı, yoksa sürekli değişen ve birbirini tetikleyen çok katmanlı bir problem mi?</div>
  <div><b>3. Veri Olgunluğu</b>Fiziksel ortamı sanalda yeterli doğrulukla temsil edecek kritik parametreleri (stok, sipariş, tedarik süresi, kapasite, konum vb.) düzenli ve güvenilir şekilde toplayabiliyor musunuz?</div>
</div>
<div class="callout info"><h4>Not</h4><p>Tek seferlik işler (örneğin yeni bir deponun raf yerleşimini bir kez belirlemek) için tek seferlik bir simülasyon veya ağ tasarım çalışması yeterlidir. Dijital ikiz, sürekli değişen ve tekrarlayan karmaşıklıkta değer üretir; çünkü bakım maliyeti ancak sürekli kullanımla geri döner.</p></div>`
        },
        {
          title: "Olgunluk Seviyeleri ve Sayılarla Bir Senaryo",
          html: `
<p class="intro">Dijital ikizler tek bir hamlede kurulmaz; genellikle dört olgunluk seviyesinden geçerek gelişir. Hangi seviyede olduğunuzu bilmek, hem beklentiyi hem bütçeyi doğru ayarlamanızı sağlar.</p>
<div class="tbl-wrap"><table>
  <thead><tr><th>Seviye</th><th>Cevapladığı soru</th><th>Tedarik zinciri örneği</th></tr></thead>
  <tbody>
    <tr><th>1. Betimleyici (Descriptive)</th><td>Şu an ne oluyor?</td><td>Tüm depolardaki stok, yoldaki sevkiyatlar ve gecikmeler tek ekranda.</td></tr>
    <tr><th>2. Öngörücü (Predictive)</th><td>Ne olacak?</td><td>"Bu gidişle 5. haftada X ürününde stoksuzluk yaşanacak."</td></tr>
    <tr><th>3. Kuralcı (Prescriptive)</th><td>Ne yapmalıyım?</td><td>"Alternatif tedarikçiden 3.000 adet sipariş verirsen stoksuzluk önlenir; maliyeti şu kadar."</td></tr>
    <tr><th>4. Otonom (Autonomous)</th><td>Kendisi yapsın mı?</td><td>Belirlenen limitler içinde siparişi veya transferi kendisi başlatır; limit dışında insana sorar.</td></tr>
  </tbody>
</table></div>
<h3>Örnek what-if senaryosu (temsili rakamlar)</h3>
<p>Bir dağıtım merkezinde tek bir ürün için durum şöyle: haftalık talep 2.000 adet, eldeki stok 9.000 adet, güvenlik stoğu hedefi 2.000 adet. Tedarikçiden 8.000 adetlik bir sevkiyat 3. hafta sonunda gelecek. Limanda yaşanan bir aksaklık nedeniyle sevkiyatın 2 hafta gecikeceği, yani 5. hafta sonunda geleceği haberi geliyor.</p>
<div class="tbl-wrap"><table>
  <thead><tr><th>Hafta sonu</th><th>Plan (gecikme yok)</th><th>Önlem alınmazsa</th><th>Seçenek A: Hava kargo, 2.000 adet, 4. hafta</th><th>Seçenek B: Yerel tedarikçi, 3.000 adet, 2. hafta</th></tr></thead>
  <tbody>
    <tr><td>1</td><td>7.000</td><td>7.000</td><td>7.000</td><td>7.000</td></tr>
    <tr><td>2</td><td>5.000</td><td>5.000</td><td>5.000</td><td>8.000</td></tr>
    <tr><td>3</td><td>11.000</td><td>3.000</td><td>3.000</td><td>6.000</td></tr>
    <tr><td>4</td><td>9.000</td><td>1.000 (güvenlik stoğunun altında)</td><td>3.000</td><td>4.000</td></tr>
    <tr><td>5</td><td>7.000</td><td>1.000 adet karşılanamayan talep</td><td>1.000 (güvenlik stoğunun altında)</td><td>2.000</td></tr>
    <tr><td>6</td><td>5.000</td><td>8.000 (sevkiyat geldi)</td><td>7.000</td><td>8.000</td></tr>
  </tbody>
</table></div>
<p>Şimdi seçenekleri kârlılık açısından karşılaştıralım (birim rakamlar örnektir):</p>
<ul>
  <li><strong>Önlem alınmazsa:</strong> 1.000 adet kayıp satış × 150 TL brüt kâr = <strong>150.000 TL</strong> kayıp; buna müşteri cezası ve OTIF düşüşü eklenir.</li>
  <li><strong>Seçenek A (hava kargo):</strong> 2.000 adet × 12 TL ek navlun = <strong>24.000 TL</strong>. Stoksuzluk önlenir ama 5. haftada güvenlik stoğunun altına inilir.</li>
  <li><strong>Seçenek B (yerel tedarikçi):</strong> 3.000 adet × 6 TL fiyat farkı = <strong>18.000 TL</strong>. Güvenlik stoğu korunur; ancak yeni tedarikçinin kalite ve teslim riski değerlendirilmelidir.</li>
</ul>
<p>Dijital ikizin değeri bu hesabı tek ürün için değil, aynı anda binlerce ürün, onlarca depo ve tedarikçi için dakikalar içinde yapabilmesindedir. Ayrıca talepteki belirsizliği (örneğin ±%15) hesaba katarak her seçeneğin stoksuzluk olasılığını da gösterebilir.</p>
<div class="callout"><h4>Sık yapılan hatalar</h4><ul>
  <li>Doğrudan 4. seviyeyi (otonom) hedeflemek; betimleyici seviyedeki veri sorunları çözülmeden üst seviyeler güvenilir olmaz.</li>
  <li>İkizi kurup karar süreçlerine bağlamamak: Haftalık S&amp;OP (Satış ve Operasyon Planlama) toplantısında senaryolar konuşulmuyorsa ikiz pahalı bir gösterge panelinden ibarettir.</li>
  <li>Modelin varsayımlarını (tedarik süreleri, kapasiteler) güncellememek; zamanla ikiz gerçeklikten kopar.</li>
</ul></div>`
        }
      ],
      quiz: [
        {
          s: 1,
          q: "Bir 3D fabrika modelinin dijital ikiz sayılabilmesi için olmazsa olmaz koşul nedir?",
          options: ["Yüksek çözünürlüklü 3D grafikler", "Fiziksel sistemden düzenli (ideal olarak canlı) veri alıp bu veriyle sürekli güncellenmesi", "Bulutta barındırılması", "Sanal gerçeklik gözlüğüyle gezilebilmesi"],
          answer: 1,
          explain: "Dijital ikizi sıradan bir modelden ayıran şey görüntü kalitesi değil, gerçek dünyayla veri bağlantısıdır. Grafik, bulut veya VR yalnızca sunum ve altyapı tercihleridir."
        },
        {
          s: 2,
          q: "“Ya bir parçanın tedariki 2 hafta gecikirse tüm filoda ne olur?” sorusu hangi analiz türüne örnektir?",
          options: ["Kök neden analizi", "Görev madenciliği", "Kapsam 3 hesabı", "What-if (senaryo) analizi"],
          answer: 3,
          explain: "What-if analizi henüz olmamış bir değişikliğin etkisini simüle eder. Kök neden analizi ise geçmişte olmuş bir sorunun nedenini arar; yönü tam terstir."
        },
        {
          s: 4,
          q: "Dijital ikiz “bu gidişle 5. haftada stoksuzluk yaşanacak” uyarısı veriyor ama hangi aksiyonun alınması gerektiğini önermiyor. Bu ikiz hangi olgunluk seviyesindedir?",
          options: ["Otonom", "Kuralcı (Prescriptive)", "Öngörücü (Predictive)", "Betimleyici (Descriptive)"],
          answer: 2,
          explain: "Gelecekte ne olacağını tahmin eden ama ne yapılacağını önermeyen ikiz öngörücü seviyededir. Seçenekleri ve maliyetlerini önerseydi kuralcı, aksiyonu kendisi alsaydı otonom olurdu."
        },
        {
          s: 4,
          q: "Temsili senaryoda haftalık talep 2.000 adet, eldeki stok 9.000 adet ve 3. hafta sonunda gelecek 8.000 adetlik sevkiyat 2 hafta gecikiyor. Hiçbir önlem alınmazsa ilk kez karşılanamayan talep hangi haftada oluşur?",
          options: ["5. hafta", "3. hafta", "4. hafta", "6. hafta"],
          answer: 0,
          explain: "Stok her hafta 2.000 azalır: 7.000, 5.000, 3.000, 1.000. 4. hafta sonunda 1.000 adet kalır ve güvenlik stoğunun altına inilir; 5. haftadaki 2.000 adetlik talebin 1.000 adedi karşılanamaz."
        },
        {
          s: 3,
          q: "Yeni kiralanan bir deponun raf yerleşimini yalnızca bir kez belirlemeniz gerekiyor. Hangi yaklaşım daha mantıklıdır?",
          options: ["Kapsamlı bir dijital ikiz yatırımı yapmak", "Tek seferlik bir simülasyon veya yerleşim analizi yaptırmak", "Ajan tabanlı bir YZ sistemi kurmak", "Görev madenciliği başlatmak"],
          answer: 1,
          explain: "İkinci altın kriter: Dinamik ve tekrarlayan karmaşıklık yoksa sürekli bakım isteyen bir dijital ikizin maliyeti geri dönmez. Tek seferlik soru için tek seferlik analiz yeterlidir."
        }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: 4,
      title: "Sürdürülebilirlik (ESG) ve Kurumsal Üretken Yapay Zeka",
      short: "ESG ve Kurumsal GenAI",
      desc: "Kapsam 1-2-3 emisyonlarında YZ çözümleri, Türkiye ve AB düzenlemeleri, güvenli kurumsal GenAI mimarisi.",
      sections: [
        {
          title: "Üç Kapsamda Emisyon Yönetimi",
          html: `
<div class="callout info"><h4>Bu modülde öğrenecekleriniz</h4><ul>
  <li>Sera Gazı Protokolü'ne (GHG Protocol) göre Kapsam 1, 2 ve 3 emisyonlarını doğru sınıflandırmak.</li>
  <li>SKDM (CBAM), AB raporlama talepleri ve Türkiye'deki iklim düzenlemelerinin tedarik zincirine etkisini genel hatlarıyla açıklamak.</li>
  <li>Kapsam 3 için tedarikçi verisi toplama sürecini planlamak.</li>
  <li>Güvenli kurumsal GenAI için dağıtım modeli, RAG ve ince ayar (fine-tuning) arasındaki farkı ayırt etmek.</li>
</ul></div>
<p class="intro">İklim hedefleri artık yalnızca bir itibar meselesi değil; giderek daha fazla kredi bulabilme, ihracat yapabilme ve büyük müşterilerin tedarikçi listesinde kalabilme şartına dönüşüyor.</p>
<p>Emisyonlar, uluslararası kabul gören <strong>Sera Gazı Protokolü (GHG Protocol)</strong> çerçevesinde üç kapsamda sınıflandırılır:</p>
<div class="tbl-wrap"><table>
  <thead><tr><th>Kapsam</th><th>Ne Kapsar?</th><th>YZ Çözümü</th></tr></thead>
  <tbody>
    <tr><th>Kapsam 1<br><span class="muted" style="font-weight:500">Doğrudan Emisyonlar</span></th><td>Şirketin sahip olduğu veya kontrol ettiği kaynaklardan çıkan emisyonlar: kendi kamyon filosu, kazanlar, jeneratörler, üretim proses emisyonları ve soğuk zincirde soğutucu gaz kaçakları.</td><td>Kendi filonuzda rota optimizasyonu ile boş kilometreleri ve yakıt tüketimini azaltmak; soğutma ekipmanlarında kaçak tespiti.</td></tr>
    <tr><th>Kapsam 2<br><span class="muted" style="font-weight:500">Satın Alınan Enerji</span></th><td>Fabrika, depo ve ofislerin satın aldığı elektrik, buhar, ısıtma ve soğutmadan kaynaklanan dolaylı emisyonlar.</td><td>Akıllı sayaç verilerini hava durumu tahminleri ve elektrik tarife saatleriyle birleştirip ısıtma, soğutma ve aydınlatma sistemlerini optimize etmek.</td></tr>
    <tr><th>Kapsam 3<br><span class="muted" style="font-weight:500">Değer Zinciri</span></th><td>Satın alınan ham madde ve hizmetlerden, dış kaynaklı nakliyeye (3PL), çalışanların iş seyahatlerinden ürünün kullanımına ve ömrünün sonuna kadar tüm dolaylı emisyonlar. GHG Protokolü bunu 15 kategoriye ayırır. Çoğu sektörde toplamın en büyük ve ölçmesi en zor kısmıdır.</td><td>Tedarikçi belgelerinden veriyi otomatik çıkarmak, harcama verisinden emisyon tahmini yapmak; tarım tedarikçilerinde drone ve uydu görüntüleriyle hassas sulama ve gübreleme; malzeme israfını azaltan öngörücü planlama.</td></tr>
  </tbody>
</table></div>
<div class="callout"><h4>Sık karıştırılan nokta</h4><p>Nakliyenizi bir lojistik firmasına (3PL) yaptırıyorsanız, o kamyonların emisyonu sizin Kapsam 1'iniz değil, Kapsam 3'ünüzdür (taşıma ve dağıtım kategorileri). Rota optimizasyonu bu durumda Kapsam 3'ü düşürür ve 3PL ile ortak çalışma gerektirir.</p></div>
<div class="callout ok"><h4>Sahadan bir sonuç nasıl okunmalı?</h4><p>Kamuya açık uygulama örneklerinde YZ destekli bina enerji yönetimiyle anlamlı elektrik tasarrufları raporlanmaktadır (Kapsam 2). Ancak tasarruf oranı binanın başlangıç verimliliğine, iklime ve ölçüm yöntemine çok bağlıdır. Kendi tesisiniz için hava koşullarına göre düzeltilmiş "önce / sonra" ölçümü yapmadan bir sağlayıcının yüzde iddiasını hedef olarak benimsemeyin.</p></div>
<p class="muted" style="font-size:.9rem">Terim notu: <strong>Karbon nötr</strong> genellikle kalan emisyonların dengeleme (offset) ile sıfırlanmasını ifade eder. <strong>Net sıfır (Net Zero)</strong> ise bilim temelli hedeflerle emisyonların derin biçimde azaltılmasını ve yalnızca kalan küçük kısmın giderilmesini öngören daha iddialı bir hedeftir. İkisi aynı şey değildir.</p>`
        },
        {
          title: "Gizlilik ve Halüsinasyon Engeli",
          html: `
<p class="intro">Şirketin gizli tedarikçi sözleşmelerini ve emisyon verilerini halka açık, ücretsiz yapay zeka sohbet botlarına yüklemek ciddi bir veri güvenliği riskidir ve çoğu şirket politikasının açık ihlalidir. Bazı ücretsiz sürümler, girilen verileri model geliştirmek için kullanabilir.</p>
<p>Üstelik dil modelleri, bilmedikleri veya eğitim verisinde yanlış temsil edilen bir konuda kendinden emin bir dille gerçek dışı bilgi üretebilir (<strong>Halüsinasyon</strong>). Uydurma bir yönetmelik maddesi, olmayan bir emisyon faktörü veya yanlış bir rakam; denetçilerin, müşterilerin ve yatırımcıların incelediği ESG raporlarında yaptırıma, sözleşme kaybına ve "yeşil aklama" (greenwashing) suçlamalarına yol açabilir.</p>
<div class="callout"><h4>İki risk, tek soru</h4><p>"Verimiz nereye gidiyor?" ve "Bu cevabın kaynağı ne?" sorularına net cevap veremeyen hiçbir üretken YZ çözümü ESG raporlamasında kullanılmamalıdır.</p></div>
<h3>Pazartesi sabahı yapılacaklar</h3>
<ul>
  <li>Hangi YZ araçlarının hangi veri sınıfıyla (genel, iç, gizli) kullanılabileceğini gösteren tek sayfalık bir kullanım politikası yayınlayın.</li>
  <li>Ekibe kurumsal sözleşmeli (verinin model eğitiminde kullanılmadığı) bir araç sağlayın; yasak tek başına işe yaramaz, insanlar kontrolsüz araçlara kayar.</li>
  <li>Rapora girecek her YZ çıktısı için "kaynağı kontrol edildi" onayını bir insanın vermesini zorunlu kılın.</li>
</ul>`
        },
        {
          title: "Güvenli Kurumsal Mimari: Dağıtım, RAG ve İnce Ayar",
          html: `
<p class="intro">Güvenli kurumsal GenAI üç ayrı soruya verilen cevaplardan oluşur: <em>Model nerede çalışıyor ve verimiz nereye gidiyor?</em> <em>Model neye dayanarak cevap veriyor?</em> <em>Model bizim işimize ne kadar uzmanlaşmış?</em> Bu üç soru sık karıştırılır.</p>
<h3>1. Güvenli Dağıtım: Verinin sınırı</h3>
<p>Veri gizliliğini asıl belirleyen, modelin nasıl çalıştırıldığıdır: verinin eğitimde kullanılmayacağını taahhüt eden kurumsal sözleşmeli bulut hizmeti, şirkete özel bulut ortamı veya şirketin kendi sunucularında (on-premise) çalışan açık kaynak bir model. Erişim yetkileri, kayıt tutma (loglama) ve veri saklama süresi de bu katmanda belirlenir.</p>
<h3>2. RAG (Retrieval-Augmented Generation, Bilgi Getirme Destekli Üretim)</h3>
<p>Modelin bilgisini güncel tutmak için onu sürekli yeniden eğitmek pahalıdır. RAG tekniğinde model, soruyu yanıtlamadan önce yetkili belge havuzunda (iç prosedürler, tedarikçi sözleşmeleri, güncel mevzuat metinleri, emisyon faktörü veri tabanları) ilgili parçaları arar, cevabını bu parçalara dayandırır ve hangi belgenin hangi bölümünü kullandığını <strong>kaynak (referans) olarak gösterir</strong>. RAG halüsinasyonu belirgin biçimde azaltır ama sıfırlamaz: Yanlış parça getirilebilir veya model kaynağı yanlış özetleyebilir. Bu yüzden referansın gerçekten var olduğunu ve söyleneni desteklediğini kontrol etmek gerekir.</p>
<svg viewBox="0 0 700 150" role="img" aria-label="RAG akışı: Soru, kaynak tarama, kaynağa dayalı yanıt, referanslı yanıt" style="margin:24px 0;display:block">
  <g font-family="Inter, sans-serif" font-size="13" font-weight="600" fill="var(--ink)" text-anchor="middle">
    <rect x="4" y="45" width="140" height="60" rx="12" fill="var(--bg-soft)" stroke="var(--line)"/><text x="74" y="80">Kullanıcı sorusu</text>
    <rect x="184" y="45" width="150" height="60" rx="12" fill="var(--accent-soft)" stroke="var(--accent)"/><text x="259" y="72">Yetkili kaynaklarda</text><text x="259" y="90">ilgili parçaları bul</text>
    <rect x="374" y="45" width="140" height="60" rx="12" fill="var(--sun-soft)" stroke="var(--sun)"/><text x="444" y="72">Yanıtı kaynağa</text><text x="444" y="90">dayandır</text>
    <rect x="554" y="45" width="142" height="60" rx="12" fill="var(--ok-soft)" stroke="var(--ok)"/><text x="625" y="72">Referanslı</text><text x="625" y="90">yanıt</text>
  </g>
  <g stroke="var(--muted)" stroke-width="2" fill="none"><path d="M146 75h34M336 75h34M516 75h34"/></g>
  <g fill="var(--muted)"><path d="M180 70l8 5-8 5zM370 70l8 5-8 5zM550 70l8 5-8 5z"/></g>
</svg>
<h3>3. İnce Ayar (Fine-Tuning)</h3>
<p>Sıfırdan model üretmek yerine hazır bir dil modeli alınır ve şirketin örnek verileriyle (ör. geçmiş rapor formatları, iç terminoloji, doğru yazılmış tedarikçi yazışmaları) ek eğitimden geçirilir. İnce ayar modelin <em>davranışını, üslubunu ve format becerisini</em> değiştirir; ona güncel bilgi yüklemenin en iyi yolu değildir. İnce ayar kendiliğinden veri gizliliği sağlamaz: Gizlilik, ince ayarın ve modelin hangi ortamda yapıldığına bağlıdır (1. katman).</p>
<div class="tbl-wrap"><table>
  <thead><tr><th>Kriter</th><th>RAG</th><th>İnce Ayar (Fine-Tuning)</th></tr></thead>
  <tbody>
    <tr><th>Ne zaman tercih edilir?</th><td>Bilgi sık değişiyorsa ve cevabın kaynağının gösterilmesi gerekiyorsa (mevzuat, sözleşme, prosedür).</td><td>Belirli bir üslup, format veya dar bir görevde tutarlı davranış gerekiyorsa (ör. sabit rapor şablonu, belge sınıflandırma).</td></tr>
    <tr><th>Bilgiyi güncellemek</th><td>Kolay: Belge havuzuna yeni belgeyi eklemek yeterli.</td><td>Zor: Yeni veriyle yeniden eğitim gerekir.</td></tr>
    <tr><th>Kaynak gösterme</th><td>Doğal olarak destekler.</td><td>Desteklemez; model bilgiyi "içselleştirir".</td></tr>
    <tr><th>Halüsinasyon riski</th><td>Azaltır, ancak kaynak kontrolü yine gerekir.</td><td>Tek başına azaltmaz; model bilmediği konuda yine uydurabilir.</td></tr>
    <tr><th>Başlangıç maliyeti ve uzmanlık</th><td>Orta: Belge hazırlığı, arama altyapısı ve yetkilendirme.</td><td>Orta-yüksek: Etiketli örnek veri, eğitim ve değerlendirme.</td></tr>
  </tbody>
</table></div>
<div class="callout info"><h4>Kural olarak</h4><p>Tedarik zinciri ve ESG kullanımlarının çoğunda önce güvenli dağıtım + RAG ile başlayın. İnce ayarı, RAG'in çözemediği belirgin bir üslup veya görev ihtiyacı ortaya çıkarsa ekleyin. İki teknik birbirinin alternatifi değil, birlikte de kullanılabilir.</p></div>`
        },
        {
          title: "Türkiye ve AB Bağlamı: SKDM, Tedarikçi Veri Talepleri ve Kapsam 3",
          html: `
<p class="intro">AB'ye ihracat yapan veya AB'li büyük şirketlere tedarik sağlayan Türk şirketleri için emisyon verisi artık bir "güzel olur" değil, ticari bir gereklilik haline geliyor. Aşağıdaki çerçeve geneldir; düzenlemelerin takvimi ve eşikleri sık güncellendiği için ayrıntıları her zaman resmi kaynaklardan ve uzmanlardan doğrulayın.</p>
<h3>AB Sınırda Karbon Düzenleme Mekanizması (SKDM / CBAM)</h3>
<ul>
  <li>AB'ye ithal edilen demir-çelik, alüminyum, çimento, gübre, hidrojen ve elektrik gibi karbon yoğun ürünlerin <strong>gömülü (embedded) emisyonlarını</strong> kapsar.</li>
  <li>Ekim 2023'te başlayan geçiş döneminde yalnızca raporlama yapıldı; 2026'dan itibaren kesin döneme geçildi ve AB'li ithalatçılar gömülü emisyonlar için mali yükümlülükle karşı karşıya. AB, 2025'te mekanizmayı sadeleştiren değişiklikler (ör. küçük ithalatçılar için eşikler, sertifika takvimi) kabul etti.</li>
  <li>Pratik etkisi: AB'li alıcınız sizden <strong>ürün ve tesis bazında, doğrulanabilir</strong> emisyon verisi isteyecektir. Veri veremezseniz varsayılan (genellikle daha yüksek) değerler kullanılabilir; bu da ürününüzü alıcı için pahalılaştırır.</li>
</ul>
<h3>AB raporlama düzenlemeleri ve müşteri talepleri</h3>
<p>AB'nin Kurumsal Sürdürülebilirlik Raporlama Direktifi (CSRD), kapsamdaki şirketlerden değer zinciri emisyonları dahil kapsamlı sürdürülebilirlik raporu ister. 2025'teki "Omnibus" sadeleştirme paketiyle kapsam daraltıldı ve takvim ertelendi; ancak büyük AB'li müşterilerin kendi Kapsam 3 hedefleri için tedarikçilerden veri isteme eğilimi sürüyor. Tedarikçi anketleri, emisyon azaltım hedefi talepleri ve sözleşmelere eklenen veri maddeleri bunun somut yansımalarıdır.</p>
<h3>Türkiye tarafı</h3>
<p>Türkiye'de 2025 yılında yürürlüğe giren <strong>İklim Kanunu</strong>, ulusal bir emisyon ticaret sistemi (ETS) kurulması için yasal zemin oluşturur ve sanayide izleme, raporlama ve doğrulama yükümlülüklerini güçlendirir. Ayrıca Kamu Gözetimi Kurumu'nun yayımladığı <strong>Türkiye Sürdürülebilirlik Raporlama Standartları (TSRS)</strong>, belirli büyüklükteki şirketler için iklimle ilgili açıklamaları zorunlu kılar. Hangi yükümlülüğün şirketinize ne zaman uygulanacağını hukuk ve sürdürülebilirlik danışmanlarınızla netleştirin.</p>
<h3>Uygulama: Kapsam 3 tedarikçi verisi toplama</h3>
<ol>
  <li><strong>Sıcak nokta analizi:</strong> Satın alma harcamalarınızı kategori bazında, harcama bazlı emisyon faktörleriyle (spend-based) kabaca tahmin edin. Bu yöntem hızlıdır ama kaba bir yaklaşıktır.</li>
  <li><strong>Önceliklendirme:</strong> Emisyonun büyük kısmını oluşturan tedarikçi ve kategorileri seçin (genellikle tedarikçilerin küçük bir kısmı emisyonun büyük kısmını oluşturur).</li>
  <li><strong>Standart veri talebi:</strong> Öncelikli tedarikçilere tek tip bir şablon gönderin: ürün veya tesis bazında enerji tüketimi, yakıt türü, üretim miktarı, varsa doğrulanmış ürün karbon ayak izi.</li>
  <li><strong>Veri kalitesini işaretleyin:</strong> Her veri noktasını kalite seviyesine göre etiketleyin: tedarikçiye özel birincil veri en iyisi, sektör ortalaması orta, harcama bazlı tahmin en zayıfıdır. Raporda hangi oranın hangi kaliteyle hesaplandığını gösterin.</li>
  <li><strong>YZ desteği:</strong> Tedarikçilerden gelen PDF, fatura ve sertifikalardan veriyi üretken YZ ile çıkarın; anormal değerleri (ör. geçen yıla göre %60 düşüş) otomatik işaretleyin. Son kontrolü insan yapar.</li>
  <li><strong>Yıllık iyileştirme:</strong> Her yıl birincil veri oranını artırmayı hedefleyin ve tedarikçileri azaltım projelerine dahil edin.</li>
</ol>
<div class="callout"><h4>Sık yapılan hatalar</h4><ul>
  <li>Tüm tedarikçilere aynı anda uzun bir anket göndermek; cevap oranı düşük, veri kalitesi zayıf olur.</li>
  <li>SKDM'yi yalnızca ihracat departmanının konusu sanmak; veri üretimde, enerjide ve satın almada doğar.</li>
  <li>Harcama bazlı tahminleri gerçek ölçüm gibi raporlamak.</li>
</ul></div>`
        }
      ],
      quiz: [
        {
          s: 1,
          q: "Fabrika ve depoların satın aldığı elektrikten kaynaklanan emisyonlar hangi kapsama girer?",
          options: ["Kapsam 1", "Kapsam 3", "Kapsam 2", "Hiçbir kapsama girmez"],
          answer: 2,
          explain: "Kapsam 2, satın alınan elektrik, buhar, ısıtma ve soğutmadan kaynaklanan dolaylı emisyonlardır. Emisyon santralde oluşur ama tüketimin sorumlusu sizsiniz."
        },
        {
          s: 1,
          q: "Şirketiniz tüm nakliyesini bir lojistik firmasına (3PL) yaptırıyor. 3PL'in kamyonlarından çıkan emisyonlar sizin envanterinizde nasıl sınıflandırılır?",
          options: [
            "Kapsam 1, çünkü taşınan yük bizim.",
            "Kapsam 3, değer zinciri kapsamındaki taşıma ve dağıtım kategorilerinde.",
            "Kapsam 2, çünkü hizmet satın alıyoruz.",
            "Raporlanmaz, çünkü araçlar bizim değil."
          ],
          answer: 1,
          explain: "Kapsam 1 yalnızca sahip olduğunuz veya kontrol ettiğiniz kaynakları içerir. Dış kaynaklı taşımacılık Kapsam 3'tür; azaltmak için 3PL ile birlikte çalışmanız gerekir."
        },
        {
          s: 3,
          q: "Sürdürülebilirlik ekibi, her ay güncellenen mevzuat ve tedarikçi sözleşmeleri hakkında soru cevaplayan bir asistan istiyor; her cevabın hangi belgenin hangi bölümüne dayandığını görmek zorunlu. En uygun yaklaşım hangisidir?",
          options: [
            "Güvenli kurumsal ortamda çalışan, yetkili belge havuzuna bağlı bir RAG çözümü",
            "Modeli her ay yeni belgelerle yeniden ince ayardan (fine-tuning) geçirmek",
            "Halka açık ücretsiz bir sohbet botuna belgeleri yüklemek",
            "Daha büyük bir model seçip kaynak istemeden kullanmak"
          ],
          answer: 0,
          explain: "Sık değişen bilgi ve kaynak gösterme ihtiyacı RAG'in güçlü olduğu alandır: Yeni belge havuza eklenir, yeniden eğitim gerekmez. İnce ayar kaynak göstermez; ücretsiz bot ise gizlilik riski taşır."
        },
        {
          s: 2,
          q: "Bir GenAI asistanı SKDM raporu taslağında “yönetmeliğin ilgili maddesine göre” diyerek bir referans veriyor; kontrol edildiğinde bu maddenin belgede olmadığı görülüyor. Bu durum nedir ve ne yapılmalıdır?",
          options: [
            "Veri sızıntısıdır; olay BT güvenliğine bildirilmelidir.",
            "Model kaymasıdır; model hemen yeniden eğitilmelidir.",
            "Normaldir; asistan kaynak gösterdiği için içerik doğru kabul edilebilir.",
            "Halüsinasyondur; her referans kaynağında doğrulanmalı ve insan onayı olmadan rapora girmemelidir."
          ],
          answer: 3,
          explain: "Kendinden emin ama gerçek dışı içerik üretmek halüsinasyondur. Kaynak gösterilmesi doğruluğun garantisi değildir; RAG bile yanlış parça getirebilir. Raporlamada insan doğrulaması zorunlu olmalıdır."
        },
        {
          s: 4,
          q: "AB'ye çelik ürün ihraç eden bir Türk üreticisinden, SKDM (CBAM) kapsamında AB'li alıcısının en çok ihtiyaç duyacağı veri hangisidir?",
          options: [
            "Yalnızca şirketin toplam yıllık karbon ayak izi (kurumsal tek rakam)",
            "İhraç edilen ürünlere gömülü emisyonlar ve bunların doğrulanabilir hesaplama verisi",
            "Şirketin karbon nötr sertifikası olması yeterlidir",
            "Yalnızca tedarikçilerin Kapsam 3 verileri"
          ],
          answer: 1,
          explain: "SKDM ürün bazında gömülü emisyonlara bakar; kurumsal toplam veya dengeleme (offset) ile alınmış karbon nötr iddiası bunun yerini tutmaz. Veri verilemezse varsayılan değerler kullanılabilir ve ürün alıcı için pahalılaşır."
        }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: 5,
      title: "Adım Adım Stratejik Yol Haritası Kurgulamak",
      short: "Stratejik Yol Haritası",
      desc: "İş ihtiyacından SMART hedefe, puanlama çalıştayından değer-karmaşıklık matrisine ve çözümlü bir örneğe.",
      sections: [
        {
          title: "Adım 1–2: İş İhtiyacı ve SMART Hedefler",
          html: `
<div class="callout info"><h4>Bu modülde öğrenecekleriniz</h4><ul>
  <li>Bir iş ihtiyacını "hareketsizlik maliyeti" ile birlikte, ölçülebilir biçimde yazmak.</li>
  <li>Belirsiz bir hedefi SMART hedefe dönüştürmek.</li>
  <li>Aday projeleri değer ve karmaşıklık boyutlarında çapraz fonksiyonlu bir ekiple puanlamak.</li>
  <li>Puanları değer-karmaşıklık matrisine yerleştirip sıralama ve fazlama kararı vermek.</li>
</ul></div>
<p class="intro">Başarılı dönüşümler teknoloji seçimiyle değil, iş probleminin kristal netliğinde tanımlanmasıyla başlar. Yol haritası 5 ardışık adımda inşa edilir.</p>
<h3>Adım 1: İş İhtiyacını ve "Hareketsizlik Maliyetini" Yazmak</h3>
<p>Yuvarlak ifadeler yasaktır. Hareketsizlik maliyeti (Cost of Inaction), hiçbir şey yapmazsanız her ay veya her yıl kaybetmeye devam edeceğiniz tutardır; yatırım kararının asıl karşılaştırma noktası budur.</p>
<div class="compare">
  <div class="no"><b>Yanlış</b>"Depo süreçlerimizi dijitalleştirmek istiyoruz."</div>
  <div class="yes"><b>Doğru</b>"Stok sayım hataları nedeniyle acil siparişlerin %18'i iptal ediliyor; bu durum yıllık X TL ciro kaybına ve büyük perakende müşterilerimizin tedarikçi puanımızı düşürmesine yol açıyor." (oran örnektir)</div>
</div>
<h3>Adım 2: SMART Hedeflere Dönüştürmek</h3>
<p>SMART, İngilizcedeki beş kriterin baş harflerinden oluşur. Türkçe karşılıklarının baş harfleri <strong>B-Ö-U-S-Z</strong> olduğu için Türkçede bir kelime oluşturmaz; kriterleri tek tek kontrol etmek yeterlidir:</p>
<div class="tbl-wrap"><table>
  <thead><tr><th>Harf</th><th>İngilizce</th><th>Türkçe</th><th>Kontrol sorusu</th></tr></thead>
  <tbody>
    <tr><th>S</th><td>Specific</td><td><strong>B</strong>elirli</td><td>Hangi süreç, hangi ürün grubu, hangi depo?</td></tr>
    <tr><th>M</th><td>Measurable</td><td><strong>Ö</strong>lçülebilir</td><td>Hangi metrik? Başlangıç değeri ve hedef değeri ne?</td></tr>
    <tr><th>A</th><td>Achievable / Attainable</td><td><strong>U</strong>laşılabilir</td><td>Elimizdeki bütçe, veri ve ekiple gerçekçi mi?</td></tr>
    <tr><th>R</th><td>Relevant / Result-oriented</td><td><strong>S</strong>onuç odaklı</td><td>Şirketin bir iş sonucuna (ciro, maliyet, servis seviyesi) bağlı mı?</td></tr>
    <tr><th>T</th><td>Time-bound</td><td><strong>Z</strong>aman sınırlı</td><td>Hangi tarihe kadar?</td></tr>
  </tbody>
</table></div>
<p class="muted" style="font-size:.9rem">Not: R harfi çoğu kaynakta "Relevant" (ilgili, anlamlı) olarak geçer; bu derste kullanılan "Result-oriented" (sonuç odaklı) yaygın bir varyanttır. İkisi de hedefin bir iş sonucuna hizmet etmesini ister.</p>
<div class="callout info"><h4>Örnek</h4><p>"Mevcut personel sayısını artırmadan, 2027'nin 2. çeyreğine kadar ana depoda stok doğruluğunu %85'ten %98'e çıkarmak ve stok kaynaklı sipariş iptallerini %5'in altına indirmek." (rakamlar örnektir)</p></div>`
        },
        {
          title: "Adım 3: Mümkün Olanın Sanatı",
          html: `
<p class="intro">Bu adımda önce kısıtlamaları bir kenara bırakıp hedefe hizmet edebilecek tüm yapay zeka ve analitik yeteneklerini masaya yatırın; eleme 4. adımda yapılacak.</p>
<p>Bir problemi parçalara bölün ve her parçayı uygun teknolojiyle eşleştirin:</p>
<div class="cards-3">
  <div><b>Kök nedeni bulmak</b>Süreç Madenciliği</div>
  <div><b>Harcamaları sınıflandırıp izlemek</b>YZ Destekli Harcama Analitiği</div>
  <div><b>Gelecekteki ağ değişikliklerini test etmek</b>Dijital İkiz</div>
</div>
<p>Aynı teknolojinin birden fazla departmanın sorununu çözdüğü <strong>ortak sinerji noktalarını</strong> yakalayın. Örneğin satın almada kurulan süreç madenciliği altyapısı ve veri bağlantıları, depo ve finans süreçlerinde de kullanılabilir; ikinci kullanımın maliyeti ilkinden çok daha düşüktür.</p>
<div class="callout info"><h4>Pratik ipucu</h4><p>Her fikir için tek satırlık bir "fikir kartı" yazın: çözdüğü problem, kullanacağı veri, çıktıyı kullanacak kişi ve tahmini etki. Puanlama çalıştayına bu kartlarla gelin.</p></div>`
        },
        {
          title: "Adım 4: Çapraz Fonksiyonlu Puanlama Çalıştayı",
          html: `
<p class="intro">Bu puanlamayı tek başınıza yapmayın; Finans, BT ve Operasyon liderleriyle ortak bir çalıştay düzenleyin. Kusursuz matematiksel kesinlik aramayın; amacınız projeleri birbirine kıyasla konumlandırmaktır.</p>
<p class="muted">(1 = En Düşük, 5 = En Yüksek. 2 ve 4 puanlar ara durumlar için kullanılır.)</p>
<div class="tbl-wrap"><table>
  <thead><tr><th>Boyut</th><th>1 puan</th><th>3 puan</th><th>5 puan</th></tr></thead>
  <tbody>
    <tr><td colspan="4" style="background:var(--ok-soft);font-weight:800;font-family:var(--font-head)">DEĞER BOYUTLARI (yüksek puan = daha değerli)</td></tr>
    <tr><th>Finansal Etki</th><td>İlgili maliyet veya gelir kaleminde &lt;%5 iyileşme</td><td>%5–%10 arası</td><td>&gt;%10</td></tr>
    <tr><th>Operasyonel Etki</th><td>Küçük iyileştirmeler</td><td>Mevcut süreçte ciddi hızlanma</td><td>Kritik bir iş akışını baştan sona dönüştürme</td></tr>
    <tr><th>Stratejik Uyum</th><td>Yalnızca yerel/küçük fayda</td><td>Departman hedeflerine katkı</td><td>Yönetim kurulu hedeflerine doğrudan katkı</td></tr>
    <tr><td colspan="4" style="background:var(--bad-soft);font-weight:800;font-family:var(--font-head)">KARMAŞIKLIK BOYUTLARI (yüksek puan = daha zor)</td></tr>
    <tr><th>Teknik Zorluk</th><td>Basit analitik/otomasyon</td><td>Kendini kanıtlamış hazır (ör. bulut) çözümler</td><td>Özel uzmanlık gerektiren ileri düzey YZ modelleri</td></tr>
    <tr><th>Veri Hazırlığı</th><td>Veri hazır ve temiz</td><td>Veri var ama birleştirme ve temizlik lazım</td><td>Veri hiç yok veya kâğıt üzerinde dağınık</td></tr>
    <tr><th>Uygulama Çabası</th><td>Mevcut iş akışına hemen uyar (&lt;3 ay)</td><td>Orta düzey süreç değişimi (3–6 ay)</td><td>Köklü organizasyonel değişim (&gt;9 ay)</td></tr>
  </tbody>
</table></div>
<h3>Çalıştayı yönetmek için ipuçları</h3>
<ul>
  <li>Her katılımcı önce sessizce kendi puanını versin, sonra puanlar açılsın. Böylece en kıdemli kişinin görüşü herkesi etkilemez.</li>
  <li>Puanlar arasında 2'den fazla fark varsa tartışın: Genellikle farklı varsayımlar vardır (ör. BT veriyi hazır sanıyor, operasyon dağınık olduğunu biliyor).</li>
  <li>Finansal etki puanını, Finans'ın onayladığı bir kaba hesaba bağlayın.</li>
</ul>`
        },
        {
          title: "Adım 5: Değer-Karmaşıklık Matrisi ve Çözümlü Örnek",
          html: `
<p class="intro">Her proje için değer boyutlarının ve karmaşıklık boyutlarının ayrı ayrı ortalamasını alın ve projeyi 4 kutulu matrise yerleştirin. Bu derste kullanılan puanlama aracı şu eşiği uygular: <strong>değer ortalaması 3 veya üzeriyse "yüksek değer"</strong>, <strong>karmaşıklık ortalaması 3'ün altındaysa "düşük karmaşıklık"</strong>.</p>
<div class="matrix">
  <div class="axis-y">Değer →</div>
  <div class="q q-hk"><b>Hızlı Kazanımlar</b><span>Önce başla</span></div>
  <div class="q q-sp"><b>Stratejik Öncelikler</b><span>Fazlara böl &amp; planla</span></div>
  <div class="q q-ik"><b>İvme Kazandırıcılar</b><span>Özgüven için kolay işler</span></div>
  <div class="q q-si"><b>Soru İşaretleri</b><span>Önceliğini düşür / iptal et</span></div>
  <div class="axis-x">Karmaşıklık →</div>
</div>
<h3>Çözümlü örnek: Dört aday proje (temsili)</h3>
<p>Bir dağıtım şirketinin çalıştayında dört aday proje puanlanmış olsun:</p>
<div class="tbl-wrap"><table>
  <thead><tr><th>Aday proje</th><th>Finansal</th><th>Operasyonel</th><th>Stratejik</th><th>Değer ort.</th><th>Teknik</th><th>Veri</th><th>Uygulama</th><th>Karmaşıklık ort.</th><th>Sonuç</th></tr></thead>
  <tbody>
    <tr><th>P1: YZ ile döngüsel sayım önceliklendirme (hangi raf bugün sayılmalı?)</th><td>4</td><td>4</td><td>3</td><td><strong>3,67</strong></td><td>2</td><td>2</td><td>2</td><td><strong>2,00</strong></td><td>Hızlı Kazanım</td></tr>
    <tr><th>P2: Uçtan uca tedarik ağı dijital ikizi</th><td>5</td><td>4</td><td>5</td><td><strong>4,67</strong></td><td>5</td><td>4</td><td>4</td><td><strong>4,33</strong></td><td>Stratejik Öncelik</td></tr>
    <tr><th>P3: Satın alma e-postalarını özetleyen GenAI asistanı</th><td>2</td><td>3</td><td>2</td><td><strong>2,33</strong></td><td>2</td><td>1</td><td>2</td><td><strong>1,67</strong></td><td>İvme Kazandırıcı</td></tr>
    <tr><th>P4: Drone ile depo envanter sayımı (tek depo, düşük raf)</th><td>2</td><td>3</td><td>2</td><td><strong>2,33</strong></td><td>4</td><td>3</td><td>4</td><td><strong>3,67</strong></td><td>Soru İşareti</td></tr>
  </tbody>
</table></div>
<h3>Bu tablodan çıkan yol haritası</h3>
<ol>
  <li><strong>0–6 ay:</strong> P1 ile başlayın. Stok doğruluğu hedefine doğrudan hizmet eder ve sonuçları hızla ölçülebilir. Paralelde P3'ü düşük bütçeli bir ivme projesi olarak devreye alın; ekip GenAI ile güvenli çalışmayı öğrenir.</li>
  <li><strong>6–18 ay:</strong> P2'yi fazlara bölün: önce kontrol kulesi ile görünürlük (betimleyici), sonra kritik ürün grupları için senaryo analizi. P1'de temizlenen stok verisi P2'nin veri karmaşıklığını düşürür; bu bir sinerji noktasıdır.</li>
  <li><strong>Bekleme listesi:</strong> P4'ü şimdilik rafa kaldırın. Depo yüksek raflı bir yapıya geçerse veya sayım maliyeti büyürse yeniden puanlayın.</li>
</ol>
<div class="callout"><h4>Sık yapılan hatalar</h4><ul>
  <li><strong>Eşik sınırındaki projeleri kesin sanmak.</strong> Değer ortalaması 3,0 ile 2,9 arasındaki fark puanlama belirsizliğinden küçüktür; sınırdaki projeleri tartışarak karara bağlayın.</li>
  <li><strong>Yalnızca Hızlı Kazanımlarla yetinmek.</strong> Rekabet avantajı genellikle Stratejik Önceliklerden gelir; onları fazlara bölerek mutlaka yol haritasına alın.</li>
  <li><strong>Puanlamayı bir kez yapıp bırakmak.</strong> Veri hazırlığı iyileştikçe ve iş öncelikleri değiştikçe matrisi her çeyrek güncelleyin.</li>
</ul></div>`
        },
        {
          title: "Uygulama: Kendi Projenizi Puanlayın",
          html: `
<p class="intro">Şimdi sıra sizde. Masanızdaki gerçek bir aday projeyi düşünün ve 4. adımdaki ölçeğe göre puanlayın.</p>
<ol>
  <li>Projenin iş ihtiyacını ve hareketsizlik maliyetini tek cümleyle yazın.</li>
  <li>Altı boyutun her birine 1–5 arası puan verin; emin olmadığınız boyutu not edin.</li>
  <li>Sonucu not edin ve çalıştayda Finans, BT ve Operasyon'un puanlarıyla karşılaştırın.</li>
</ol>
<h3>Kendi projenizi puanlayın</h3>
<p>Aşağıdaki kaydırıcılarla bir aday projeyi puanlayın; matris üzerindeki konumu anında güncellenir. Çözümlü örnekteki P1'in puanlarını (4-4-3 / 2-2-2) girerek aracı deneyebilirsiniz.</p>
<div data-widget="scorer"></div>`
        }
      ],
      quiz: [
        {
          s: 1,
          q: "Hangisi doğru yazılmış bir iş ihtiyacı ifadesidir?",
          options: [
            "Depo süreçlerimizi dijitalleştirmek istiyoruz.",
            "Yapay zekayı her alanda kullanmalıyız.",
            "Stok sayım hataları nedeniyle acil siparişlerin %18'i iptal ediliyor; bu yıllık X TL ciro kaybına yol açıyor.",
            "Rakiplerimiz gibi modern olmalıyız."
          ],
          answer: 2,
          explain: "Doğru ifade sorunu, ölçülebilir etkisini ve hareketsizlik maliyetini açıkça yazar. Diğerleri bir çözüm veya niyet beyanıdır; neyin ne kadar iyileşeceğini söylemez."
        },
        {
          s: 4,
          q: "Yüksek değerli ve düşük karmaşıklıklı bir proje matriste nereye yerleşir?",
          options: ["Hızlı Kazanımlar", "Stratejik Öncelikler", "İvme Kazandırıcılar", "Soru İşaretleri"],
          answer: 0,
          explain: "Yüksek değer + düşük karmaşıklık = Hızlı Kazanımlar. Yol haritasına bunlarla başlanır; hem değer üretir hem de büyük projeler için güven ve bütçe kazandırır."
        },
        {
          s: 3,
          q: "Verinin hiç olmadığı veya kâğıt üzerinde dağınık olduğu bir proje 'Veri Hazırlığı' boyutunda kaç puan alır?",
          options: ["1 puan", "3 puan", "0 puan", "5 puan"],
          answer: 3,
          explain: "Karmaşıklık boyutlarında yüksek puan daha zor demektir. Verinin hiç olmaması en zor durumdur, bu yüzden 5 puan alır. Değer boyutlarındaki 'yüksek = iyi' mantığıyla karıştırmayın."
        },
        {
          s: 5,
          q: "Bir proje değer boyutlarında 4, 3, 3; karmaşıklık boyutlarında 4, 3, 2 puan aldı. Puanlama aracının kuralına göre (değer ortalaması ≥ 3 yüksek, karmaşıklık ortalaması < 3 düşük) proje nereye düşer?",
          options: ["Hızlı Kazanımlar", "Stratejik Öncelikler", "İvme Kazandırıcılar", "Soru İşaretleri"],
          answer: 1,
          explain: "Değer ortalaması 3,33 (yüksek), karmaşıklık ortalaması tam 3,00'tür; 3'ün altında olmadığı için düşük sayılmaz. Sonuç Stratejik Öncelik olur. Sınırdaki projelerde puanları ekip içinde yeniden tartışmak gerekir."
        },
        {
          s: 1,
          q: "“Tedarikçi performansını önemli ölçüde iyileştirmek” hedefini SMART hale getirmek için en çok eksik olan nedir?",
          options: [
            "Hedefe kullanılacak YZ aracının adını eklemek",
            "Hedefe daha fazla departmanı dahil etmek",
            "Ölçülebilir bir metrik, başlangıç ve hedef değeri ile bir tarih eklemek (ör. tedarikçi OTIF'ini 2027 Q2'ye kadar %82'den %92'ye çıkarmak)",
            "Hedefi daha iddialı kelimelerle yeniden yazmak"
          ],
          answer: 2,
          explain: "Mevcut ifade belirli, ölçülebilir ve zaman sınırlı değildir. Metrik, başlangıç değeri, hedef değer ve tarih eklendiğinde ilerleme izlenebilir hale gelir. Araç adı bir çözümdür, hedef değildir."
        }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: 6,
      title: "Kusursuz Uygulama – Çevik Yönetim, Veri ve ROI",
      short: "Çevik Uygulama, Veri ve ROI",
      desc: "Beş çevik ilke, sağlam veri temeli, dengeli puan kartı, 90 günlük pilot planı ve model izleme.",
      sections: [
        {
          title: "Yapay Zekada Neden Çevik Olmak Zorundayız?",
          html: `
<div class="callout info"><h4>Bu modülde öğrenecekleriniz</h4><ul>
  <li>YZ projelerinde çevik yaklaşımın beş ilkesini sahaya uygulamak.</li>
  <li>Veri kalitesini ölçmek ve veri sahipliğini iş birimlerine dağıtmak.</li>
  <li>Bir YZ projesinin değerini finansal, operasyonel ve stratejik boyutlarda ölçmek; TL bazında basit bir ROI hesabı okumak.</li>
  <li>90 günlük bir pilot planlamak ve canlıdaki bir modelin performans kaybını (model kayması) izlemek.</li>
</ul></div>
<p class="intro">Geleneksel ERP kurulumlarında aylar süren hazırlık yapılır ve belirlenen bir tarihte sistem tek seferde canlıya alınır (big bang geçiş). Yapay zekada bu yöntem genellikle çalışmaz.</p>
<p>Çünkü test ortamında yüksek doğrulukla çalışan bir tahmin algoritması (örneğin %95), gerçek dünyanın kaotik verisiyle karşılaştığında beklenmedik tepkiler verebilir. Ayrıca yapay zeka kullanıldıkça yeni veri üretir, yeni veriyle beslendikçe iyileşir (<strong>Erdemli Döngü / Virtuous Cycle</strong>).</p>
<div class="callout"><h4>Erdemli döngünün tersi de olabilir</h4><p>Stoksuz kalınan haftalarda satış sıfır görünür, ama talep sıfır değildir. Model bu veriyi "talep yok" diye öğrenirse daha az stok önerir, daha çok stoksuzluk yaşanır ve döngü kısır hale gelir. Stoksuzluk dönemlerini işaretlemek ve planlamacı müdahalelerini kayıt altına almak bu yüzden önemlidir.</p></div>
<h3>Sahada Uygulanacak 5 Çevik İlke</h3>
<ol>
  <li><strong>Küçük Başla, Kanıtla, Ölçeklendir:</strong> Süreç madenciliğini aynı anda 10 depoda başlatmayın. Tek bir deponun yalnızca "mal kabul" sürecinde başlatın, değeri kanıtlayın, hataları öğrenip diğer 9 depoya yayın.</li>
  <li><strong>Hızlı Prototipleme (Proof of Concept, PoC):</strong> Tüm şirket verisinin yıllarca temizlenmesini beklemeyin. Örneğin satın alma verisinin yalnızca %15'lik temiz bir kısmını alıp en büyük tasarruf fırsatlarını gösteren hızlı bir prototip çıkarın. Ardından sahada kullanılabilecek en sade modeli, yani <strong>asgari uygulanabilir modeli (Minimum Viable Model, MVM)</strong> devreye alın.</li>
  <li><strong>Hızlı Başarısız Ol (Fail Fast):</strong> İşe yaramayan bir yapay zeka denemesini gurur meselesi yapıp sürdürmeyin; önceden belirlenmiş başarı kriterleri karşılanmıyorsa erken aşamada durdurun ve bütçeyi koruyun.</li>
  <li><strong>Son Kullanıcıyı İlk Gün Masaya Oturtun:</strong> Depo şefinin veya talep planlama uzmanının fikrini almadan BT ekibinin kapalı kapılar ardında geliştirdiği "teknik olarak harika" bir arayüz, sahada kimse kullanmadığı için değer üretmez.</li>
  <li><strong>Karma Ekipler:</strong> İşi bilen operasyoncu ile modeli geliştiren veri uzmanı aynı haftalık toplantılarda yan yana çalışmalıdır.</li>
</ol>`
        },
        {
          title: "Veri Temeli: Çöp Girerse, Önyargı Çıkar",
          html: `
<p class="intro">Kötü veri yalnızca yanlış sayı üretmez; sistematik körlük ve ticari adaletsizlik üretir.</p>
<div class="callout"><h4>Örnek</h4><p>Geçmişteki hatalı dağıtım verileriyle eğitilen bir algoritma, belirli bölgeleri kârsız sanıp teslimat kapsamından çıkarabilir. Sorun algoritmada değil, ona verilen geçmişin yanlı olmasındadır.</p></div>
<ul>
  <li><strong>Veri Karnesi Oluşturun:</strong> Verilerinizi eksiksizlik, doğruluk, tutarlılık ve güncellik açısından puanlayın. Örneğin: "Malzeme ana verisinde tedarik süresi alanı dolu olan kayıt oranı %72" gibi somut, aylık izlenen göstergeler.</li>
  <li><strong>Ortak Dil (Standardizasyon):</strong> A deposunda "Koli", B deposunda "Paket", muhasebede "Adet" olarak geçen birimleri Ana Veri Yönetimi (Master Data Management, MDM) ile tekilleştirin; birim dönüşüm katsayılarını tek bir yerde tutun.</li>
  <li><strong>Veri Sahipliği (Data Stewards):</strong> Veri kalitesi yalnızca BT'nin işi değildir. Satın alma müdürü tedarikçi verisinin, lojistik müdürü nakliye verisinin doğruluğundan sorumlu atanmalıdır.</li>
</ul>
<div class="callout info"><h4>Pazartesi sabahı</h4><p>Pilot yapmayı düşündüğünüz süreçte modelin kullanacağı en kritik 5 veri alanını seçin ve her biri için doluluk ve doğruluk oranını ölçtürün. Bu tek tablo, projenin gerçek karmaşıklığını sunumlardan daha iyi anlatır.</p></div>`
        },
        {
          title: "Yatırım Getirisini Ölçmek: Dengeli Puan Kartı",
          html: `
<p class="intro">Yapay zeka projelerinde modelin izlenmesi ve yeniden eğitilmesi sürekli maliyet doğururken; veri altyapısı veya siber güvenlik gibi yatırımlar doğrudan "satış artışı" olarak görünmez. Yalnızca klasik muhasebe formülleriyle bakarsanız doğru projeleri yanlışlıkla iptal edebilirsiniz.</p>
<p>Kaplan ve Norton'un <strong>Dengeli Puan Kartı (Balanced Scorecard)</strong> yaklaşımı aslında dört perspektif kullanır: finansal, müşteri, iç süreçler, öğrenme ve gelişme. YZ projeleri için bunu üç boyutlu sade bir versiyona indirgeyebilirsiniz:</p>
<div class="cards-3">
  <div><b>Finansal Metrikler</b>Stok taşıma maliyetinde % düşüş, navlun giderlerinde tasarruf, bakım bütçesinde azalma, serbest kalan işletme sermayesi.</div>
  <div><b>Operasyonel Metrikler</b>Tahmin doğruluğu (MAPE) ve sapma, tedarik süresinin (lead time) kısalması, plansız makine duruş saatleri, müşteriye zamanında ve eksiksiz teslimat (OTIF).</div>
  <div><b>Stratejik Metrikler</b>Tedarikçi çeşitlendirme endeksi (risk dağılımı), karbon ayak izi düşüşü, aracın gerçek kullanım oranı, ekibin dijital yetkinlik seviyesi.</div>
</div>
<h3>Çözümlü ROI örneği (temsili rakamlar, TL)</h3>
<p>Bir şirket, bir ürün kategorisinde YZ destekli talep tahminini devreye alıyor:</p>
<div class="tbl-wrap"><table>
  <thead><tr><th>Kalem</th><th>Hesap</th><th>1. yıl</th><th>2. yıl</th></tr></thead>
  <tbody>
    <tr><th>Yazılım lisansı</th><td>Yıllık</td><td>900.000</td><td>900.000</td></tr>
    <tr><th>Entegrasyon ve danışmanlık</th><td>Tek seferlik</td><td>600.000</td><td>—</td></tr>
    <tr><th>İç ekip zamanı (proje dönemi)</th><td>Tek seferlik</td><td>300.000</td><td>—</td></tr>
    <tr><th>Model izleme ve yeniden eğitim</th><td>Yıllık</td><td>200.000</td><td>200.000</td></tr>
    <tr><th>Toplam maliyet</th><td></td><td><strong>2.000.000</strong></td><td><strong>1.100.000</strong></td></tr>
    <tr><th>Stok taşıma maliyeti tasarrufu</th><td>Ortalama stok 40 M TL'den %10 azalıyor (4 M TL) × %25 yıllık taşıma maliyeti oranı</td><td>1.000.000</td><td>1.000.000</td></tr>
    <tr><th>Kayıp satışın azalması</th><td>Stoksuzluk kaynaklı 3 M TL kayıp brüt kârda %30 azalma</td><td>900.000</td><td>900.000</td></tr>
    <tr><th>Acil navlun tasarrufu</th><td>800.000 TL acil sevkiyat maliyetinde %40 azalma</td><td>320.000</td><td>320.000</td></tr>
    <tr><th>Toplam yıllık fayda</th><td></td><td><strong>2.220.000</strong></td><td><strong>2.220.000</strong></td></tr>
    <tr><th>ROI = (Fayda − Maliyet) / Maliyet</th><td></td><td><strong>≈ %11</strong></td><td><strong>≈ %102</strong></td></tr>
  </tbody>
</table></div>
<ul>
  <li><strong>İki yıllık toplam:</strong> 4,44 M TL fayda, 3,1 M TL maliyet; net 1,34 M TL, ROI ≈ %43.</li>
  <li><strong>Geri ödeme süresi:</strong> Aylık fayda 185.000 TL, aylık tekrarlayan maliyet ≈ 91.700 TL; net ≈ 93.300 TL/ay. 900.000 TL'lik tek seferlik yatırım yaklaşık 10 ayda geri döner.</li>
  <li><strong>Nakit etkisi:</strong> Stoktaki 4 M TL azalma her yıl tekrarlanan bir kâr değil, bir kerelik <em>nakit serbest bırakma</em>dır. Yıllık kazanç, bu stokun taşıma maliyetidir. İkisini karıştırmak ROI'yi olduğundan çok yüksek gösterir.</li>
</ul>
<p class="muted" style="font-size:.9rem">Türkiye notu: Yüksek enflasyon ve finansman maliyeti dönemlerinde stok taşıma maliyeti oranı yükselir; bu da stok azaltan projelerin değerini artırır. Yıllar arası karşılaştırmaları sabit fiyatlarla veya reel olarak yapın ve oranı Finans ile birlikte belirleyin.</p>`
        },
        {
          title: "90 Günlük Pilot Planı ve Model İzleme",
          html: `
<p class="intro">İyi bir pilot, "bakalım ne olacak" değil, başlamadan önce başarı kriterleri yazılmış bir deneydir. Aşağıdaki şablonu kendi projenize uyarlayabilirsiniz.</p>
<div class="tbl-wrap"><table>
  <thead><tr><th>Dönem</th><th>Odak</th><th>Somut çıktılar</th></tr></thead>
  <tbody>
    <tr><th>Gün 1–15<br><span class="muted" style="font-weight:500">Hazırlık</span></th><td>Problem, kapsam ve başarı kriterleri</td><td>Tek sayfalık pilot tanımı; başlangıç ölçümü (ör. mevcut MAPE, OTIF); veri erişimi onayı; ürün sahibi, veri sorumlusu ve son kullanıcılardan oluşan ekip.</td></tr>
    <tr><th>Gün 16–45<br><span class="muted" style="font-weight:500">Geliştirme</span></th><td>Asgari uygulanabilir model (MVM)</td><td>Veri hazırlığı; ilk model; geçmiş dönem üzerinde test; son kullanıcıyla haftalık gözden geçirme.</td></tr>
    <tr><th>Gün 46–75<br><span class="muted" style="font-weight:500">Gölge çalıştırma</span></th><td>Modeli gerçek kararları değiştirmeden paralel çalıştırmak (shadow mode)</td><td>Model önerisi ile planlamacı kararının haftalık karşılaştırması; planlamacının öneriyi değiştirme oranı ve nedenleri.</td></tr>
    <tr><th>Gün 76–90<br><span class="muted" style="font-weight:500">Karar</span></th><td>Ölçekle / iyileştir / durdur</td><td>Başarı kriterlerine karşı sonuç; ROI güncellemesi; ölçeklenecekse yaygınlaştırma planı ve izleme sorumluları.</td></tr>
  </tbody>
</table></div>
<div class="callout info"><h4>Başarı kriteri örneği</h4><p>"Pilot kategoride 8 haftalık gölge çalıştırmada model, planlamacı tahminine göre MAPE'de en az 5 puan iyileşme sağlar ve sapma ±%5 aralığında kalırsa ölçeklendirilir." (rakamlar örnektir)</p></div>
<h3>Canlıya aldıktan sonra: Model kaymasını izlemek</h3>
<p>Modeller zamanla eskir. <strong>Model Kayması (Model Drift)</strong>, modelin eğitildiği koşullar ile bugünkü koşullar arasındaki farkın büyümesiyle performansın düşmesidir. İki tipik kaynağı vardır: verinin yapısının değişmesi (yeni ürünler, yeni kanal, farklı sipariş büyüklükleri) ve ilişkilerin değişmesi (fiyat artışından sonra müşterinin tepkisinin farklılaşması gibi).</p>
<ul>
  <li><strong>Haftalık izleme panosu:</strong> MAPE ve sapmayı ürün grubu bazında izleyin; önceden belirlenmiş bir eşiği aşınca sorumlu kişiye otomatik alarm gitsin.</li>
  <li><strong>Planlamacı müdahale oranı:</strong> Önerilerin ne kadarının elle değiştirildiğini izleyin. Ani artış, ya modelin bozulduğunu ya da güvenin azaldığını gösterir.</li>
  <li><strong>Veri hattı kontrolleri:</strong> Gelen verinin zamanında ve eksiksiz geldiğini kontrol edin; kaymaların önemli bir kısmı modelden değil, kopan bir veri bağlantısından kaynaklanır.</li>
  <li><strong>Olay takvimi:</strong> Kampanya, fiyat değişikliği, yeni müşteri, tatil kayması gibi olayları modele ve izleme ekibine önceden bildirin.</li>
  <li><strong>Yeniden eğitim kuralı:</strong> Ne zaman (takvime bağlı veya alarm ile), kimin onayıyla ve hangi testten sonra yeni modelin devreye alınacağını yazılı hale getirin.</li>
</ul>
<div class="callout"><h4>Sık yapılan hatalar</h4><ul>
  <li>Başarı kriterini pilot bittikten sonra belirlemek; bu durumda her sonuç "başarı" ilan edilebilir.</li>
  <li>Batık maliyet etkisiyle (sunk cost) kriterleri karşılamayan bir pilotu yine de ölçeklemek.</li>
  <li>Canlıya alıp izleme sorumlusu atamamak; model sessizce kötüleşir ve güven kaybolur.</li>
</ul></div>`
        }
      ],
      quiz: [
        {
          s: 1,
          q: "Süreç madenciliğini aynı anda 10 depo yerine tek bir deponun mal kabul sürecinde başlatmak hangi çevik ilkedir?",
          options: ["Hızlı Başarısız Ol", "Karma Ekipler", "Erdemli Döngü", "Küçük Başla, Kanıtla, Ölçeklendir"],
          answer: 3,
          explain: "Önce küçük ve kontrol edilebilir bir alanda değeri kanıtlamak, hatalardan öğrenmek ve sonra yaymak riski ve maliyeti düşürür."
        },
        {
          s: 2,
          q: "Farklı depolarda 'Koli', 'Paket' ve 'Adet' olarak geçen birimleri tekilleştirmek hangi uygulamanın konusudur?",
          options: ["Ana Veri Yönetimi (Master Data Management)", "Veri Karnesi", "İnce Ayar (Fine-Tuning)", "Görev Madenciliği"],
          answer: 0,
          explain: "Ortak dil, Ana Veri Yönetimi ile sağlanır. Veri karnesi sorunu ölçer ve görünür kılar; tekilleştirmeyi ve birim dönüşüm kurallarını ise MDM yapar."
        },
        {
          s: 4,
          q: "Canlıya alındıktan 8 ay sonra talep tahmin modelinin MAPE'si %14'ten %23'e çıktı; bu dönemde büyük bir müşteri satış kanalını değiştirdi. En olası açıklama ve doğru aksiyon hangisidir?",
          options: [
            "Modelde yazılım hatası vardır; model kalıcı olarak kapatılmalıdır.",
            "Model kaymasıdır; alarmı izleyip kök nedeni doğrulamak, değişikliği yansıtan güncel veriyle modeli yeniden eğitmek ve test etmek gerekir.",
            "Halüsinasyondur; modele RAG eklenmelidir.",
            "Planlamacılar modeli yanlış kullanıyordur; yalnızca eğitim verilmelidir."
          ],
          answer: 1,
          explain: "Koşullar değişince modelin öğrendiği örüntüler geçerliliğini yitirir; bu model kaymasıdır. Çözüm modeli atmak değil, izleme, kök neden analizi ve kontrollü yeniden eğitimdir. Halüsinasyon üretken modellere özgü bir kavramdır."
        },
        {
          s: 3,
          q: "Temsili ROI örneğinde ortalama stok 40 milyon TL'den 36 milyon TL'ye düşüyor. Bu 4 milyon TL'lik azalmanın doğru yorumu hangisidir?",
          options: [
            "Her yıl tekrarlanan 4 milyon TL'lik kârdır.",
            "Projenin maliyetidir.",
            "Bir kerelik nakit serbest bırakmadır; yıllık kazanç bu stokun taşıma maliyetidir (örnekte %25 ile yılda 1 milyon TL).",
            "Muhasebede doğrudan gelir olarak kaydedilir."
          ],
          answer: 2,
          explain: "Stok azalması işletme sermayesini bir kez serbest bırakır. Her yıl tekrar eden fayda, artık taşınmayan stokun finansman, depolama ve fire maliyetidir. İkisini karıştırmak ROI'yi şişirir."
        },
        {
          s: 4,
          q: "90 günlük pilotun sonunda model, planlamacı tahminine göre MAPE'de yalnızca 1 puan iyileşme sağladı ve planlamacılar önerilerin %70'ini elle değiştiriyor. Başta belirlenen kriter 'en az 5 puan iyileşme' idi. En doğru karar hangisidir?",
          options: [
            "Kriter karşılanmadı; ölçeklemeyin. Kök nedeni (veri, model, güven) inceleyip ya sınırlı bir iyileştirme döngüsü planlayın ya da durdurun.",
            "Bu kadar emek harcandığı için tüm kategorilere yayın.",
            "Kriteri sonradan 1 puana düşürüp başarı ilan edin.",
            "Planlamacıların önerileri değiştirmesini yasaklayın."
          ],
          answer: 0,
          explain: "Önceden yazılmış kriter, batık maliyet etkisine karşı en iyi korumadır. Yüksek müdahale oranı da güven veya kalite sorununa işaret eder; yasaklamak değil, nedenini anlamak gerekir."
        }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: 7,
      title: "Kalıcı Dönüşümün Sırrı – Dijital Zihniyet ve İnovasyon",
      short: "Dijital Zihniyet ve İnovasyon",
      desc: "%30 Kuralı, inovasyonu kurumsallaştıran iki etkinlik modeli, dönüşüm rolleri, değişim yönetimi ve 30-60-90 günlük plan.",
      sections: [
        {
          title: "%30 Kuralı ile Dijital IQ'yu Yükseltmek",
          html: `
<div class="callout info"><h4>Bu modülde öğrenecekleriniz</h4><ul>
  <li>%30 Kuralı'nı ekibinizin dijital yetkinlik hedefini belirlemek için kullanmak.</li>
  <li>Tasarım sprinti ve hackathon'u doğru amaçla planlamak ve fikirleri pilota taşımak.</li>
  <li>YZ şampiyonu, veri sorumlusu ve ürün sahibi rollerini tanımlamak.</li>
  <li>Kendiniz ve ekibiniz için 30-60-90 günlük bir öğrenme planı hazırlamak.</li>
</ul></div>
<p class="intro">Teknoloji satın alınabilir, kopyalanabilir; ancak şirket kültürü kopyalanamaz.</p>
<p>Araştırmacılar Paul Leonardi ve Tsedal Neeley'nin <em>The Digital Mindset</em> (2022) kitabında ve Harvard Business Review makalelerinde ortaya koyduğu <strong>%30 Kuralı</strong>, çalışanların üzerindeki "teknoloji korkusunu" azaltmak için etkili bir çerçevedir:</p>
<div class="quote">Bir dilde ana dili düzeyinde ustalık için yaklaşık 12.000 kelime bilmek gerekir. Ancak o dilde iş yapmak, toplantı yönetmek ve derdinizi akıcı şekilde anlatmak için bu kelimelerin yaklaşık %30'unu (3.500 civarı) bilmek yeterlidir.</div>
<p>Tedarik zinciri profesyonellerinin Python kodu yazmasına gerek yoktur. Verinin nereden doğduğunu, nasıl temizlendiğini, algoritmanın ne tür bir mantıkla tahmin ürettiğini, çıktının ne kadar güvenilir olduğunu ve bu çıktının hangi iş kararında kullanılacağını <strong>%30 derinlikte</strong> anlamaları, teknik ekiplerle verimli iş birliği yapmaları için yeterlidir.</p>
<h3>Ekipte Dijital Okuryazarlığı Artırma Taktikleri</h3>
<ul>
  <li><strong>Öğrenme Maratonları:</strong> 2 haftalık veya 1 aylık odaklanmış öğrenme kampanyaları düzenleyin; en çok gelişim gösteren ve öğrendiğini işine uygulayan çalışanları tanınırlık, eğitim bütçesi veya uzmanlık sertifikası sponsorluklarıyla ödüllendirin.</li>
  <li><strong>İçerik Kürasyonu ve Şampiyonlar:</strong> İnternetteki binlerce rastgele kurs içinde çalışanları boğmayın. Şirket içinden meraklı "öğrenme şampiyonları" seçin; yalnızca sizin iş süreçlerinize hitap eden seçilmiş eğitim listeleri (öğrenme patikaları) hazırlayın.</li>
  <li><strong>Gerçek veriyle öğrenme:</strong> En kalıcı öğrenme, ekibin kendi verisiyle yaptığı küçük bir çalışmadır: örneğin geçen çeyreğin tahmin hatalarını birlikte inceleyip MAPE ve sapmayı hesaplamak.</li>
</ul>`
        },
        {
          title: "İnovasyonu Kurumsallaştıran 2 Etkinlik Modeli",
          html: `
<p class="intro">İnovasyon bir kerelik ilham değil, takvime yazılmış bir alışkanlıktır.</p>
<h3>1. Yapay Zeka Tasarım Sprintleri (AI Design Sprints)</h3>
<p><strong>Süre:</strong> 2 ila 5 gün. 5-7 kişilik, departmanlar arası küçük bir ekip normal işlerinden izole olur. Klasik tasarım sprinti formatı 5 gündür ve son gününü gerçek kullanıcılarla teste ayırır; kısaltılmış versiyonlarda bile test adımını atlamayın.</p>
<div class="tbl-wrap"><table>
  <thead><tr><th>1. Gün</th><th>2. Gün</th><th>3. Gün</th><th>4. Gün</th><th>5. Gün</th></tr></thead>
  <tbody><tr><td>Problemi derinlemesine analiz ve hedefin seçimi</td><td>Çözüm fikirleri üretimi</td><td>Veri ve teknik yapılabilirliğe göre tek çözüm seçimi</td><td>Veri uzmanlarıyla birlikte ilk taslak prototip</td><td>Prototipin gerçek son kullanıcılarla testi ve karar</td></tr></tbody>
</table></div>
<h3>2. Tedarik Zinciri Hackathon'ları</h3>
<p><strong>Süre:</strong> 48 saat ile 1 hafta arası yoğun maraton. Şirket içinden farklı takımlar gerçek bir tedarik zinciri sorununu çözmek için dostça bir rekabete girer. Sprintten farkı: Sprint tek bir probleme derinlemesine odaklanır, hackathon ise kısa sürede çok sayıda fikir ve prototip üretir.</p>
<div class="callout ok"><h4>Örnek (temsili)</h4><p>Bir perakende şirketi, şirket içi yarım günlük bir üretken YZ fikir atölyesinde onlarca kullanım fikri topluyor; bunları değer-karmaşıklık matrisiyle puanlayıp en iyi birkaçını 3 ay içinde pilot olarak sahaya alıyor. Benzer sonuçları kamuya açık pek çok şirket anlatımında görmek mümkündür; belirleyici olan etkinliğin kendisi değil, ardından gelen seçme ve pilot disiplinidir.</p></div>
<div class="callout"><h4>Sık yapılan hatalar</h4><ul>
  <li>Etkinliği ödül töreniyle bitirip fikirleri sahipsiz bırakmak; ekip bir dahakine katılmaz.</li>
  <li>Gerçek veri sağlamadan hackathon düzenlemek; ortaya gerçekte çalışmayacak gösterişli sunumlar çıkar.</li>
  <li>Son kullanıcıyı (planlamacı, depo şefi) jüriye veya teste dahil etmemek.</li>
</ul></div>`
        },
        {
          title: "Dönüşümü Taşıyan Roller ve Değişim Yönetimi",
          html: `
<p class="intro">YZ dönüşümünü bir BT projesi olarak değil, bir değişim yönetimi programı olarak ele alın. Teknoloji kurulduktan sonra asıl iş başlar: insanların çalışma biçiminin değişmesi.</p>
<h3>Üç kritik rol</h3>
<div class="cards-3">
  <div><b>YZ Şampiyonu (AI Champion)</b>İş biriminin içinden, meslektaşlarına yeni araçları gösteren, soruları toplayan ve geri bildirimi proje ekibine taşıyan gönüllü öncü. Resmi yetkisi değil, güvenilirliği vardır.</div>
  <div><b>Veri Sorumlusu (Data Steward)</b>Kendi alanındaki verinin (tedarikçi, malzeme, nakliye) tanımından, kalitesinden ve güncelliğinden sorumlu iş birimi uzmanı.</div>
  <div><b>Ürün Sahibi (Product Owner)</b>İş tarafında önceliklendirmeyi yapan, kabul kriterlerini yazan ve "bu çıktı işimize yarıyor mu?" kararını veren kişi. Bütçe ve sonuç sorumluluğu genellikle ondadır.</div>
</div>
<p>Bunlara ek olarak, programı yönetim kurulunda savunan bir <strong>üst yönetim sponsoru</strong> ve modeli geliştiren veri uzmanları gerekir. Küçük şirketlerde bir kişi birden fazla rolü üstlenebilir; önemli olan, sorumlulukların isim isim yazılmasıdır.</p>
<h3>Değişim yönetimi için pratik kurallar</h3>
<ul>
  <li><strong>"Benim için ne var?" sorusunu cevaplayın:</strong> Planlamacı için kazanç "daha az Excel, daha çok analiz" olarak somutlaşmalıdır.</li>
  <li><strong>Kullanımı ölçün:</strong> Araç kuruldu diye kullanıldığını varsaymayın; giriş sayısı, öneri kabul oranı ve geri bildirimleri izleyin.</li>
  <li><strong>Başarıyı görünür kılın:</strong> İlk hızlı kazanımın sonucunu ekibin kendi diliyle paylaşın: "Geçen ay acil sevkiyat sayısı 14'ten 6'ya düştü." (rakamlar örnektir)</li>
</ul>
<div class="callout"><h4>Sık yapılan hatalar</h4><ul>
  <li>Dönüşümü tamamen BT'ye veya bir danışmanlık firmasına devretmek.</li>
  <li>Şampiyon rolünü iş yükü azaltılmadan "ek görev" olarak vermek; kısa sürede tükenme yaşanır.</li>
  <li>Rolleri toplantıda konuşup yazılı hale getirmemek; ilk sorunda herkes topu başkasına atar.</li>
</ul></div>`
        },
        {
          title: "30-60-90 Günlük Öğrenme ve Uygulama Planı",
          html: `
<p class="intro">Bu kursun en önemli çıktısı bir sertifika değil, pazartesi sabahı başlayacağınız bir plandır. Aşağıdaki şablonu kendi takviminize uyarlayın ve ilk 30 günün maddelerini bugün takviminize yazın.</p>
<h3>Bir lider için 30-60-90 günlük plan</h3>
<div class="tbl-wrap"><table>
  <thead><tr><th>Dönem</th><th>Kendiniz için</th><th>Ekibiniz için</th></tr></thead>
  <tbody>
    <tr><th>İlk 30 gün<br><span class="muted" style="font-weight:500">Anla</span></th><td>Bu kursu tamamlayın; kurumsal sözleşmeli bir GenAI aracını gerçek (gizli olmayan) işlerde haftada en az 3 kez kullanın; mevcut tahmin doğruluğunuzu ve sapmanızı öğrenin.</td><td>Ekibe tek sayfalık YZ kullanım politikasını anlatın; 1-2 YZ şampiyonu belirleyin; ekipten tekrarlayan işlerin listesini toplayın.</td></tr>
    <tr><th>31–60 gün<br><span class="muted" style="font-weight:500">Dene</span></th><td>Fikir kartlarını hazırlayıp Finans, BT ve Operasyon ile puanlama çalıştayı yapın; bir sağlayıcıyla 10 soruluk değerlendirme görüşmesi yürütün.</td><td>2 haftalık bir öğrenme maratonu düzenleyin; ekip kendi verisiyle küçük bir analiz yapsın; bir tasarım sprinti planlayın.</td></tr>
    <tr><th>61–90 gün<br><span class="muted" style="font-weight:500">Uygula</span></th><td>İlk hızlı kazanım projesi için başarı kriterleri yazılmış 90 günlük pilotu başlatın; dengeli puan kartını onaylatın.</td><td>Pilotta ürün sahibi ve veri sorumlusu rollerini atayın; ilk sonuçları ekiple paylaşın ve sonraki çeyreğin öğrenme hedeflerini belirleyin.</td></tr>
  </tbody>
</table></div>
<div class="callout info"><h4>Planı canlı tutmak için</h4><ul>
  <li>Her 30 günün sonunda 15 dakikalık bir değerlendirme yapın: Ne öğrendim, neyi uyguladım, neyi bırakıyorum?</li>
  <li>Kontrol listesindeki 10 maddeyi her çeyrek ekiple birlikte yeniden işaretleyin.</li>
  <li>Eğitimi bir kerelik etkinlik sanmayın; öğrenme hedeflerini her çeyrek yenileyin.</li>
</ul></div>`
        }
      ],
      quiz: [
        {
          s: 1,
          q: "%30 Kuralı'na göre tedarik zinciri profesyonellerinden beklenen nedir?",
          options: [
            "Python ile kendi modellerini yazabilmek",
            "Tüm YZ terminolojisini ezberlemek",
            "Verinin kaynağını, algoritmanın mantığını, çıktının güvenilirliğini ve iş kararındaki kullanımını %30 derinlikte anlamak",
            "Veri bilimci sertifikası almak"
          ],
          answer: 2,
          explain: "Bir dilde iş yapabilmek için tüm kelimeleri bilmek gerekmediği gibi, teknik ekiplerle etkili iş birliği için de %30 derinlikte kavramsal anlayış yeterlidir; kod yazmak gerekmez."
        },
        {
          s: 2,
          q: "5-7 kişilik bir ekibin birkaç gün izole çalışarak tek bir probleme odaklandığı ve sonunda prototipi gerçek kullanıcılarla test ettiği etkinlik hangisidir?",
          options: ["Hackathon", "Öğrenme Maratonu", "Puanlama Çalıştayı", "Yapay Zeka Tasarım Sprinti"],
          answer: 3,
          explain: "Tasarım sprinti tek bir probleme derinlemesine odaklanır ve kullanıcı testiyle biter. Hackathon ise kısa sürede çok sayıda fikir ve prototip üretmeye yöneliktir."
        },
        {
          s: 3,
          q: "Projede iş tarafında önceliklendirmeyi yapan, kabul kriterlerini yazan ve “bu çıktı işimize yarıyor mu?” kararını veren kişi hangi roldedir?",
          options: ["Ürün Sahibi (Product Owner)", "Veri Sorumlusu (Data Steward)", "YZ Şampiyonu (AI Champion)", "Veri Bilimci"],
          answer: 0,
          explain: "Ürün sahibi işin önceliğini ve kabulünü yönetir. Veri sorumlusu veri kalitesinden, YZ şampiyonu ise araçların ekipte benimsenmesinden sorumludur."
        },
        {
          s: 3,
          q: "Yeni talep tahmin aracı devreye alındı, ancak planlamacılar üç ay sonra hâlâ eski Excel dosyalarıyla çalışıyor. İlk adımınız ne olmalıdır?",
          options: [
            "Excel kullanımını hemen yasaklamak",
            "Kullanım verisine ve planlamacı geri bildirimine bakarak neden güvenmediklerini anlamak; YZ şampiyonuyla birlikte çözüm ve sonuç paylaşımı planlamak",
            "Aracı kaldırıp yeni bir sağlayıcı aramak",
            "Daha gelişmiş ve pahalı bir modele geçmek"
          ],
          answer: 1,
          explain: "Kullanılmama çoğunlukla güven, alışkanlık veya iş akışı uyumsuzluğundan kaynaklanır. Önce nedeni anlamak gerekir; yasak veya araç değişikliği kök nedeni çözmez."
        },
        {
          s: 2,
          q: "Şirket içi hackathon'da 30 fikir çıktı. Fikirlerin rafa kalkmaması için en etkili adım hangisidir?",
          options: [
            "Kazananlara ödül verip etkinliği kapatmak",
            "30 fikrin hepsini aynı anda geliştirmeye başlamak",
            "Fikirleri değer-karmaşıklık kriterleriyle puanlayıp en iyi birkaçına sponsor, bütçe ve başarı kriterleri yazılmış 90 günlük bir pilot takvimi atamak",
            "Fikirleri bir sonraki yılın bütçe dönemine bırakmak"
          ],
          answer: 2,
          explain: "Etkinliğin değeri sonrasındaki seçme ve pilot disiplininden gelir. Puanlama kaynakları doğru fikirlere yönlendirir; sponsor ve takvim ise fikri sahipsiz kalmaktan kurtarır."
        }
      ]
    }
  ],

  /* ---------------------------------------------------------------- */
  glossary: [
    { term: "Açıklanabilir YZ", en: "Explainable AI (XAI)", def: "Bir modelin belirli bir sonuca hangi etkenler nedeniyle ulaştığını insanların anlayabileceği biçimde gösteren yöntemler; kara kutu sorununu azaltır.", m: 1 },
    { term: "Ajan Tabanlı YZ", en: "Agentic AI", def: "Bir hedefi alt adımlara bölen ve araçlar (e-posta, ERP, web) aracılığıyla adımları yürüten yapay zeka; tek bir ajan veya birlikte çalışan birden fazla ajandan oluşabilir.", m: 1 },
    { term: "Ana Veri Yönetimi", en: "Master Data Management", def: "Malzeme, tedarikçi, müşteri gibi temel verilerin tüm sistemlerde tek, tutarlı tanımla tutulmasını sağlayan disiplin (örneğin Koli / Paket / Adet birimlerinin tekilleştirilmesi).", m: 6 },
    { term: "Bilgisayarlı Görü", en: "Computer Vision", def: "Kamera görüntülerinden nesneleri, hasarları veya hataları tespit eden yapay zeka teknolojisi; örneğin hasarlı kolilerin veya hatalı ürünlerin bulunması.", m: 1 },
    { term: "Büyük Dil Modeli", en: "Large Language Model (LLM)", def: "Çok büyük metin verisiyle eğitilmiş, metin anlayıp üretebilen derin öğrenme modeli; üretken YZ uygulamalarının temelidir.", m: 1 },
    { term: "Dengeli Puan Kartı", en: "Balanced Scorecard", def: "Başarıyı yalnızca finansal sonuçlarla değil, müşteri, süreç ve öğrenme gibi farklı perspektiflerle birlikte ölçen yönetim çerçevesi; bu derste finansal, operasyonel ve stratejik olarak sadeleştirilmiştir.", m: 6 },
    { term: "Derin Öğrenme", en: "Deep Learning", def: "İnsan beynindeki nöronlardan esinlenen çok katmanlı yapay sinir ağlarını kullanan makine öğrenimi alt dalı; görüntü, metin ve ses gibi yapılandırılmamış verilerde güçlüdür.", m: 1 },
    { term: "Değer-Karmaşıklık Matrisi", en: "Value-Complexity Matrix", def: "Aday projeleri değer ve karmaşıklık puanlarına göre Hızlı Kazanımlar, Stratejik Öncelikler, İvme Kazandırıcılar ve Soru İşaretleri olarak dört kutuya yerleştiren önceliklendirme aracı.", m: 5 },
    { term: "Dijital İkiz", en: "Digital Twin", def: "Fiziksel bir varlığın, sürecin veya ağın düzenli ya da canlı veri akışıyla sürekli güncellenen ve senaryo denemeye imkân veren sanal kopyası.", m: 3 },
    { term: "Doğal Dil İşleme", en: "Natural Language Processing (NLP)", def: "Makinelerin sözleşme, e-posta ve gümrük belgesi gibi insan dilindeki metinleri okuyup anlamasını ve işlemesini sağlayan teknoloji.", m: 1 },
    { term: "Döngüdeki İnsan", en: "Human-in-the-loop", def: "YZ sisteminin belirli kararları veya aksiyonları bir insanın onayı ya da denetimi olmadan uygulayamadığı tasarım ilkesi.", m: 1 },
    { term: "Erdemli Döngü", en: "Virtuous Cycle", def: "Yapay zekanın kullanıldıkça yeni veri üretmesi ve bu yeni veriyle beslendikçe daha isabetli hale gelmesi; veri yanlıysa döngü kısır döngüye dönüşebilir.", m: 6 },
    { term: "Görev Madenciliği", en: "Task Mining", def: "Kullanıcı seviyesindeki tıklama, kopyala-yapıştır, Excel düzenlemesi ve ekran geçişlerini analiz ederek sistem dışındaki manuel işleri haritalandırma tekniği.", m: 2 },
    { term: "Güvenlik Stoğu", en: "Safety Stock", def: "Talep ve tedarik süresindeki belirsizliğe karşı stoksuz kalmamak için ortalama ihtiyacın üzerinde tutulan tampon stok.", m: 3 },
    { term: "Halüsinasyon", en: "Hallucination", def: "Üretken yapay zeka modellerinin kulağa mantıklı gelen ama gerçek dışı bilgi, kaynak veya rakam üretmesi.", m: 4 },
    { term: "Hareketsizlik Maliyeti", en: "Cost of Inaction", def: "Bir sorunu çözmek için hiçbir şey yapılmazsa her dönem kaybedilmeye devam edecek tutar; yatırım kararlarında asıl karşılaştırma noktasıdır.", m: 5 },
    { term: "İnce Ayar", en: "Fine-Tuning", def: "Hazır bir dil modelinin şirkete özgü örnek verilerle ek eğitimden geçirilerek belirli bir üslup, format veya göreve uzmanlaştırılması; tek başına veri gizliliği sağlamaz.", m: 4 },
    { term: "Kamçı Etkisi", en: "Bullwhip Effect", def: "Tüketici talebindeki küçük dalgalanmaların, tedarik zincirinde yukarı doğru (perakendeciden üreticiye ve tedarikçiye) gidildikçe büyüyerek sipariş ve stoklarda aşırı dalgalanmalara yol açması.", m: 3 },
    { term: "Kapsam 1, 2, 3 Emisyonları", en: "Scope 1, 2, 3", def: "Sera Gazı Protokolü sınıflandırması. Kapsam 1: sahip olunan veya kontrol edilen kaynaklardan doğrudan emisyonlar. Kapsam 2: satın alınan elektrik, buhar, ısıtma ve soğutma. Kapsam 3: tedarikçilerden dış kaynaklı taşımaya ve ürünün ömrünün sonuna kadar değer zincirindeki diğer tüm dolaylı emisyonlar.", m: 4 },
    { term: "Kara Kutu", en: "Black Box", def: "Karmaşık modellerin bir sonuca hangi etkenlerle ulaştığının insan tarafından kolayca izlenip açıklanamaması durumu.", m: 1 },
    { term: "Kontrol Kulesi", en: "Control Tower", def: "Tedarik zincirindeki sipariş, stok ve sevkiyat verilerini tek ekranda birleştirerek uçtan uca görünürlük sağlayan ve istisnaları erken uyaran yapı.", m: 3 },
    { term: "MAPE", en: "Mean Absolute Percentage Error", def: "Ortalama Mutlak Yüzde Hata: her dönemdeki tahmin hatasının gerçekleşene oranının ortalaması. Hatanın büyüklüğünü gösterir, yönünü göstermez; düşük hacimli ürünlerde yanıltıcı olabilir.", m: 1 },
    { term: "Makine Öğrenimi", en: "Machine Learning", def: "Algoritmanın kuralları geçmiş veriden kendisinin çıkarması ve yeni veriyle tahminlerini iyileştirmesi.", m: 1 },
    { term: "Model Kayması", en: "Model Drift", def: "Verinin veya veri ile sonuç arasındaki ilişkilerin zamanla değişmesi nedeniyle canlıdaki bir modelin performansının düşmesi; düzenli izleme ve yeniden eğitim gerektirir.", m: 6 },
    { term: "MVP / MVM", en: "Minimum Viable Product / Model", def: "Tüm özelliklerin bitmesini beklemeden, temel iş problemini çözecek en sade haliyle sahaya sürülen ve kullanıcı geri bildirimiyle geliştirilen ilk çalışan ürün veya model.", m: 6 },
    { term: "Net Sıfır", en: "Net Zero", def: "Emisyonların bilim temelli hedeflerle derin biçimde azaltılıp yalnızca kalan küçük kısmın giderilmesini öngören iklim hedefi; dengelemeye dayanan 'karbon nötr' iddiasından daha kapsamlıdır.", m: 4 },
    { term: "Olay Günlüğü", en: "Event Log", def: "Kurumsal yazılımlarda gerçekleşen her işlemin en az vaka kimliği, aktivite ve zaman damgasıyla tutulan dijital kaydı; süreç madenciliğinin ham maddesidir.", m: 2 },
    { term: "Öngörücü Analitik", en: "Predictive Analytics", def: "Geçmiş veriden talep, arıza veya gecikme gibi gelecekteki olaylar için tahmin üretmek; tedarik zincirinde makine öğreniminin en yaygın kullanım alanıdır.", m: 1 },
    { term: "OTIF", en: "On-Time In-Full", def: "Siparişlerin söz verilen tarihte (zamanında) ve talep edilen miktarda (eksiksiz) teslim edilme oranı.", m: 6 },
    { term: "PoC", en: "Proof of Concept", def: "Bir fikrin değerini sınırlı ve temiz bir veri kümesiyle hızla kanıtlamak için yapılan prototip çalışması.", m: 6 },
    { term: "Prompt (İstem)", en: "Prompt", def: "Üretken YZ modeline verilen talimat ve bağlam metni; rol, görev, kaynak ve istenen format açıkça yazıldıkça çıktı kalitesi artar.", m: 4 },
    { term: "RAG", en: "Retrieval-Augmented Generation", def: "Modelin yanıt üretmeden önce yetkili belge havuzunda ilgili parçaları arayıp cevabını bunlara dayandırdığı ve kaynak gösterdiği bilgi getirme destekli üretim tekniği; halüsinasyonu azaltır ama sıfırlamaz.", m: 4 },
    { term: "RPA", en: "Robotic Process Automation", def: "Ekran başında yapılan kural tabanlı, tekrarlayan manuel işlerin yazılım robotlarıyla otomatikleştirilmesi.", m: 2 },
    { term: "S&OP", en: "Sales and Operations Planning", def: "Satış ve Operasyon Planlama: talep, tedarik, üretim ve finans planlarını düzenli (genellikle aylık) bir süreçle tek bir uzlaşılmış plana bağlayan yönetim süreci.", m: 3 },
    { term: "Sapma", en: "Forecast Bias", def: "Tahmin hatalarının sistematik olarak tek yöne yığılması; sürekli fazla tahmin stok şişkinliğine, sürekli eksik tahmin stoksuzluğa yol açar.", m: 1 },
    { term: "SKDM", en: "Carbon Border Adjustment Mechanism (CBAM)", def: "AB Sınırda Karbon Düzenleme Mekanizması: AB'ye ithal edilen demir-çelik, alüminyum, çimento, gübre, hidrojen ve elektrik gibi ürünlerin gömülü emisyonları için raporlama ve mali yükümlülük getiren düzenleme.", m: 4 },
    { term: "SMART Hedef", en: "SMART Goal", def: "Belirli, Ölçülebilir, Ulaşılabilir, Sonuç odaklı (çoğu kaynakta 'ilgili / relevant') ve Zaman sınırlı hedef tanımlama çerçevesi.", m: 5 },
    { term: "Süreç Madenciliği", en: "Process Mining", def: "ERP, WMS, TMS gibi sistemlerin olay günlüklerini okuyarak süreçlerin gerçekte nasıl işlediğini, darboğazları ve sapmaları ortaya çıkaran teknik.", m: 2 },
    { term: "Talep Algılama", en: "Demand Sensing", def: "Son günlerin sipariş, satış noktası, hava durumu gibi güncel sinyallerini kullanarak kısa vadeli talep tahminini sık aralıklarla güncelleyen yaklaşım.", m: 3 },
    { term: "Tedarik Süresi", en: "Lead Time", def: "Bir siparişin verilmesinden malzemenin teslim alınmasına kadar geçen süre.", m: 6 },
    { term: "Uygunluk Kontrolü", en: "Conformance Checking", def: "Süreç madenciliğinde gerçekleşen akışın tanımlı süreçle karşılaştırılması; atlanan onaylar, yanlış sıralı adımlar gibi sapmaların tespiti.", m: 2 },
    { term: "Üretken YZ", en: "Generative AI", def: "Büyük Dil Modelleri (LLM) gibi modellerle yeni metin, rapor, kod veya görsel üreten yapay zeka nesli.", m: 1 },
    { term: "Vaka Kimliği", en: "Case ID", def: "Olay günlüğünde takip edilen tek bir iş öğesini (ör. sipariş numarası) tanımlayan ve tüm adımları birbirine bağlayan alan.", m: 2 },
    { term: "Veri Sorumlusu", en: "Data Steward", def: "Kendi iş birimindeki (ör. satın alma veya lojistik) verilerin doğruluğundan, standartlara uygunluğundan ve güncelliğinden sorumlu iş birimi uzmanı.", m: 6 },
    { term: "YZ Şampiyonu", en: "AI Champion", def: "İş biriminin içinden, meslektaşlarına yeni YZ araçlarını gösteren, geri bildirimi toplayan ve benimsenmeyi hızlandıran gönüllü öncü.", m: 7 },
    { term: "Ürün Sahibi", en: "Product Owner", def: "Bir YZ ürününün iş tarafındaki önceliklerini belirleyen, kabul kriterlerini yazan ve çıktının değerinden sorumlu olan kişi.", m: 7 },
    { term: "Yüzde 30 Kuralı", en: "30% Rule", def: "Leonardi ve Neeley'nin dijital zihniyet çerçevesi: Teknik ekiplerle etkili çalışmak için teknolojiyi uzman derinliğinde değil, yaklaşık %30 derinlikte kavramsal olarak anlamak yeterlidir.", m: 7 },
    { term: "Tasarım Sprinti", en: "Design Sprint", def: "Küçük, çapraz fonksiyonlu bir ekibin birkaç gün içinde tek bir problemi analiz edip prototiplediği ve gerçek kullanıcılarla test ettiği yapılandırılmış çalışma formatı.", m: 7 }
  ],

  /* ---------------------------------------------------------------- */
  checklist: [
    { t: "Çözmeye çalıştığımız iş problemi net mi; finansal/operasyonel etkisi ve hareketsizlik maliyeti ölçülmüş durumda mı?", m: 5 },
    { t: "Bu problemi çözmek için gerçekten yapay zekaya ihtiyacımız var mı, yoksa standart bir yazılım kuralı veya süreç düzeltmesi yeterli mi?", m: 1 },
    { t: "Hedeflerimiz SMART kriterlerine (belirli, ölçülebilir, ulaşılabilir, sonuç odaklı, zaman sınırlı) uygun mu; başlangıç değeri ve hedef değer yazılı mı?", m: 5 },
    { t: "Projeleri puanlarken Finans, BT ve Saha Operasyon ekipleri aynı masada buluştu mu?", m: 5 },
    { t: "İlk 6 ayda üst yönetime ve ekibe somut sonuç gösterecek \"Hızlı Kazanım\" projelerimiz seçildi mi?", m: 5 },
    { t: "Gizli verilerin halka açık YZ araçlarına yüklenmesini önleyen bir kullanım politikası ve kurumsal sözleşmeli, kaynak gösteren (RAG) güvenli bir alternatif sunuldu mu?", m: 4 },
    { t: "Kusursuz veriyi beklemek yerine eldeki en temiz veri kümesiyle, başarı kriterleri önceden yazılmış küçük bir pilot (MVP) başlatıldı mı?", m: 6 },
    { t: "Çözümü sahada kullanacak son kullanıcılar (planlamacılar, depo uzmanları) projenin ilk gününden itibaren sürece dahil edildi mi?", m: 6 },
    { t: "Başarıyı yalnızca finansal kârla değil, operasyonel hız ve sürdürülebilirlik KPI'larıyla da ölçen Dengeli Puan Kartımız ve model izleme sorumlumuz hazır mı?", m: 6 },
    { t: "Ekibimize hatalardan ders çıkarmayı teşvik eden güvenli bir deneme ortamı ve %30 dijital okuryazarlık desteği sunuyor muyuz?", m: 7 }
  ]
};
