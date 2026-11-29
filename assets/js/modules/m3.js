/* Modül 3: Dijital İkizler ile Risk Almadan Simülasyon Yapmak
   Şema: README "İçerik şeması" bölümüne bakın. */
window.COURSE.modules[2] = {
  id: 3,
  title: "Dijital İkizler ile Risk Almadan Simülasyon Yapmak",
  short: "Dijital İkizler",
  desc: "Dijital ikizi doğru tanımlamak, doğru simülasyon yöntemini seçmek, sayılarla senaryo ve stres testi yapmak, ikizin doğruluğunu ölçmek ve yatırımı aşamalı bir yol haritasına bağlamak.",
  sections: [
    /* ---------------------------------------------------------------- 1 */
    {
      title: "Dijital İkiz Nedir, Ne Değildir?",
      html: `
<div class="callout info"><h4>Bu modülde öğrenecekleriniz</h4><ul>
  <li>Dijital ikizi 3D modelden, tek seferlik simülasyondan ve kontrol kulesinden ayırmak; dijital model, dijital gölge ve dijital ikiz ayrımını veri akışının yönüyle açıklamak.</li>
  <li>Varlık, hat, depo ve uçtan uca ağ ikizlerinin hangi verilerle beslendiğini ve hangi kararları desteklediğini bilmek.</li>
  <li>Ayrık olay simülasyonu, ajan tabanlı simülasyon, sistem dinamiği ve ağ optimizasyonu arasından doğru yöntemi seçmek.</li>
  <li>Bir tedarikçi kesintisi için what-if senaryosu kurmak ve seçenekleri TL bazında karşılaştırmak.</li>
  <li>Zamana göre toparlanma ve zamana göre dayanma kavramlarıyla ağınızı stres testine sokmak.</li>
  <li>İkizin ne kadar doğru olduğunu ölçmek; iş gerekçesi, toplam sahip olma maliyeti ve aşamalı yol haritası hazırlamak.</li>
</ul></div>
<p class="intro">Bir fabrika yerleşimini değiştirmeden, yeni bir depo kiralamadan veya tedarikçi ağını yeniden kurgulamadan önce olası sonuçlarını sanal ortamda deneyebilseydiniz ne olurdu? <strong>Dijital İkiz (Digital Twin)</strong> tam olarak bu imkânı sunar. Ancak piyasada "dijital ikiz" etiketi o kadar geniş kullanılıyor ki, bir yönetici olarak ilk işiniz neyin gerçekten ikiz olduğunu, neyin yalnızca iyi bir sunum olduğunu ayırt etmektir.</p>
<p>Kavram, ürün yaşam döngüsü yönetimi (PLM) alanında Michael Grieves'in 2000'lerin başında yaptığı çalışmalarla yaygınlaştı. Grieves'in tarifinde üç bileşen vardır: <strong>fiziksel nesne</strong>, onun <strong>sanal karşılığı</strong> ve ikisini birbirine bağlayan <strong>veri ve bilgi akışı</strong>. Tedarik zinciri yöneticisi için buna dördüncü bir bileşen eklemek gerekir: <strong>karar döngüsü</strong>. İkizden çıkan bilgi bir kararı değiştirmiyorsa, ne kadar gelişmiş olursa olsun işletme için maliyetten ibarettir.</p>
<h3>Dört kavram, dört farklı soru</h3>
<p>Toplantılarda en sık karıştırılan dört kavramı, cevapladıkları soruya göre ayırmak en sağlıklı yoldur:</p>
<div class="tbl-wrap"><table>
  <thead><tr><th>Kavram</th><th>Cevapladığı soru</th><th>Gerçek dünyayla bağı</th><th>Tipik kullanım</th></tr></thead>
  <tbody>
    <tr><th>3D model</th><td>Nasıl görünüyor?</td><td>Yok; statik çizim</td><td>Yerleşim çizimi, mühendislik tasarımı, eğitim görseli</td></tr>
    <tr><th>Simülasyon modeli</th><td>Belirli varsayımlarla ne olurdu?</td><td>Kurulurken alınan tarihsel veri; sonra güncellenmez</td><td>Yeni depo tasarımı, tek seferlik kapasite çalışması</td></tr>
    <tr><th>Kontrol kulesi (Control Tower)</th><td>Şu an ne oluyor?</td><td>Canlı veya güne yakın veri; simülasyon yok</td><td>Uçtan uca görünürlük, istisna uyarıları, gecikme takibi</td></tr>
    <tr><th>Dijital ikiz</th><td>Şunu yaparsam ne olur?</td><td>Düzenli veya canlı veriyle sürekli güncellenen model; kararlar fiziksel tarafa geri döner</td><td>Sürekli what-if analizi, kapasite ve stok kararları, kesinti yönetimi</td></tr>
  </tbody>
</table></div>
<div class="compare">
  <div class="no"><b>3D Model</b>Statik bir çizim. Bugün ne olduğunu bilmez; yalnızca nasıl göründüğünü gösterir. Ne kadar gerçekçi görünürse görünsün, dünkü stok seviyesini veya bu sabahki makine duruşunu bilmez.</div>
  <div class="yes"><b>Dijital İkiz</b>IoT sensörleri, stok seviyeleri, siparişler, sevkiyat ve makine verileriyle sürekli güncellenen yaşayan bir kopya. Bugünün durumundan başlayarak yarının seçeneklerini dener.</div>
</div>
<p>Cebinizdeki harita uygulaması iyi bir benzetmedir. Uygulama araçlardan aldığı canlı trafik verisiyle şehrin yaşayan bir modelini kurar, "şu yoldan gidersem ne olur?" sorusunu yanıtlar ve rotayı siz yoldayken değiştirir. Basılı bir şehir haritası ise ne kadar ayrıntılı olursa olsun bu soruyu yanıtlayamaz.</p>
<h3>Veri akışının yönü: model, gölge ve ikiz</h3>
<p>Akademik literatürde sık atıf yapılan bir sınıflandırma (Kritzinger ve arkadaşları, 2018) ayrımı veri akışının yönüne ve otomasyon düzeyine göre yapar. Bu ayrım, sağlayıcıların "ikiz" diye sattığı çözümü sorgulamak için çok kullanışlıdır:</p>
<div class="cards-3">
  <div><b>Dijital Model (Digital Model)</b>Fiziksel sistemden sanal tarafa otomatik veri akışı yoktur; veriler elle yüklenir. Sanal taraftaki sonuçlar da fiziksel tarafı otomatik etkilemez. Klasik Excel kapasite modeli ve tek seferlik ağ tasarım çalışması buraya girer.</div>
  <div><b>Dijital Gölge (Digital Shadow)</b>Fiziksel taraftan sanal tarafa otomatik veri akar; model kendini günceller. Ancak sanal taraftan çıkan karar fiziksel tarafa insan eliyle ve ayrı bir süreçle taşınır. Sahadaki "ikiz" projelerinin büyük kısmı aslında bu seviyededir.</div>
  <div><b>Dijital İkiz (Digital Twin)</b>Veri iki yönde otomatik akar. Model fiziksel sistemden beslenir; çıkan karar veya parametre (ör. makine ayarı, sipariş önerisi, yeniden rota) tanımlı kurallarla fiziksel sisteme geri gönderilir.</div>
</div>
<p>Bu ayrım bir değer hiyerarşisi değildir. Bir tedarik ağı için iyi kurulmuş ve haftalık S&amp;OP toplantısına bağlanmış bir dijital gölge, kimsenin kullanmadığı tam otomatik bir ikizden çok daha fazla değer üretir. Önemli olan, sizin karar ritminiz için doğru seviyeyi bilerek seçmektir.</p>
<h3>Dijital ikiz ne değildir?</h3>
<ul>
  <li><strong>Gösterge paneli değildir.</strong> Geçmişi ve bugünü gösteren panel betimleyici analitiktir; ikiz bunun üzerine bir neden-sonuç modeli ekler.</li>
  <li><strong>Kesin gelecek tahmini değildir.</strong> İkiz, varsayımlar ve belirsizlik altında olası sonuçların dağılımını gösterir. Sonuçların güvenilirliği model ve veri kalitesi kadardır.</li>
  <li><strong>Tek bir yazılım değildir.</strong> Genellikle ERP, WMS, MES ve IoT verisini bir araya getiren veri katmanı, bir simülasyon veya optimizasyon motoru ve bir karar arayüzünden oluşan bir yapıdır.</li>
  <li><strong>Bir kez kurulup bırakılan bir proje değildir.</strong> Fiziksel sistem değiştikçe (yeni hat, yeni tedarikçi, yeni SKU) model de güncellenmelidir; aksi halde ikiz gerçeklikten kopar.</li>
</ul>
<div class="callout info"><h4>Kontrol kulesiyle ilişkisi</h4><p><strong>Kontrol Kulesi (Control Tower)</strong> uçtan uca görünürlük sağlar ve "şu an ne oluyor?" sorusunu cevaplar. Dijital ikiz bunun üzerine bir simülasyon modeli ekler ve "şunu yaparsam ne olur?" sorusunu cevaplar. Pek çok şirket önce kontrol kulesiyle görünürlüğü ve veri disiplinini kurar, sonra ikize geçer. Kontrol kulesinde verisi güvenilir olmayan bir şirketin ikizi de güvenilir olmaz.</p></div>
<h3>Sahadan örnek: Veri tazeliği ile karar ritmi uyumu (temsili örnek)</h3>
<p>Kocaeli'de ev ve kişisel bakım ürünleri üreten bir şirket, 4 dolum hattı için "dijital ikiz" teklifi alıyor. Teklifteki model aylık olarak ERP'den çekilen üretim ve duruş verileriyle güncelleniyor. Oysa şirketin sorunu, vardiya içinde ortaya çıkan plansız duruşlar nedeniyle günlük üretim planının tutmaması; planlama ekibi planı her vardiya başında, yani günde üç kez revize ediyor.</p>
<ul>
  <li>Karar ritmi: 8 saatte bir. Önerilen veri tazeliği: aylık, yani yaklaşık 720 saat.</li>
  <li>Sonuç: Model, kararın verildiği anda yaklaşık 90 karar döngüsü geride kalıyor. Bu teklif bir dijital ikiz değil, bir dijital model; vardiya kararı için değer üretmez.</li>
  <li>Doğru soru: "Hattın duruş ve hız verisi MES'ten en fazla 15 dakika gecikmeyle modele akıyor mu ve model önerisi vardiya planlama ekranına düşüyor mu?"</li>
</ul>
<p>Aynı şirketin yıllık ağ tasarımı sorusu (yeni bir bölge deposu açmalı mı?) için ise aylık güncellenen bir model fazlasıyla yeterlidir. Veri tazeliği, karar ritminden belirgin biçimde hızlı olmalıdır; ondan çok daha hızlı olması ise çoğu zaman gereksiz maliyettir.</p>
<div class="callout"><h4>Liderin soruları</h4><ul>
  <li>Bu model hangi kararı, hangi sıklıkla değiştirecek? Kararın sahibi kim?</li>
  <li>Veri fiziksel sistemden modele otomatik mi akıyor, elle mi yükleniyor? Gecikme ne kadar?</li>
  <li>Modelin önerisi fiziksel sisteme nasıl geri dönüyor: otomatik mi, onaylı mı, toplantıda mı?</li>
  <li>Elimizdeki çözüm dürüstçe adlandırıldığında model mi, gölge mi, ikiz mi?</li>
</ul></div>
<div class="callout ok"><h4>Akılda kalacaklar</h4><ul>
  <li>Dijital ikizi görüntü kalitesi değil, fiziksel dünyayla sürekli veri bağlantısı ve karar döngüsü tanımlar.</li>
  <li>Veri akışının yönü üç seviyeyi ayırır: dijital model (otomatik akış yok), dijital gölge (tek yönlü), dijital ikiz (çift yönlü).</li>
  <li>Kontrol kulesi "şu an ne oluyor?", dijital ikiz "şunu yaparsam ne olur?" sorusunu cevaplar.</li>
  <li>Veri tazeliğini karar ritmine göre seçin; daha hızlısı her zaman daha iyi değildir.</li>
</ul></div>
`
    },
    /* ---------------------------------------------------------------- 2 */
    {
      title: "Türleri ve Ölçekleri: Makineden Uçtan Uca Ağa",
      html: `
<p class="intro">"Dijital ikiz kuralım" cümlesi, "bir bina yapalım" demek kadar belirsizdir. Bir makinenin ikizi ile 300 tedarikçili bir ağın ikizi farklı veri, farklı yöntem, farklı ekip ve farklı bütçe gerektirir. Ölçeği doğru seçmek, projenin başarısını belirleyen ilk karardır.</p>
<p>Tedarik zinciri bağlamında dört ana ölçekten söz edebiliriz. Ölçek büyüdükçe modelin ayrıntı düzeyi düşer, kapsadığı karar ufku uzar ve veri gecikmesine tolerans artar. Bir makine ikizi milisaniyelik titreşim verisine ihtiyaç duyabilirken, bir ağ ikizi için günlük stok ve sipariş verisi çoğu zaman yeterlidir.</p>
<div class="tbl-wrap"><table>
  <thead><tr><th>Ölçek</th><th>Neyi temsil eder?</th><th>Tipik veri kaynakları</th><th>Tipik veri tazeliği</th><th>Desteklediği kararlar</th></tr></thead>
  <tbody>
    <tr><th>Varlık (makine) ikizi</th><td>Tek bir makine, kompresör, soğutma ünitesi, forklift, türbin</td><td>IoT sensörleri (titreşim, sıcaklık, akım), PLC/SCADA, bakım kayıtları</td><td>Saniye–dakika</td><td>Kestirimci bakım, ayar optimizasyonu, yedek parça ihtiyacı</td></tr>
    <tr><th>Hat / fabrika ikizi</th><td>Üretim hattı, darboğaz istasyonları, ara stoklar, vardiyalar</td><td>MES, OEE kayıtları, üretim planı, ERP iş emirleri, kalite verileri</td><td>Dakika–saat</td><td>Hat dengeleme, darboğaz yönetimi, vardiya ve ürün sıralaması, yatırım öncesi kapasite testi</td></tr>
    <tr><th>Depo ikizi</th><td>Raf yerleşimi, toplama rotaları, rampa ve kapı kapasitesi, personel ve ekipman</td><td>WMS, sipariş profili, YMS (bahçe yönetimi), işgücü yönetimi, ekipman telemetrisi</td><td>Saat–gün</td><td>Yerleşim (slotting), dalga planlama, personel planı, otomasyon yatırımı, kampanya hazırlığı</td></tr>
    <tr><th>Uçtan uca ağ ikizi</th><td>Tedarikçiler, fabrikalar, depolar, taşıma bağlantıları, müşteriler</td><td>ERP, APS/planlama, TMS, tedarikçi portalı, navlun tarifeleri, talep tahmini</td><td>Gün–hafta</td><td>Kesinti yönetimi, stok konumlandırma, tedarikçi çeşitlendirme, depo yeri, S&amp;OP senaryoları</td></tr>
  </tbody>
</table></div>
<h3>Varlık ikizi: en olgun ve en dar alan</h3>
<p>Varlık ikizleri, sensör verisinin bol ve fiziğin iyi bilindiği yerlerde en hızlı değer üretir. Bir soğuk zincir deposundaki kompresörün akım ve titreşim verisi izlenerek arızadan günler önce uyarı alınabilir. Tedarik zinciri yöneticisi için asıl değer bakım ekibinin işini kolaylaştırmaktan çok, <strong>plansız duruşun yarattığı tedarik riskini</strong> önceden görmektir: kritik bir makine 2 gün durursa hangi siparişler, hangi müşteriler etkilenir? Bu soruyu yanıtlamak için varlık ikizinin hat veya ağ ikiziyle konuşması gerekir.</p>
<h3>Hat ve fabrika ikizi: darboğazın yerini bilmek</h3>
<p>Hat ikizinin en sık kullanım alanı, bir yatırımdan önce darboğazın gerçekten nerede olduğunu görmektir. Dolum makinesini hızlandırmak için yatırım yapan, ama darboğazın aslında paketleme veya kalite onayı olduğunu sonradan fark eden pek çok fabrika vardır. Hat ikizi, değişkenliği (arıza, ayar süresi, malzeme bekleme) dikkate alarak gerçek çıktıyı tahmin eder. Ortalama değerlerle yapılan Excel hesabı ise değişkenlik nedeniyle oluşan kuyrukları göremez ve kapasiteyi sistematik olarak olduğundan yüksek gösterir.</p>
<h3>Depo ikizi: kampanya haftasını önceden yaşamak</h3>
<p>Depo ikizi, WMS'teki sipariş satırları, ürün boyutları ve yerleşim bilgisini kullanarak toplama, paketleme ve sevkiyat akışını simüle eder. En güçlü kullanım alanları kampanya ve sezon hazırlığı, yeniden yerleşim (slotting) ve otomasyon yatırımıdır. Örneğin "Kasım indirim haftasında sipariş satırı sayısı 2,5 katına çıkarsa hangi saatte rampada kuyruk oluşur, kaç geçici personel gerekir?" sorusu, kampanya başlamadan cevaplanabilir.</p>
<h3>Uçtan uca ağ ikizi: en stratejik, en zor</h3>
<p>Ağ ikizi; tedarikçilerden müşterilere kadar düğümleri (tesisler) ve bağlantıları (taşıma hatları) temsil eder. Ayrıntı düzeyi düşüktür (makine yerine tesis kapasitesi, tek palet yerine haftalık hacim) ama karar etkisi en büyüktür. Kesinti yönetimi, stok konumlandırma ve tedarikçi çeşitlendirme kararları burada verilir. Zorluğu da en büyüktür: verinin önemli bir kısmı şirket dışındadır (tedarikçi kapasitesi, alt kademe tedarikçiler, liman ve taşıyıcı verisi).</p>
<h3>Sahadan örnek: Hangi ölçekte başlamalı? (temsili örnek)</h3>
<p>Manisa'da beyaz eşya yan sanayisinde çalışan, AB'deki üç büyük üreticiye kablo demeti ve elektronik kart tedarik eden bir şirket düşünün. Yönetim üç ikiz fikrini masaya koyuyor. Şirketin yıllık cirosu 2,4 milyar TL ve üç sorunun yaklaşık yıllık maliyeti şöyle hesaplanmış:</p>
<div class="tbl-wrap"><table>
  <thead><tr><th>Fikir</th><th>Çözdüğü sorun</th><th>Yıllık maliyet (temsili)</th><th>Veri hazırlığı</th><th>Değerlendirme</th></tr></thead>
  <tbody>
    <tr><th>Enjeksiyon makinesi varlık ikizi</th><td>Plansız duruş (yılda yaklaşık 140 saat)</td><td>9 milyon TL</td><td>Sensörler kısmen var</td><td>Değerli ama dar; bakım bütçesinden finanse edilebilir</td></tr>
    <tr><th>Montaj hattı ikizi</th><td>Hat dengesizliği, fazla mesai, gecikmeli sevkiyat</td><td>28 milyon TL (fazla mesai + gecikme cezası + ekspres navlun)</td><td>MES var, duruş kodları düzensiz</td><td>Yüksek değer, orta veri riski: ilk aday</td></tr>
    <tr><th>Uçtan uca ağ ikizi</th><td>Uzak Doğu'dan gelen çip ve konnektörlerde kesinti riski</td><td>Normal yılda 6 milyon TL; kesinti yılında 60+ milyon TL</td><td>Tedarikçi verisi zayıf, alt kademe görünürlük yok</td><td>Stratejik ama veri altyapısı hazır değil: ikinci faz</td></tr>
  </tbody>
</table></div>
<p>Bu tabloda doğru karar genellikle montaj hattı ikiziyle başlamak, aynı dönemde tedarikçi ana verisini ve kritik parça listesini düzenleyerek ağ ikizine zemin hazırlamaktır. Ağ ikizinin değeri sıradan yıllarda düşük, kesinti yılında çok yüksektir; bu tür "sigorta" değeri, bölüm 5'teki stres testi mantığıyla ayrıca gerekçelendirilmelidir.</p>
<div class="callout"><h4>Sık yapılan hatalar</h4><ul>
  <li><strong>Ölçeği gösterişe göre seçmek:</strong> Yönetim kurulu sunumunda etkileyici görünen 3D fabrika ikizi, en büyük maliyet kalemine dokunmuyorsa yanlış başlangıçtır.</li>
  <li><strong>Bütün ölçekleri tek projede birleştirmek:</strong> Makineden ağa kadar her şeyi kapsayan "tek platform" projeleri genellikle yıllarca sürer ve ilk değeri geç üretir.</li>
  <li><strong>Ölçekler arası bağlantıyı unutmak:</strong> Varlık ikizi arıza uyarısı verir ama bu uyarı üretim planına ve müşteri siparişine bağlanmazsa tedarik zinciri değeri yarım kalır.</li>
</ul></div>
<div class="callout ok"><h4>Akılda kalacaklar</h4><ul>
  <li>Dört ana ölçek vardır: varlık, hat/fabrika, depo ve uçtan uca ağ; her biri farklı veri ve karar gerektirir.</li>
  <li>Ölçek büyüdükçe ayrıntı azalır, karar ufku uzar ve veri gecikmesine tolerans artar.</li>
  <li>Başlangıç ölçeğini, en büyük maliyet kalemi ile veri hazırlığının kesişimine göre seçin.</li>
  <li>Ağ ikizi en stratejik olanıdır ama dış veriye bağımlıdır; ona genellikle ikinci fazda ulaşılır.</li>
</ul></div>
`
    },
    /* ---------------------------------------------------------------- 3 */
    {
      title: "Simülasyon Yöntemleri: Hangi Soru İçin Hangi Motor?",
      html: `
<p class="intro">Her dijital ikizin içinde bir "motor" çalışır: bir simülasyon veya optimizasyon yöntemi. Kod yazmanız gerekmez, ama hangi sorunun hangi yöntemle cevaplandığını bilmek zorundasınız. Aksi halde sağlayıcı size elindeki çekici satar ve her sorunu çivi gibi gösterir.</p>
<p>Simülasyon, gerçek sistemi bozmadan onun bir modeli üzerinde deney yapmaktır. Optimizasyon ise tanımlanan kısıtlar altında en iyi çözümü arar. İkisi farklı soruları cevaplar: simülasyon "bu kararla ne olur?", optimizasyon "en iyi karar hangisi?" sorusunu yanıtlar. Olgun ikizlerde ikisi birlikte kullanılır: optimizasyon birkaç aday çözüm üretir, simülasyon bu adayları belirsizlik altında sınar.</p>
<h3>Dört temel yöntem</h3>
<p><strong>Ayrık Olay Simülasyonu (Discrete Event Simulation, DES):</strong> Sistemi, belirli anlarda gerçekleşen olaylar dizisi olarak modeller: bir siparişin gelmesi, bir paletin rampaya ulaşması, bir makinenin arızalanması. Kuyrukları, beklemeleri ve kaynak kullanımını çok iyi gösterir. Depo, hat ve liman gibi operasyonel sistemler için en yaygın yöntemdir.</p>
<p><strong>Ajan Tabanlı Simülasyon (Agent-Based Simulation, ABS):</strong> Sistemi, kendi kurallarıyla karar veren bireysel "ajanlar" üzerinden modeller: her tedarikçi, her taşıyıcı, her müşteri kendi davranışını sergiler. Ajanların etkileşiminden beklenmedik toplu davranışlar doğabilir. Tedarikçi davranışı, rekabet, müşteri tepkisi veya bir krizde herkesin aynı anda stok yapması gibi durumları incelemek için uygundur. Bu yöntem, Modül 1'deki ajan tabanlı yapay zekadan (Agentic AI) farklıdır: burada "ajan" bir simülasyon nesnesidir, kendi başına iş yapan bir yazılım değildir.</p>
<p><strong>Sistem Dinamiği (System Dynamics, SD):</strong> 1950'lerin sonunda MIT'de Jay Forrester'ın geliştirdiği yaklaşımdır. Sistemi stoklar, akışlar ve geri besleme döngüleriyle toplu düzeyde modeller. Tek tek siparişlerle değil, aylık hacimler ve gecikmelerle ilgilenir. Kapasite yatırımı, uzun vadeli talep ve politika etkisi gibi stratejik sorular için güçlüdür. Kamçı etkisini açıklamada klasik araçtır.</p>
<p><strong>Ağ Optimizasyonu (Network Optimization):</strong> Doğrusal ve karma tamsayılı programlama gibi matematiksel optimizasyon tekniklerini kullanır. "Talebi karşılarken toplam maliyeti en aza indirecek tesis sayısı, yeri ve akışlar nedir?" sorusunu cevaplar. Ağ tasarımı ve stratejik planlamanın temel aracıdır, ancak tek başına değişkenliği ve zamana bağlı dinamikleri iyi göstermez.</p>
<div class="tbl-wrap"><table>
  <thead><tr><th>Yönetici sorusu</th><th>Uygun yöntem</th><th>Neden?</th><th>Dikkat</th></tr></thead>
  <tbody>
    <tr><th>Kampanya haftasında depoda kaç personel ve kaç rampa gerekir?</th><td>Ayrık olay simülasyonu</td><td>Kuyruk, bekleme ve saatlik yoğunluk görünür</td><td>Sipariş profili verisinin ayrıntısına bağlı</td></tr>
    <tr><th>Hattın gerçek darboğazı nerede, yeni makine çıktıyı ne kadar artırır?</th><td>Ayrık olay simülasyonu</td><td>Arıza ve ayar değişkenliğini modele katar</td><td>Duruş kodları güvenilir olmalı</td></tr>
    <tr><th>Bir kıtlık haberinde müşteriler ve tedarikçiler nasıl davranır?</th><td>Ajan tabanlı simülasyon</td><td>Bireysel davranış ve etkileşim modellenir</td><td>Davranış kurallarını doğrulamak zordur</td></tr>
    <tr><th>Sipariş politikamız zincir boyunca dalgalanmayı büyütüyor mu?</th><td>Sistem dinamiği</td><td>Gecikme ve geri besleme döngülerini gösterir</td><td>Toplu düzeydedir; SKU ayrıntısı vermez</td></tr>
    <tr><th>İç Anadolu için yeni depo nereye kurulmalı, kaç depo olmalı?</th><td>Ağ optimizasyonu</td><td>Binlerce kombinasyon içinden en düşük maliyetliyi bulur</td><td>Sonucu belirsizlik altında simülasyonla sınayın</td></tr>
    <tr><th>Bir tedarikçi 3 hafta kesilirse stok ve hizmet seviyesi ne olur?</th><td>Ayrık olay simülasyonu veya zaman adımlı ağ simülasyonu; seçenekler için optimizasyon</td><td>Zamana bağlı stok profili ve seçenek maliyeti birlikte görünür</td><td>Kesinti süresi belirsizdir; tek senaryo yetmez</td></tr>
  </tbody>
</table></div>
<h3>Belirsizliği modele katmak: Monte Carlo</h3>
<p>Hangi yöntemi seçerseniz seçin, tek bir "ortalama" senaryo yanıltıcıdır. <strong>Monte Carlo yaklaşımında</strong> model, talep, tedarik süresi veya kesinti süresi gibi belirsiz girdiler için olasılık dağılımlarından yüzlerce ya da binlerce kez örnek çekerek çalıştırılır. Sonuç tek bir sayı değil, bir dağılımdır: "Bu politikayla stoksuz kalma olasılığı %12, en kötü %5'lik durumda kayıp satış 1,8 milyon TL'yi aşar." Yönetici olarak sormanız gereken ilk soru şudur: "Bu sonuç bir koşunun mu, bin koşunun mu çıktısı?"</p>
<h3>Kamçı etkisini simülasyonla görmek</h3>
<p><strong>Kamçı Etkisi (Bullwhip Effect)</strong>, Hau Lee ve arkadaşlarının 1997'deki çalışmasıyla yaygın biçimde tanımlanmıştır. MIT'de geliştirilen "Bira Oyunu" (Beer Game) bu etkiyi sistem dinamiği mantığıyla yöneticilere yaşatmak için on yıllardır kullanılır. Basit bir simülasyon, etkinin sezgiye ne kadar ters olduğunu gösterir.</p>
<h3>Sahadan örnek: Dört kademede kamçı etkisi (temsili örnek)</h3>
<p>Bir içecek zincirinde dört kademe olsun: perakendeci (İzmir'deki market zinciri), bölge distribütörü, üreticinin Manisa'daki fabrika deposu ve şişe tedarikçisi. Her kademe her hafta, gördüğü son talebi ve stok açığını kapatacak şekilde sipariş veriyor; siparişler 2 hafta gecikmeyle geliyor. Tüketici talebi uzun süre haftada 1.000 koli iken, sıcak hava dalgasıyla <strong>tek seferlik ve kalıcı olarak 1.200 koliye</strong> çıkıyor (%20 artış). Simülasyon çıktısında her kademenin verdiği en yüksek haftalık sipariş şöyle oluşuyor:</p>
<div class="tbl-wrap"><table>
  <thead><tr><th>Kademe</th><th>Gördüğü talep artışı</th><th>En yüksek haftalık sipariş</th><th>Başlangıca göre artış</th></tr></thead>
  <tbody>
    <tr><th>Tüketici</th><td>1.000 → 1.200</td><td>1.200</td><td>%20</td></tr>
    <tr><th>Perakendeci</th><td>1.200</td><td>1.450</td><td>%45</td></tr>
    <tr><th>Distribütör</th><td>1.450</td><td>1.850</td><td>%85</td></tr>
    <tr><th>Fabrika deposu</th><td>1.850</td><td>2.500</td><td>%150</td></tr>
    <tr><th>Şişe tedarikçisi (üretim emri)</th><td>2.500</td><td>3.400</td><td>%240</td></tr>
  </tbody>
</table></div>
<p>Tüketici talebi yalnızca %20 artmışken şişe tedarikçisi %240'lık bir sipariş zirvesi görüyor, kapasite artırıyor; birkaç hafta sonra siparişler 1.200'ün de altına düşüyor ve zincirde fazla stok birikiyor. Simülasyonda politikayı değiştirdiğinizde (örneğin tüm kademelerin perakende satış verisini paylaşması ve stok açığının tek haftada değil dört haftada kapatılması) zirvenin belirgin biçimde düştüğünü görürsünüz. İkizin değeri burada ortaya çıkar: politikayı sahada aylarca denemeden, sanal ortamda haftalar içinde test edersiniz.</p>
<div class="callout"><h4>Liderin soruları</h4><ul>
  <li>Bu soru için hangi yöntem kullanılıyor ve neden? Alternatif yöntem neyi farklı gösterirdi?</li>
  <li>Model sonucu tek bir senaryo mu, yoksa belirsizlik altında yüzlerce koşunun dağılımı mı?</li>
  <li>Optimizasyonun bulduğu "en iyi" çözüm, değişkenlik altında da iyi kalıyor mu?</li>
</ul></div>
<div class="callout ok"><h4>Akılda kalacaklar</h4><ul>
  <li>Ayrık olay simülasyonu kuyruk ve kapasite, ajan tabanlı simülasyon davranış, sistem dinamiği geri besleme ve politika, ağ optimizasyonu yapı ve maliyet soruları için uygundur.</li>
  <li>Simülasyon "bu kararla ne olur?", optimizasyon "en iyi karar hangisi?" sorusunu yanıtlar; ikisi birlikte en güçlüsüdür.</li>
  <li>Monte Carlo ile belirsizliği modele katın; tek senaryo yanıltır.</li>
  <li>Kamçı etkisi, küçük bir talep değişikliğinin zincirin yukarısında katlanarak büyüdüğünü gösterir; simülasyon politikayı risksiz test etmenizi sağlar.</li>
</ul></div>
`
    },
    /* ---------------------------------------------------------------- 4 */
    {
      title: "What-if Senaryo Tasarımı: Bir Tedarikçi Kesintisini Sayılarla Çözmek",
      html: `
<p class="intro">Dijital ikizin en çok kullanılan özelliği what-if (ya şöyle olursa?) analizidir. Ancak kötü tasarlanmış bir senaryo, en iyi modelden bile yanlış karar çıkarır. Bu bölümde iyi bir senaryonun yapısını kurup bir tedarikçi kesintisini baştan sona sayılarla çözüyoruz.</p>
<h3>İyi bir senaryonun beş bileşeni</h3>
<ol>
  <li><strong>Karar sorusu:</strong> Tek cümleyle hangi kararı vereceğiz? ("Kesinti süresince hangi tedarik seçeneği veya seçenek karması toplam etkiyi en aza indirir?")</li>
  <li><strong>Girdi değişkenleri:</strong> Değiştireceğimiz şeyler: kesinti süresi, talep, alternatif tedarikçi kapasitesi, taşıma modu, fiyat.</li>
  <li><strong>Kısıtlar:</strong> Değiştiremeyeceğimiz şeyler: depo kapasitesi, müşteri sözleşmesindeki OTIF hedefi, kalite onay süresi, bütçe, gümrük ve mevzuat koşulları.</li>
  <li><strong>KPI'lar:</strong> Sonucu neyle ölçeceğiz: dolum oranı, en düşük stok seviyesi, kayıp brüt kâr, ek maliyet, işletme sermayesi, karbon etkisi.</li>
  <li><strong>Belirsizlik aralığı:</strong> Hangi girdiler kesin değil ve ne aralıkta değişebilir? (Kesinti 2 hafta da sürebilir, 5 hafta da.)</li>
</ol>
<div class="compare">
  <div class="no"><b>Zayıf senaryo</b>"Tedarikçi kesilirse ne olur?" Tek kesinti süresi, tek talep değeri, yalnızca maliyet KPI'ı. Sonuç: tek bir sayı ve yanlış bir güven duygusu.</div>
  <div class="yes"><b>Güçlü senaryo</b>Net karar sorusu, açık kısıtlar, maliyet ile hizmet seviyesini birlikte gösteren KPI seti, kesinti süresi ve talep için aralık. Sonuç: seçeneklerin risk ve maliyet dengesi.</div>
</div>
<h3>Sahadan örnek: Pompa başlığı tedarikçisinin 3 hafta kesintisi (temsili örnek)</h3>
<p>Gebze'de sıvı sabun ve şampuan üreten bir şirket, ürünlerinin önemli kısmını Almanya ve Hollanda'daki perakende zincirlerine ihraç ediyor. Pompa başlığını tek bir yerli tedarikçiden alıyor. Pazartesi sabahı tedarikçinin enjeksiyon salonunda yangın çıktığı ve <strong>3 hafta boyunca sevkiyat yapamayacağı</strong> haberi geliyor. Veriler şöyle:</p>
<ul>
  <li>Haftalık pompa ihtiyacı: 40.000 adet (her bitmiş ürüne bir pompa).</li>
  <li>Eldeki pompa stoku: 70.000 adet. Güvenlik stoğu hedefi: 20.000 adet.</li>
  <li>Bitmiş ürün başına brüt kâr: 45 TL. AB müşterisinin sözleşmesinde OTIF hedefinin altına düşülürse ceza: yaklaşık 300.000 TL.</li>
  <li>Tedarikçi 4. haftanın başında normal sevkiyata dönüyor (bu bir varsayım; aşağıda sınayacağız).</li>
</ul>
<p>Masadaki seçenekler:</p>
<ul>
  <li><strong>Seçenek A – Bursa'daki ikincil yerli tedarikçi:</strong> Kalıp ve onay için 1 hafta gerekiyor; 2. ve 3. haftalarda haftada 25.000 adet verebilir. Birim fiyat farkı +2 TL; ek giriş kalite kontrolü 40.000 TL; ek karayolu navlunu 20.000 TL.</li>
  <li><strong>Seçenek B – Uzak Doğu'dan hava kargo:</strong> 60.000 adet, 2. haftanın başında depoda. Birim fiyat 0,5 TL daha ucuz ama hava navlunu birim başına 4,5 TL; gümrük ve acente masrafı 30.000 TL.</li>
  <li><strong>Seçenek C – A ve B karması:</strong> Bursa'dan 2 hafta × 25.000 adet, hava kargoyla 30.000 adet.</li>
</ul>
<h4>Adım 1: Stok profili (hafta sonu pompa stoku)</h4>
<div class="tbl-wrap"><table>
  <thead><tr><th>Hafta sonu</th><th>Önlem alınmazsa</th><th>Seçenek A</th><th>Seçenek B</th><th>Seçenek C</th></tr></thead>
  <tbody>
    <tr><th>1</th><td>30.000</td><td>30.000</td><td>30.000</td><td>30.000</td></tr>
    <tr><th>2</th><td>0 (10.000 adet eksik)</td><td>15.000 (güvenlik stoğunun altında)</td><td>50.000</td><td>45.000</td></tr>
    <tr><th>3</th><td>0 (40.000 adet eksik)</td><td>0 (tampon kalmadı)</td><td>10.000 (güvenlik stoğunun altında)</td><td>30.000</td></tr>
  </tbody>
</table></div>
<p>Hesap mantığı: Önlem alınmazsa 1. hafta 70.000 − 40.000 = 30.000 kalır. 2. hafta 40.000 ihtiyaca karşı 30.000 vardır; 10.000 eksik. 3. hafta stok sıfırdır; 40.000 eksik. Toplam eksik 50.000 adet. Seçenek C'de 2. hafta 30.000 + 25.000 + 30.000 − 40.000 = 45.000; 3. hafta 45.000 + 25.000 − 40.000 = 30.000.</p>
<h4>Adım 2: Finansal ve hizmet etkisi</h4>
<div class="tbl-wrap"><table>
  <thead><tr><th>KPI</th><th>Önlem alınmazsa</th><th>Seçenek A</th><th>Seçenek B</th><th>Seçenek C</th></tr></thead>
  <tbody>
    <tr><th>3 haftalık dolum oranı</th><td>%58 (120.000 ihtiyacın 70.000'i)</td><td>%100</td><td>%100</td><td>%100</td></tr>
    <tr><th>Kayıp brüt kâr</th><td>50.000 × 45 = 2.250.000 TL</td><td>0</td><td>0</td><td>0</td></tr>
    <tr><th>OTIF cezası</th><td>300.000 TL</td><td>0</td><td>0</td><td>0</td></tr>
    <tr><th>Ek maliyet</th><td>0</td><td>100.000 + 40.000 + 20.000 = 160.000 TL</td><td>60.000 × 4 + 30.000 = 270.000 TL</td><td>160.000 + (30.000 × 4 + 30.000) = 310.000 TL</td></tr>
    <tr><th>Toplam etki</th><td><strong>2.550.000 TL</strong></td><td><strong>160.000 TL</strong></td><td><strong>270.000 TL</strong></td><td><strong>310.000 TL</strong></td></tr>
    <tr><th>Dönem sonu en düşük stok</th><td>0</td><td>0</td><td>10.000</td><td>30.000</td></tr>
  </tbody>
</table></div>
<p>İlk bakışta Seçenek A en ucuzudur. Ama A, 3. hafta sonunda sıfır tamponla kalır: kesinti bir gün uzarsa veya Bursa'daki tedarikçinin ilk partisi kaliteden dönerse, kayıp doğrudan devreye girer. Seçenek C, A'ya göre 150.000 TL daha pahalıdır ama güvenlik stoğunun üzerinde kalan tek seçenektir.</p>
<h4>Adım 3: Belirsizliği sınamak</h4>
<p>Asıl soru şudur: "Kesinti 3 hafta değil 4 hafta sürerse?" Dördüncü haftada 40.000 adet ihtiyaç daha doğar. A'da Bursa'nın 4. hafta da 25.000 verdiğini varsayarsak 15.000 adet eksik kalır: 15.000 × 45 = 675.000 TL kayıp brüt kâr ve muhtemel OTIF cezası. C'de 30.000 + 25.000 − 40.000 = 15.000 adet stokla haftayı kayıpsız bitirirsiniz. İkiz bu hesabı kesinti süresi için 2–5 hafta aralığında binlerce kez çalıştırdığında, örneğin şöyle bir tablo üretir (temsili): A için stoksuz kalma olasılığı %35, beklenen toplam etki yaklaşık 520.000 TL; C için stoksuz kalma olasılığı %8, beklenen toplam etki yaklaşık 360.000 TL. Ortalama senaryoda en ucuz olan seçenek, belirsizlik hesaba katıldığında en pahalı seçenek olabilir.</p>
<div class="callout info"><h4>İkizin buradaki asıl katkısı</h4><p>Bu hesabı tek bir pompa için Excel'de de yapabilirsiniz. İkizin değeri, aynı pompanın hangi 140 bitmiş ürün SKU'suna girdiğini, hangi müşterinin hangi siparişini etkilediğini ve kısıtlı pompayı en yüksek marjlı veya cezası en ağır siparişlere nasıl dağıtacağınızı dakikalar içinde göstermesidir. Gerçek kesintide saatler önemlidir: alternatif kapasiteyi ilk kapan, onu kullanır.</p></div>
<div class="callout"><h4>Sık yapılan hatalar</h4><ul>
  <li>Yalnızca en olası senaryoyu çalıştırıp en ucuz seçeneği seçmek; kuyruk riskini görmemek.</li>
  <li>Alternatif tedarikçinin kalite onay süresini, ilk parti red riskini ve kapasite paylaşımını varsayımlara katmamak.</li>
  <li>Kayıp satışı yalnızca brüt kâr olarak hesaplamak; müşteri cezasını, raf kaybını ve uzun vadeli müşteri ilişkisini göz ardı etmek.</li>
  <li>Kesinti bittikten sonra, ikizin tahminini gerçekleşenle karşılaştırmamak; modeli kalibre etme fırsatını kaçırmak.</li>
</ul></div>
<div class="callout ok"><h4>Akılda kalacaklar</h4><ul>
  <li>Her senaryo bir karar sorusu, girdi değişkenleri, kısıtlar, KPI'lar ve belirsizlik aralığıyla kurulmalıdır.</li>
  <li>Maliyet ile hizmet seviyesini aynı tabloda gösterin; dönem sonu en düşük stok tampon riskini görünür kılar.</li>
  <li>Ortalama senaryoda en ucuz olan seçenek, belirsizlik altında en pahalısı olabilir.</li>
  <li>İkizin farkı, tek parçanın etkisini SKU, müşteri ve sipariş düzeyine saniyeler içinde yayabilmesidir.</li>
</ul></div>
`
    },
    /* ---------------------------------------------------------------- 5 */
    {
      title: "Ağ Tasarımı ve Dayanıklılık: Stres Testi, TTR ve TTS",
      html: `
<p class="intro">Bir önceki bölümde kesinti çıktıktan sonra ne yapacağınızı simüle ettiniz. Daha olgun bir yaklaşım, kesinti çıkmadan önce ağınızın nerelerden kırılacağını bilmektir. Bankaların sermaye yeterliliğini stres testleriyle sınaması gibi, tedarik ağınızı da sistematik olarak sınayabilirsiniz.</p>
<h3>Dayanıklılığın iki ölçüsü: TTR ve TTS</h3>
<p>David Simchi-Levi ve arkadaşlarının Harvard Business Review'da yayımlanan çalışmaları (2014 ve sonrası), tedarik ağındaki riski ölçmek için iki kavramı yaygınlaştırdı:</p>
<ul>
  <li><strong>Zamana Göre Toparlanma (Time to Recover, TTR):</strong> Bir düğümün (tedarikçi tesisi, fabrika, depo, liman bağlantısı) kesintiden sonra tam kapasiteye dönmesi için geçen süre.</li>
  <li><strong>Zamana Göre Dayanma (Time to Survive, TTS):</strong> O düğüm devre dışı kaldığında, ağın talebi karşılamaya devam edebileceği en uzun süre. Eldeki stok, yoldaki stok, alternatif kaynaklar ve talep yönetimi seçenekleri dikkate alınır.</li>
</ul>
<p>Kural basittir: <strong>Bir düğümün TTR'si TTS'sinden uzunsa, o düğüm sizin için açık bir risktir.</strong> Aradaki fark ne kadar büyük ve ilgili gelir ne kadar yüksekse, önceliği o kadar yüksektir. Bu yaklaşımın güzelliği, kesintinin olasılığını tahmin etmenizi gerektirmemesidir. Olasılığı tahmin etmek çoğu zaman imkânsızdır; etkiyi ölçmek ise mümkündür.</p>
<h3>Sahadan örnek: Bir otomotiv yan sanayisinin stres testi (temsili örnek)</h3>
<p>Bursa'da Almanya ve Fransa'daki montaj fabrikalarına koltuk mekanizması tedarik eden bir şirket, ağ ikizinde her kritik düğüm için TTR ve TTS hesaplıyor. Haftalık ciro yaklaşık 40 milyon TL.</p>
<div class="tbl-wrap"><table>
  <thead><tr><th>Düğüm</th><th>TTR (tahmini)</th><th>TTS (hesaplanan)</th><th>Fark</th><th>Risk altındaki gelir</th><th>Öncelik</th></tr></thead>
  <tbody>
    <tr><th>Uzak Doğu'daki tek kaynaklı elektronik kart tedarikçisi</th><td>8 hafta</td><td>3 hafta (yoldaki stok dahil)</td><td>−5 hafta</td><td>Yaklaşık 200 milyon TL</td><td>Çok yüksek</td></tr>
    <tr><th>Kendi kaynak hattı (tek robot hücresi)</th><td>4 hafta (robot yedek parça temini)</td><td>1 hafta</td><td>−3 hafta</td><td>Yaklaşık 120 milyon TL</td><td>Yüksek</td></tr>
    <tr><th>Yerli çelik boru tedarikçisi</th><td>2 hafta</td><td>3 hafta (iki onaylı alternatif)</td><td>+1 hafta</td><td>0</td><td>Düşük</td></tr>
    <tr><th>Kapıkule sınır kapısı geçişi</th><td>1 hafta (yoğunluk veya grev)</td><td>1,5 hafta (Ro-Ro alternatifi ile)</td><td>+0,5 hafta</td><td>0</td><td>İzle</td></tr>
  </tbody>
</table></div>
<p>Risk altındaki gelir, basitçe (TTR − TTS) × haftalık etkilenen ciro ile yaklaşık hesaplanır. Bu tablo yönetim kuruluna "en büyük riskimiz yüksek hacimli bir tedarikçi değil, ciroda payı küçük ama tek kaynaklı bir elektronik kart" mesajını verir. Bu, satın alma hacmine bakan klasik bir ABC analizinin göremeyeceği bir sonuçtur.</p>
<p>Aksiyon seçenekleri de ikizde sınanır: ikinci bir kart tedarikçisini onaylamak (TTS'yi artırır), 4 haftalık stratejik stok tutmak (TTS'yi artırır, işletme sermayesini artırır), tedarikçiyle kapasite rezervasyonu yapmak (TTR'yi kısaltır). Her seçeneğin maliyeti ile azalttığı risk altındaki gelir karşılaştırılır.</p>
<h3>Stres testi nasıl kurulur?</h3>
<ol>
  <li><strong>Kritik düğümleri listeleyin:</strong> Tek kaynaklı malzemeler, tek tesis, tek liman veya sınır kapısı, tek taşıyıcı.</li>
  <li><strong>Her düğüm için TTR tahmini alın:</strong> Tedarikçiyle, bakım ekibiyle ve lojistik ortaklarla konuşarak. Bu süreç tek başına bile değerlidir.</li>
  <li><strong>İkizde düğümü kapatın ve TTS'yi hesaplayın:</strong> Stok, yoldaki stok, alternatif kaynaklar ve ürün önceliklendirmesi dahil.</li>
  <li><strong>Bileşik senaryoları da çalıştırın:</strong> Bir liman kapanması ile aynı anda talep artışı gibi.</li>
  <li><strong>Sonuçları S&amp;OP ve risk komitesine taşıyın:</strong> En büyük açıklar için aksiyon sahibi ve tarih belirleyin; testi yılda en az bir kez veya ağ değiştiğinde yenileyin.</li>
</ol>
<h3>Ağ tasarımı: yeni depo yeri ve yakın kıyı üretimi</h3>
<p>Ağ ikizi yalnızca kesinti için değil, yapısal kararlar için de kullanılır. Örneğin bir gıda dağıtıcısı, İç Anadolu için Ankara ile Konya arasında yeni bölge deposu seçerken ağ optimizasyonuyla toplam maliyeti (kira, işçilik, birincil ve ikincil navlun, stok taşıma) karşılaştırır; ardından simülasyonla hizmet süresi hedefinin talep dalgalanmasında tutup tutmadığını sınar.</p>
<p><strong>Yakın Kıyı Üretimi (Nearshoring)</strong>, üretimi veya tedariki tüketim pazarına coğrafi olarak yakın bir ülkeye kaydırmaktır. Türkiye, AB ile 1996'da yürürlüğe giren Gümrük Birliği (sanayi ürünlerini kapsar), karayoluyla birkaç günlük teslim süresi ve güçlü üretim tabanıyla AB'li alıcılar için doğal bir yakın kıyı adayıdır. Bir AB alıcısının ikizi, birim fiyatı değil <strong>toplam karşılanmış maliyeti</strong> karşılaştırır:</p>
<div class="tbl-wrap"><table>
  <thead><tr><th>Kalem (haftalık 10.000 adet, temsili)</th><th>Uzak Doğu kaynağı</th><th>Türkiye kaynağı</th></tr></thead>
  <tbody>
    <tr><th>Birim alış fiyatı</th><td>20,0 EUR</td><td>22,0 EUR</td></tr>
    <tr><th>Uçtan uca tedarik süresi</th><td>Yaklaşık 7 hafta (deniz yolu dahil)</td><td>Yaklaşık 1 hafta (karayolu)</td></tr>
    <tr><th>Yoldaki stok</th><td>70.000 adet</td><td>10.000 adet</td></tr>
    <tr><th>Gereken güvenlik stoğu</th><td>25.000 adet</td><td>9.000 adet</td></tr>
    <tr><th>Birim başına navlun ve gümrük</th><td>1,8 EUR</td><td>1,2 EUR</td></tr>
    <tr><th>Stok taşıma maliyeti (yıllık %20, birim başına)</th><td>Yaklaşık 0,7 EUR</td><td>Yaklaşık 0,2 EUR</td></tr>
    <tr><th>Toplam karşılanmış maliyet</th><td>Yaklaşık 22,5 EUR</td><td>Yaklaşık 23,4 EUR</td></tr>
  </tbody>
</table></div>
<p>Fark birim fiyattaki 2 EUR'dan yaklaşık 0,9 EUR'ya iner. Üstelik Türkiye seçeneğinde TTS ve esneklik çok daha yüksektir: talep değişikliğine 1 haftada tepki verilir, kesintide 70.000 adetlik yoldaki stok riske girmez. İhracatçı Türk şirketleri için ders şudur: AB müşterinize yalnızca fiyat teklifi değil, bu toplam maliyet ve dayanıklılık hesabını da sunun. Not: Gümrük Birliği, menşe kuralları ve SKDM (CBAM) gibi düzenlemeler ürün grubuna göre farklılaşır; teklif öncesi güncel resmi kaynakları kontrol edin.</p>
<div class="callout"><h4>Liderin soruları</h4><ul>
  <li>En büyük beş TTR − TTS açığımız hangi düğümlerde ve her birinin aksiyon sahibi kim?</li>
  <li>Risk sıralamamız satın alma hacmine mi, yoksa etkiye mi dayanıyor?</li>
  <li>Ağ tasarımı kararlarında birim fiyatı mı, toplam karşılanmış maliyeti ve dayanıklılığı mı karşılaştırıyoruz?</li>
</ul></div>
<div class="callout ok"><h4>Akılda kalacaklar</h4><ul>
  <li>TTR toparlanma süresini, TTS ağın dayanabileceği süreyi ölçer; TTR &gt; TTS olan düğümler açık risktir.</li>
  <li>Stres testi kesinti olasılığını değil etkisini ölçer; küçük hacimli ama tek kaynaklı kalemler en büyük riskiniz olabilir.</li>
  <li>Ağ tasarımında optimizasyon en düşük maliyetli yapıyı bulur, simülasyon onu belirsizlik altında sınar.</li>
  <li>Yakın kıyı üretiminde karşılaştırma birim fiyatla değil, toplam karşılanmış maliyet ve dayanıklılıkla yapılmalıdır.</li>
</ul></div>
`
    },
    /* ---------------------------------------------------------------- 6 */
    {
      title: "Olgunluk Seviyeleri, Veri Altyapısı ve İkizin Doğruluğu",
      html: `
<p class="intro">Yönetim kurulu bir gün size şu soruyu soracaktır: "Bu ikize ne kadar güvenebiliriz?" Bu soruya "sağlayıcı çok iyi olduğunu söylüyor" diye cevap veremezsiniz. Bu bölüm, ikizin olgunluk seviyesini, veri altyapısını ve doğruluğunu ölçülebilir hale getirmenizi sağlar.</p>
<h3>Dört olgunluk seviyesi</h3>
<p>Dijital ikizler genellikle tek hamlede kurulmaz; Gartner'ın analitik olgunluk basamaklarına (betimleyici → tanısal → kestirimci → kuralcı) benzer bir yoldan geçerek gelişir. Tedarik zinciri ikizleri için pratik bir sınıflandırma şöyledir:</p>
<div class="tbl-wrap"><table>
  <thead><tr><th>Seviye</th><th>Cevapladığı soru</th><th>Tedarik zinciri örneği</th><th>Ön koşul</th></tr></thead>
  <tbody>
    <tr><th>1. Betimleyici (Descriptive)</th><td>Şu an ne oluyor?</td><td>Tüm depolardaki stok, yoldaki sevkiyatlar ve gecikmeler tek ekranda.</td><td>Temiz ana veri, entegre ERP/WMS/TMS</td></tr>
    <tr><th>2. Öngörücü (Predictive)</th><td>Ne olacak?</td><td>"Bu gidişle 5. haftada X ürününde stoksuzluk yaşanacak."</td><td>Talep ve tedarik süresi modelleri, geçmiş veri</td></tr>
    <tr><th>3. Kuralcı (Prescriptive)</th><td>Ne yapmalıyım?</td><td>"Alternatif tedarikçiden 3.000 adet sipariş verirsen stoksuzluk önlenir; maliyeti şu kadar."</td><td>Maliyet parametreleri, kısıtlar, optimizasyon</td></tr>
    <tr><th>4. Otonom (Autonomous)</th><td>Kendisi yapsın mı?</td><td>Belirlenen limitler içinde siparişi veya transferi kendisi başlatır; limit dışında insana sorar.</td><td>Kanıtlanmış doğruluk, net yetki limitleri, döngüdeki insan</td></tr>
  </tbody>
</table></div>
<p>Seviyeler ardışık bir yatırım mantığı taşır. Betimleyici seviyede stok verisi %92 doğruysa, kuralcı seviyedeki öneriler de bu hatayı taşır ve büyütür. Doğrudan 4. seviyeyi hedeflemek, temeli olmayan bir binanın çatısını yapmaya benzer.</p>
<h3>Veri altyapısı: hangi sistem neyi besler?</h3>
<p>Üretim ve tedarik zincirinde sistemlerin katmanlarını tarif etmek için yaygın olarak ISA-95 standardının seviye yapısı kullanılır: sahadaki sensör ve kontrol sistemlerinden (PLC, SCADA) üretim yönetimine (MES) ve oradan kurumsal planlamaya (ERP) uzanan katmanlar. İkiz, bu katmanlardan kendine gereken ayrıntıda ve tazelikte veri çeker:</p>
<div class="tbl-wrap"><table>
  <thead><tr><th>Kaynak</th><th>İkize verdiği bilgi</th><th>Tipik gecikme</th><th>Sık görülen veri sorunu</th></tr></thead>
  <tbody>
    <tr><th>IoT / PLC / SCADA</th><td>Makine durumu, hız, sıcaklık, enerji</td><td>Saniye</td><td>Sensör kalibrasyonu, eksik zaman damgası</td></tr>
    <tr><th>MES</th><td>Üretim adetleri, duruş nedenleri, fire, OEE</td><td>Dakika</td><td>Duruş kodlarının operatöre göre farklı girilmesi</td></tr>
    <tr><th>WMS</th><td>Lokasyon bazında stok, toplama ve sevkiyat hareketleri</td><td>Dakika–saat</td><td>Sistem stoku ile fiziksel stok farkı</td></tr>
    <tr><th>TMS ve taşıyıcı verisi</th><td>Yoldaki sevkiyat, tahmini varış, navlun</td><td>Saat</td><td>Taşıyıcıların farklı biçimde ve gecikmeli veri paylaşması</td></tr>
    <tr><th>ERP</th><td>Siparişler, satın alma, ürün ağacı, maliyetler, ana veri</td><td>Saat–gün (gece aktarımı)</td><td>Güncel olmayan tedarik süreleri ve MOQ'lar</td></tr>
    <tr><th>Dış kaynaklar</th><td>Tedarikçi kapasitesi, liman yoğunluğu, hava durumu, kur</td><td>Gün</td><td>Kapsam ve güvenilirlik değişken</td></tr>
  </tbody>
</table></div>
<p>Veri gecikmesi (latency) iki yerde önemlidir: verinin kaynağından ikize ulaşma süresi ve ikizin önerisinin karar vericiye ulaşma süresi. Gece aktarımıyla beslenen bir ikiz, gün içindeki bir liman kapanmasına ancak ertesi sabah tepki verir.</p>
<p>Her veriyi canlı hale getirmeye çalışmak ise maliyeti hızla büyütür. Pratik yaklaşım, verileri kararın ihtiyacına göre üç sınıfa ayırmaktır: <strong>dakikalar içinde gerekenler</strong> (makine durumu, hat çıktısı), <strong>gün içinde gerekenler</strong> (stok, yoldaki sevkiyat, sipariş) ve <strong>haftalık ya da aylık yeterli olanlar</strong> (tedarik süresi parametreleri, maliyetler, kapasite planı). Bir de unutulan dördüncü sınıf vardır: <strong>ana veri</strong>. Ürün ağacı, MOQ, palet katsayısı ve tedarik süresi gibi alanlar yanlışsa, saniyelik sensör verisi de modeli kurtarmaz. Modül 6'da ele alınan ana veri yönetimi ve veri sorumlusu rolü, ikiz projesinin görünmeyen ama belirleyici ön koşuludur.</p>
<h3>Kalibrasyon ve doğrulama: "İkiz ne kadar doğru?"</h3>
<p><strong>Model Kalibrasyonu (Model Calibration)</strong>, modelin parametrelerini (makine hızları, arıza sıklıkları, tedarik süreleri, toplama süreleri) gerçek verilere göre ayarlamaktır. <strong>Doğrulama (validation)</strong> ise kalibre edilmiş modelin, ayarlamada kullanılmayan bir dönemi ne kadar iyi tekrar ürettiğini sınamaktır. Üç pratik test kullanın:</p>
<ol>
  <li><strong>Geriye dönük test (back-testing):</strong> Modeli geçmiş bir dönemin başlangıç durumu ve gerçekleşen girdileriyle çalıştırın; çıktıyı (üretim adedi, dolum oranı, stok seviyesi) gerçekleşenle karşılaştırın.</li>
  <li><strong>Yüz geçerliliği (face validity):</strong> Deneyimli planlamacılara ve vardiya amirlerine modelin davranışını gösterin: "Bu kuyruk gerçekte de bu saatte oluşur mu?" Sezgiye ters sonuçlar ya önemli bir içgörüdür ya da model hatası; ikisini ayırmak gerekir.</li>
  <li><strong>Sürekli izleme:</strong> Canlıda tahmin ile gerçekleşeni düzenli karşılaştırın. Fark kabul sınırını aşarsa model yeniden kalibre edilir. Bu, Modül 6'daki model kayması izlemesinin ikizdeki karşılığıdır.</li>
</ol>
<h3>Sahadan örnek: Depo ikizinin doğrulanması (temsili örnek)</h3>
<p>Hadımköy'deki bir e-ticaret deposunda ikiz, 8 haftalık bir geçmiş dönem için günlük sevk edilen sipariş sayısını tahmin ediyor. Kabul kriteri önceden belirlenmiş: <strong>günlük çıktı için ortalama mutlak yüzde hata (MAPE) %8'in altında, yoğun saat kuyruğu için yön doğru</strong>.</p>
<ul>
  <li>İlk sonuç: MAPE %14. Model yoğun günlerde kapasiteyi olduğundan yüksek gösteriyor.</li>
  <li>İnceleme: Modelde toplayıcı yürüme hızı sabit alınmış; gerçekte yoğun günlerde koridor sıkışması nedeniyle %20'ye varan yavaşlama var. Ayrıca WMS'te mola süreleri kayıtlı değil.</li>
  <li>Kalibrasyon sonrası: Yoğunluğa bağlı hız ve mola düzeni eklenince MAPE %6'ya iniyor; yoğun saat kuyruğu 10 günün 9'unda doğru saatte oluşuyor.</li>
  <li>Karar: Model kampanya personel planı için kullanıma açılıyor; aylık geriye dönük test zorunlu hale getiriliyor.</li>
</ul>
<div class="callout"><h4>Sık yapılan hatalar</h4><ul>
  <li>Kabul kriterini projeye başlamadan belirlememek; "yeterince iyi" tartışmasını sonuç çıktıktan sonra yapmak.</li>
  <li>Modeli kalibrasyonda kullanılan aynı dönemle doğrulamak; bu, sınava cevap anahtarıyla girmek gibidir.</li>
  <li>Tek bir ortalama hata değerine bakmak; asıl önemli olan kararı etkileyen uç günlerde ve yoğun saatlerde doğruluktur.</li>
  <li>Doğrudan 4. seviyeyi (otonom) hedeflemek; betimleyici seviyedeki veri sorunları çözülmeden üst seviyeler güvenilir olmaz.</li>
</ul></div>
<div class="callout"><h4>Liderin soruları</h4><ul>
  <li>İkizimiz bugün hangi olgunluk seviyesinde ve bir üst seviyeye geçmek için hangi veri sorununu çözmeliyiz?</li>
  <li>Kabul kriterimiz yazılı mı ve son geriye dönük test ne zaman yapıldı?</li>
  <li>Modelin varsayımlarını kim, hangi sıklıkla güncelliyor?</li>
</ul></div>
<div class="callout ok"><h4>Akılda kalacaklar</h4><ul>
  <li>Olgunluk seviyeleri (betimleyici, öngörücü, kuralcı, otonom) ardışıktır; alt seviyedeki veri hatası üst seviyede büyür.</li>
  <li>İkiz IoT, MES, WMS, TMS, ERP ve dış kaynaklardan beslenir; veri gecikmesi karar ritmine uygun olmalıdır.</li>
  <li>İkizin doğruluğu geriye dönük test, yüz geçerliliği ve sürekli izlemeyle ölçülür; kabul kriterini önceden yazın.</li>
  <li>Kalibrasyon bir kez yapılmaz; fiziksel sistem değiştikçe tekrarlanır.</li>
</ul></div>
`
    },
    /* ---------------------------------------------------------------- 7 */
    {
      title: "Yatırım Kararı, Yol Haritası ve Sektör Vakaları",
      html: `
<p class="intro">Dijital ikiz ucuz veya "indir-kur" tarzı bir yazılım değildir. Kurulum maliyeti kadar, yıllarca süren bakım ve güncelleme maliyeti de vardır. Bu bölüm, yatırım kararını bir iş gerekçesine bağlamanızı, toplam maliyeti doğru hesaplamanızı ve aşamalı bir yol haritası çizmenizi sağlar.</p>
<h3>Yatırım öncesi üç altın kriter</h3>
<p>Şu üç soruya "evet" diyorsanız yatırımı ciddi olarak değerlendirmelisiniz:</p>
<div class="cards-3">
  <div><b>1. Net kârlılık etkisi</b>Çözülecek sorun şirketin gelir veya gider tablosunda büyük bir kalem mi? (ör. stok taşıma maliyeti, navlun, plansız duruş, kayıp satış, müşteri cezaları)</div>
  <div><b>2. Dinamik ve tekrarlayan karmaşıklık</b>Sorun tek seferlik bir hesaplama mı, yoksa sürekli değişen ve birbirini tetikleyen çok katmanlı bir problem mi?</div>
  <div><b>3. Veri olgunluğu</b>Fiziksel ortamı sanalda yeterli doğrulukla temsil edecek kritik parametreleri (stok, sipariş, tedarik süresi, kapasite, konum) düzenli ve güvenilir şekilde toplayabiliyor musunuz?</div>
</div>
<p>Tek seferlik işler (örneğin yeni bir deponun raf yerleşimini bir kez belirlemek) için tek seferlik bir simülasyon veya ağ tasarım çalışması yeterlidir. Dijital ikiz, sürekli değişen ve tekrarlayan karmaşıklıkta değer üretir; çünkü bakım maliyeti ancak sürekli kullanımla geri döner.</p>
<h3>Toplam sahip olma maliyeti (TCO)</h3>
<p>Sağlayıcı teklifleri genellikle lisans ve kurulum bedeline odaklanır. Oysa <strong>Toplam Sahip Olma Maliyeti (Total Cost of Ownership, TCO)</strong> çok daha geniştir. Üç yıllık bir hat ikizi için temsili bir döküm:</p>
<div class="tbl-wrap"><table>
  <thead><tr><th>Kalem</th><th>1. yıl</th><th>2. yıl</th><th>3. yıl</th></tr></thead>
  <tbody>
    <tr><th>Yazılım lisansı / abonelik</th><td>2,0 milyon TL</td><td>2,0 milyon TL</td><td>2,0 milyon TL</td></tr>
    <tr><th>Entegrasyon (MES, ERP, sensör) ve veri temizliği</th><td>3,0 milyon TL</td><td>0,5 milyon TL</td><td>0,5 milyon TL</td></tr>
    <tr><th>Modelleme, kalibrasyon ve doğrulama</th><td>1,5 milyon TL</td><td>0,6 milyon TL</td><td>0,6 milyon TL</td></tr>
    <tr><th>Ek sensör ve altyapı</th><td>1,0 milyon TL</td><td>0,2 milyon TL</td><td>0,2 milyon TL</td></tr>
    <tr><th>İç ekip (model sahibi, veri sorumlusu, kullanıcı zamanı)</th><td>1,5 milyon TL</td><td>1,5 milyon TL</td><td>1,5 milyon TL</td></tr>
    <tr><th>Eğitim ve değişim yönetimi</th><td>0,5 milyon TL</td><td>0,2 milyon TL</td><td>0,2 milyon TL</td></tr>
    <tr><th>Toplam</th><td><strong>9,5 milyon TL</strong></td><td><strong>5,0 milyon TL</strong></td><td><strong>5,0 milyon TL</strong></td></tr>
  </tbody>
</table></div>
<p>Üç yıllık TCO 19,5 milyon TL'dir. Lisans bunun yalnızca üçte biri kadardır. Bölüm 2'deki Manisa örneğinde montaj hattındaki sorunun yıllık maliyeti 28 milyon TL idi. İkiz bu maliyetin %30'unu azaltırsa yılda 8,4 milyon TL fayda sağlar; ilk yıl kısmi fayda (diyelim yarısı, 4,2 milyon TL) varsayıldığında üç yıllık toplam fayda 21 milyon TL olur. Proje kendini üç yılda ancak geri öder. Bu sonuç "yapmayın" demek değildir; faydayı artıracak ikinci kullanım alanlarını (vardiya planı, yeni ürün devreye alma) baştan planlamanız gerektiğini gösterir. Gerekçeyi Modül 6'daki Dengeli Puan Kartı ile finansal olmayan faydaları da (OTIF, müşteri güveni, çevik karar) içerecek şekilde zenginleştirin.</p>
<h3>Aşamalı yol haritası: tek hat → fabrika → ağ</h3>
<div class="tbl-wrap"><table>
  <thead><tr><th>Aşama</th><th>Kapsam</th><th>Süre (tipik)</th><th>Çıkış kriteri</th></tr></thead>
  <tbody>
    <tr><th>0. Hazırlık</th><td>Karar sorusu, KPI'lar, veri envanteri, kabul kriteri</td><td>4–6 hafta</td><td>Yazılı iş gerekçesi ve kabul kriteri</td></tr>
    <tr><th>1. Tek hat veya tek depo</th><td>En büyük maliyet kalemine dokunan tek alan; dijital gölge seviyesi</td><td>3–6 ay</td><td>Doğrulama kriteri sağlandı, en az bir gerçek karar ikizle verildi</td></tr>
    <tr><th>2. Fabrika veya depo ağı</th><td>Diğer hatlar, ortak veri katmanı, S&amp;OP'ye bağlantı</td><td>6–12 ay</td><td>Haftalık planlama ritminde düzenli kullanım</td></tr>
    <tr><th>3. Uçtan uca ağ</th><td>Tedarikçiler, depolar, müşteriler; stres testi ve kesinti yönetimi</td><td>12+ ay</td><td>Yıllık stres testi, kuralcı öneriler, sınırlı otonom aksiyonlar</td></tr>
  </tbody>
</table></div>
<h3>Anonim ve temsili vaka analizleri</h3>
<p>Aşağıdaki vakalar, kamuya açık sektör anlatımlarından derlenmiş ve anonimleştirilmiş temsili örneklerdir. Amaç belirli bir şirketi anlatmak değil, farklı değer kaynaklarını göstermektir.</p>
<p><strong>Gıda üretimi – kapasite ve fire kontrolü:</strong> Çok sayıda tesisi olan bir gıda üreticisi, üretim hatlarının ikizini kurarak arıza riskini önceden tespit eder ve paketli ürünlerde sık yaşanan "beyan edilen gramajdan fazla dolum" (overfilling) sorununu hat bazında izleyip ayarlar. Paket başına 2 gramlık fazla dolum, yılda 50 milyon paket üreten bir tesiste 100 ton hammaddeye karşılık gelir; kilogramı 80 TL olan bir üründe bu yaklaşık 8 milyon TL demektir (temsili hesap). Ders: küçük birim sapmalar ölçekte büyük kalemlere dönüşür.</p>
<p><strong>Enerji ve ağır sanayi – Excel'den filo yönetimine:</strong> Müşterilerinde kurulu yüzlerce büyük türbinin bakımını Excel tablolarıyla yöneten bir teknoloji şirketi, müşteri verisini, yedek parça tedarikini ve türbin sensörlerini tek bir modelde birleştirir. "Ya şu parçanın tedariki 2 hafta gecikirse tüm filoda ne olur?" sorusu, günler süren manuel analiz yerine dakikalar içinde yanıtlanır. Ders: varlık ikizinin değeri, tedarik zinciri verisiyle birleştiğinde katlanır.</p>
<p><strong>Tüketim malları – 3 boyutlu sanal fabrika:</strong> Bir temizlik ürünleri üreticisi, fabrikasını 3 boyutlu tarayıp sensör verileriyle birleştirir. Farklı ülkelerdeki mühendisler seyahat etmeden denetim yapar, yeni bir bandın binaya sığıp sığmayacağını sanal ortamda test eder ve yeni personeli bu ortamda eğitir. Ders: 3D tarama tek başına ikiz değildir; canlı veriyle birleştiği için değer üretir.</p>
<div class="callout"><h4>Sık yapılan hatalar</h4><ul>
  <li><strong>İkizi kurup karar süreçlerine bağlamamak:</strong> Haftalık S&amp;OP toplantısında senaryolar konuşulmuyorsa ikiz pahalı bir gösterge panelinden ibarettir.</li>
  <li><strong>TCO'yu lisansa indirgemek:</strong> Entegrasyon, kalibrasyon ve iç ekip zamanı çoğu zaman lisanstan büyüktür.</li>
  <li><strong>Model sahibi atamamak:</strong> Varsayımları (tedarik süreleri, kapasiteler) güncelleyen bir sorumlu yoksa ikiz zamanla gerçeklikten kopar.</li>
  <li><strong>Sağlayıcı rakamlarını doğrulamadan taşımak:</strong> "Milyonlarca dolar tasarruf" gibi rakamları yönetim kuruluna taşımadan önce kaynağını, ölçüm yöntemini ve sizin ölçeğinize uyup uymadığını doğrulayın.</li>
</ul></div>
<div class="callout ok"><h4>Akılda kalacaklar</h4><ul>
  <li>Yatırım için üç kriter: net kârlılık etkisi, dinamik ve tekrarlayan karmaşıklık, veri olgunluğu.</li>
  <li>TCO'yu lisans, entegrasyon, kalibrasyon, altyapı, iç ekip ve değişim yönetimiyle birlikte hesaplayın.</li>
  <li>Tek hat → fabrika → ağ sırasıyla, her aşamaya yazılı çıkış kriteriyle ilerleyin.</li>
  <li>İkizin değeri, düzenli bir karar ritmine (S&amp;OP, vardiya planı, risk komitesi) bağlandığında ortaya çıkar.</li>
</ul></div>
`
    }
  ],
  quiz: [
    {
      s: 1,
      q: "Bir sağlayıcı, ERP'den her gece otomatik veri çeken ve tedarik ağının durumunu güncelleyen bir model sunuyor. Model senaryo önerileri üretiyor, ancak öneriler planlama ekibi tarafından toplantıda değerlendirilip ERP'ye elle giriliyor. Bu çözüm en doğru biçimde nasıl sınıflandırılır?",
      options: [
        "Dijital model, çünkü veriler gece aktarımıyla geliyor",
        "Dijital gölge, çünkü veri fiziksel taraftan modele otomatik akıyor ama karar fiziksel tarafa elle taşınıyor",
        "Dijital ikiz, çünkü senaryo önerisi üretiyor",
        "Kontrol kulesi, çünkü simülasyon yapmıyor"
      ],
      answer: 1,
      explain: "Ayrımı veri akışının yönü belirler. Fiziksel taraftan modele otomatik akış var (bu yüzden dijital model değil), ama sanal taraftan fiziksel tarafa otomatik akış yok (bu yüzden tam ikiz değil): bu bir dijital gölgedir. Gece aktarımı gecikmeyi anlatır, akışın otomatik olup olmadığını değil. Senaryo üretmesi de onu kontrol kulesinden ayırır."
    },
    {
      s: 2,
      q: "Bir FMCG şirketinin en büyük sorunu, Kasım kampanya haftasında e-ticaret deposunda rampada kuyruk oluşması ve siparişlerin gecikmesi. Veri olarak WMS sipariş satırları ve yerleşim bilgisi hazır. Hangi ölçekte bir ikizle başlamak en mantıklıdır?",
      options: [
        "Uçtan uca tedarik ağı ikizi",
        "Konveyör motorları için varlık ikizi",
        "Tüm fabrikaları kapsayan tek bir platform",
        "Depo ikizi"
      ],
      answer: 3,
      explain: "Sorun depo içindeki akışta ve gerekli veri (WMS) hazır; depo ikizi kampanya haftasını önceden simüle edip personel ve rampa planını test eder. Ağ ikizi bu soru için fazla kaba, varlık ikizi fazla dar kalır. Her şeyi kapsayan tek platform ise değeri geç üretir."
    },
    {
      s: 3,
      q: "Bir gıda dağıtıcısı, İç Anadolu'daki müşterilerine hizmet için kaç bölge deposu açması ve bunları hangi şehirlere kurması gerektiğini, toplam maliyeti en aza indirecek şekilde belirlemek istiyor. Hangi yöntem bu sorunun ana motoru olmalıdır?",
      options: [
        "Ağ optimizasyonu; ardından seçilen yapıyı belirsizlik altında simülasyonla sınamak",
        "Yalnızca ajan tabanlı simülasyon",
        "Yalnızca sistem dinamiği",
        "Depo içi ayrık olay simülasyonu"
      ],
      answer: 0,
      explain: "Tesis sayısı ve yeri gibi yapısal sorular, binlerce kombinasyon içinden en düşük maliyetliyi bulan ağ optimizasyonuyla çözülür; ardından simülasyonla talep dalgalanmasında hizmet hedefinin tutup tutmadığı sınanır. Ajan tabanlı simülasyon davranışı, sistem dinamiği geri besleme ve politikayı inceler; depo içi simülasyon ise yer seçimi sorusuna cevap vermez."
    },
    {
      s: 3,
      q: "Tüketici talebi kalıcı olarak %20 artıyor. Simülasyonda perakendecinin siparişi %45, distribütörün %85, şişe tedarikçisinin üretim emri ise %240 artıyor. Bu dalgalanmayı azaltmak için hangi politika değişikliği simülasyonda en olası iyileşmeyi sağlar?",
      options: [
        "Her kademenin güvenlik stoğunu iki katına çıkarması",
        "Tedarikçinin kapasitesini %240 artırması",
        "Tüm kademelerin perakende satış verisini paylaşması ve stok açığını tek hafta yerine birkaç haftada kapatması",
        "Sipariş gecikmesini 2 haftadan 3 haftaya çıkarmak"
      ],
      answer: 2,
      explain: "Kamçı etkisinin ana nedenleri, her kademenin yalnızca bir alt kademenin siparişini görmesi ve açığı hızla kapatmaya çalışmasıdır. Talep verisinin paylaşılması ve açığın yayılarak kapatılması dalgalanmayı azaltır. Güvenlik stoğunu artırmak maliyeti büyütür, kapasiteyi zirveye göre kurmak atıl kapasite yaratır, gecikmeyi uzatmak ise etkiyi büyütür."
    },
    {
      s: 4,
      q: "Pompa başlığı örneğinde Seçenek A (Bursa'daki tedarikçi) 160.000 TL ile en ucuz, Seçenek C (karma) 310.000 TL ile en pahalı görünüyor. Kesinti süresi 2–5 hafta aralığında belirsizse, ikizden önce hangi analizi istemelisiniz?",
      options: [
        "Kesinti süresi için olasılık dağılımıyla çok sayıda koşu yapıp her seçeneğin stoksuz kalma olasılığını ve beklenen toplam etkisini karşılaştırmak",
        "Yalnızca en olası senaryoya (3 hafta) göre en ucuz seçeneği seçmek",
        "En kötü senaryoya (5 hafta) göre en pahalı seçeneği seçmek",
        "Kesinti bitene kadar karar vermeyi ertelemek"
      ],
      answer: 0,
      explain: "Ortalama senaryoda en ucuz seçenek, belirsizlik altında en pahalısı olabilir; A sıfır tamponla kaldığı için kesinti uzarsa ağır kayıp üretir. Monte Carlo tipi analiz olasılık ve beklenen etkiyi birlikte gösterir. Yalnızca en kötü senaryoya göre karar vermek gereksiz maliyet yaratabilir, kararı ertelemek ise alternatif kapasiteyi rakiplere kaptırmak demektir."
    },
    {
      type: "open",
      s: 4,
      q: "Kendi şirketinizden (veya bir vaka olarak hayal ettiğiniz bir şirketten) kritik bir tedarikçinin 3 hafta kesintisi için bir what-if senaryosu tasarlayın: karar sorusu, en az üç girdi değişkeni, iki kısıt, dört KPI ve belirsizlik aralığını yazın. Ardından iki alternatif seçenek için kaba bir TL karşılaştırması yapın.",
      hint: "Bölümdeki beş bileşeni kullanın. Haftalık ihtiyaç, eldeki stok ve güvenlik stoğu ile başlayın; kayıp brüt kârı, müşteri cezasını ve ek maliyeti ayrı satırlarda gösterin. Dönem sonu en düşük stoku da raporlayın.",
      model: "<p><strong>Karar sorusu:</strong> Ana motor kartı tedarikçimiz 3 hafta sevkiyat yapamazsa, hangi seçenek kayıp satış, ceza ve ek maliyet toplamını en aza indirir ve tamponu korur?</p><ul><li><strong>Girdiler:</strong> kesinti süresi, haftalık ihtiyaç (5.000 adet), alternatif tedarikçi kapasitesi ve başlangıç haftası, taşıma modu (kara / hava), birim fiyat farkı.</li><li><strong>Kısıtlar:</strong> alternatif tedarikçinin kalite onayı en az 1 hafta; AB müşterisi sözleşmesinde OTIF hedefi %95.</li><li><strong>KPI'lar:</strong> dolum oranı, dönem sonu en düşük stok, kayıp brüt kâr, ek maliyet (TL).</li><li><strong>Belirsizlik:</strong> kesinti 2–5 hafta; talep ±%10.</li></ul><p><strong>Kaba hesap (temsili):</strong> Eldeki stok 8.000, ihtiyaç 3 haftada 15.000; önlem alınmazsa 7.000 adet eksik × 300 TL brüt kâr = 2,1 milyon TL + 250.000 TL ceza. Seçenek 1 (yerli alternatif, 2 hafta × 3.500 adet, +40 TL fark): 280.000 TL, dönem sonu stok 0. Seçenek 2 (yerli alternatif + 2.000 adet hava kargo, +90 TL/adet): 460.000 TL, dönem sonu stok 2.000. Kesinti 4 haftaya uzama olasılığı anlamlıysa Seçenek 2'yi seçer, kesinti netleştikçe hava kargo miktarını azaltırım.</p>"
    },
    {
      s: 5,
      q: "Stres testinde bir tedarikçinin toparlanma süresi (TTR) 6 hafta, ağınızın bu tedarikçi olmadan dayanma süresi (TTS) 2 hafta çıkıyor. Bu tedarikçinin yıllık alım hacmi toplam alımların yalnızca %1'i. Doğru yorum hangisidir?",
      options: [
        "Alım hacmi küçük olduğu için risk önemsizdir",
        "TTS, TTR'den uzun olduğu için sorun yoktur",
        "Önce kesinti olasılığını kesin olarak tahmin etmek gerekir; o olmadan karar verilemez",
        "TTR, TTS'den 4 hafta uzun olduğu için bu düğüm açık bir risktir; etkilenen ciroya göre önceliklendirilmeli ve TTS'yi artıran veya TTR'yi kısaltan aksiyon planlanmalıdır"
      ],
      answer: 3,
      explain: "TTR > TTS ise düğüm açık risktir ve önemi alım hacmine değil, etkilenen ciroya bağlıdır. TTR/TTS yaklaşımının gücü de kesinti olasılığını tahmin etmeyi gerektirmemesidir. İkinci seçenek kavramları ters çevirir."
    },
    {
      s: 6,
      q: "Bir depo ikizinin doğrulanması için ekip, modeli Ocak–Şubat verisiyle kalibre edip yine Ocak–Şubat verisiyle test ediyor ve MAPE'nin %3 çıktığını raporluyor. Bu sonuca nasıl yaklaşmalısınız?",
      options: [
        "%3 çok iyi bir sonuç; model hemen otonom seviyeye taşınabilir",
        "MAPE yerine yalnızca planlamacıların görüşüne bakılmalıdır",
        "Kalibrasyonda kullanılmayan bir dönemle geriye dönük test istenmeli ve doğruluk özellikle yoğun günlerde ayrıca ölçülmelidir",
        "Model doğrulamaya gerek yoktur; sağlayıcı garantisi yeterlidir"
      ],
      answer: 2,
      explain: "Aynı dönemle kalibre edip test etmek, sınava cevap anahtarıyla girmek gibidir ve doğruluğu olduğundan yüksek gösterir. Kalibrasyon dışı bir dönemle test gerekir ve kararı etkileyen uç günlerde doğruluk ayrıca ölçülmelidir. Yüz geçerliliği tamamlayıcıdır, sayısal testin yerine geçmez; sağlayıcı garantisi ise ölçüm değildir."
    },
    {
      s: 7,
      q: "Bir sağlayıcı, hat ikizi için yıllık 2 milyon TL lisans teklif ediyor ve yatırımın ilk yıl kendini ödeyeceğini söylüyor. Yönetim kuruluna sunmadan önce yapmanız gereken en önemli şey nedir?",
      options: [
        "Teklifi kabul edip hızla başlamak; çevik yaklaşım bunu gerektirir",
        "Entegrasyon, kalibrasyon, altyapı, iç ekip ve değişim yönetimini de içeren üç yıllık TCO'yu hesaplayıp faydayı gerçekçi bir devreye alma eğrisiyle karşılaştırmak",
        "Lisans bedelini pazarlıkla düşürmek",
        "Doğrudan uçtan uca ağ ikizine geçmek, çünkü ölçek büyüdükçe getiri artar"
      ],
      answer: 1,
      explain: "Lisans çoğu zaman TCO'nun yalnızca bir parçasıdır; entegrasyon ve iç ekip zamanı genellikle daha büyüktür. Fayda da ilk yıl tam gerçekleşmez. Pazarlık yararlıdır ama asıl soruyu cevaplamaz; doğrudan ağ ikizine geçmek ise aşamalı yaklaşımın tersidir ve riski büyütür."
    },
    {
      type: "open",
      s: 7,
      q: "Şirketiniz için dijital ikiz yatırımına yönelik bir sayfalık yol haritası taslağı yazın: hangi ölçekte ve hangi karar sorusuyla başlayacağınızı, üç altın kritere göre gerekçenizi, kabaca üç yıllık TCO kalemlerini ve her aşama için bir çıkış kriterini belirtin.",
      hint: "Önce en büyük maliyet kalemini ve verisi en hazır alanı bulun. TCO'da lisans dışındaki kalemleri unutmayın. Her aşamanın sonunda 'bir sonraki aşamaya geçmek için neyi kanıtlamış olmalıyız?' sorusunu yanıtlayın.",
      model: "<p><strong>Başlangıç:</strong> Bursa fabrikasındaki darboğaz montaj hattı için hat ikizi. Karar sorusu: \"Haftalık ürün sıralaması ve vardiya planı, fazla mesai ve gecikmeli sevkiyatı nasıl en aza indirir?\"</p><ul><li><strong>Üç kriter:</strong> Sorunun yıllık maliyeti yaklaşık 25 milyon TL (fazla mesai, ceza, ekspres navlun); ürün karması her hafta değişiyor; MES ve ERP verisi mevcut, duruş kodları ilk 6 haftada düzeltilecek.</li><li><strong>TCO (3 yıl, temsili):</strong> lisans 6 milyon TL, entegrasyon ve veri temizliği 4 milyon TL, modelleme ve kalibrasyon 2,5 milyon TL, iç ekip 4,5 milyon TL, eğitim 1 milyon TL; toplam yaklaşık 18 milyon TL.</li><li><strong>Aşama 1 (0–6 ay):</strong> Tek hat, dijital gölge. Çıkış kriteri: 8 haftalık geriye dönük testte günlük çıktı MAPE %8'in altında ve en az iki haftalık plan ikizle yapılmış.</li><li><strong>Aşama 2 (6–18 ay):</strong> Tüm fabrika ve S&amp;OP bağlantısı. Çıkış kriteri: fazla mesaide %20 azalma, ikiz senaryolarının her S&amp;OP toplantısında kullanılması.</li><li><strong>Aşama 3 (18+ ay):</strong> Kritik tedarikçiler ve AB müşterilerini kapsayan ağ ikizi; yıllık TTR/TTS stres testi. Çıkış kriteri: en büyük beş risk açığı için aksiyon sahibi ve tarih.</li></ul><p>Model sahibi olarak planlama müdürünü atar, varsayımların her çeyrek güncellenmesini zorunlu kılarım.</p>"
    }
  ],
  terms: [
    {
      term: "Dijital İkiz",
      en: "Digital Twin",
      def: "Fiziksel bir varlığın, sürecin veya ağın düzenli ya da canlı veri akışıyla sürekli güncellenen, senaryo denemeye imkân veren ve kararları fiziksel tarafa geri taşıyan sanal kopyası."
    },
    {
      term: "Dijital Gölge",
      en: "Digital Shadow",
      def: "Fiziksel sistemden otomatik veri alarak kendini güncelleyen, ancak ürettiği kararları fiziksel sisteme otomatik olarak geri göndermeyen sanal model; veri akışı tek yönlüdür."
    },
    {
      term: "Ayrık Olay Simülasyonu",
      en: "Discrete Event Simulation (DES)",
      def: "Sistemi belirli anlarda gerçekleşen olaylar dizisi (sipariş gelişi, makine arızası, araç varışı) olarak modelleyen; kuyruk, bekleme ve kaynak kullanımını gösteren simülasyon yöntemi."
    },
    {
      term: "Sistem Dinamiği",
      en: "System Dynamics",
      def: "Jay Forrester'ın MIT'de geliştirdiği; sistemi stoklar, akışlar, gecikmeler ve geri besleme döngüleriyle toplu düzeyde modelleyen, politika ve uzun vadeli dinamikleri incelemeye uygun yöntem."
    },
    {
      term: "Toparlanma Süresi",
      en: "Time to Recover (TTR)",
      def: "Bir tedarik ağı düğümünün (tesis, tedarikçi, taşıma bağlantısı) kesintiden sonra tam kapasiteye dönmesi için geçen süre."
    },
    {
      term: "Dayanma Süresi",
      en: "Time to Survive (TTS)",
      def: "Bir düğüm devre dışı kaldığında, stok ve alternatif kaynaklarla ağın talebi karşılamaya devam edebileceği en uzun süre; TTR'den kısaysa düğüm açık risktir."
    },
    {
      term: "Model Kalibrasyonu",
      en: "Model Calibration",
      def: "Simülasyon modelinin parametrelerini (hızlar, arıza sıklıkları, tedarik süreleri) gerçek verilere göre ayarlama; ardından ayarlamada kullanılmayan bir dönemle doğrulama yapılır."
    },
    {
      term: "Kamçı Etkisi",
      en: "Bullwhip Effect",
      def: "Tüketici talebindeki küçük dalgalanmaların, tedarik zincirinde yukarı doğru (perakendeciden üreticiye ve tedarikçiye) gidildikçe büyüyerek sipariş ve stoklarda aşırı dalgalanmalara yol açması."
    },
    {
      term: "Kontrol Kulesi",
      en: "Control Tower",
      def: "Tedarik zincirindeki sipariş, stok ve sevkiyat verilerini tek ekranda birleştirerek uçtan uca görünürlük sağlayan ve istisnaları erken uyaran yapı."
    },
    {
      term: "Güvenlik Stoğu",
      en: "Safety Stock",
      def: "Talep ve tedarik süresindeki belirsizliğe karşı stoksuz kalmamak için ortalama ihtiyacın üzerinde tutulan tampon stok."
    },
    {
      term: "S&OP",
      en: "Sales and Operations Planning",
      def: "Satış ve Operasyon Planlama: talep, tedarik, üretim ve finans planlarını düzenli (genellikle aylık) bir süreçle tek bir uzlaşılmış plana bağlayan yönetim süreci."
    },
    {
      term: "Talep Algılama",
      en: "Demand Sensing",
      def: "Son günlerin sipariş, satış noktası, hava durumu gibi güncel sinyallerini kullanarak kısa vadeli talep tahminini sık aralıklarla güncelleyen yaklaşım."
    }
  ]
};
