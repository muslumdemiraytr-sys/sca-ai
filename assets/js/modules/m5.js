/* Modül 5: Adım Adım Stratejik Yol Haritası Kurgulamak
   Şema: README "İçerik şeması" bölümüne bakın.
   Not: Bölüm html alanları şablon dizgidir; metinde ters tırnak ve dolar-süslü parantez kullanmayın. */
window.COURSE.modules[4] = {
  id: 5,
  title: "Adım Adım Stratejik Yol Haritası Kurgulamak",
  short: "Stratejik Yol Haritası",
  desc: "Tedarik zinciri stratejisinden değer ağacına, hareketsizlik maliyetinden OKR'ye, puanlama çalıştayından değer-karmaşıklık matrisine ve yönetim kuruluna sunulacak 36 aylık yol haritasına.",
  sections: [
    /* ---------------------------------------------------------------- 1 */
    {
      title: "Strateji Önce, Teknoloji Sonra: Değer Ağacı",
      html: `
<div class="callout info"><h4>Bu modülde öğrenecekleriniz</h4><ul>
  <li>Tedarik zinciri stratejinizi (maliyet liderliği, çeviklik, dayanıklılık, sürdürülebilirlik) yapay zeka fırsatlarına bağlamak ve bir değer sürücü ağacıyla EBITDA'dan SKU düzeyine inmek.</li>
  <li>Bir iş ihtiyacını temel çizgi ölçümü ve TL bazında hareketsizlik maliyetiyle yazmak; belirsiz bir niyeti SMART hedefe ve OKR'ye dönüştürmek.</li>
  <li>SCOR süreç alanlarına göre kullanım alanı kataloğu çıkarmak, sinerjileri görmek ve çapraz fonksiyonlu bir puanlama çalıştayını önyargılardan arındırarak yönetmek.</li>
  <li>Puanları değer-karmaşıklık matrisine yerleştirip 0–6, 6–18 ve 18–36 aylık dalgalardan oluşan, bütçesi ve yetenek temelleri belli bir yol haritası kurmak ve bunu tek sayfada yönetim kuruluna sunmak.</li>
</ul></div>
<p class="intro">Yapay zeka programlarının önemli bir kısmı, teknoloji yanlış olduğu için değil, şirketin neyi neden iyileştirmek istediği hiç netleşmediği için sönümlenir. "Bir YZ projemiz olsun" diye başlayan program, ilk bütçe kesintisinde ilk kesilen kalem olur; "EBITDA'ya 40 milyon TL katkı" diye başlayan program ise korunur. Bu bölüm, yol haritasının ilk taşını, yani strateji ile finansal sonuç arasındaki köprüyü kurar.</p>

<h3>Tedarik zinciri stratejisi YZ önceliklerini belirler</h3>
<p>Her şirketin tedarik zinciri, açıkça yazılmış olsun ya da olmasın, bir rekabet önceliğine hizmet eder. Marshall Fisher'ın Harvard Business Review'da yayımlanan klasik makalesi "What Is the Right Supply Chain for Your Product?" bu ayrımı netleştirir: talebi öngörülebilir, ömrü uzun, marjı düşük <strong>fonksiyonel ürünler</strong> verimli (fiziksel maliyeti düşük) bir zincir ister; talebi belirsiz, ömrü kısa, marjı yüksek <strong>yenilikçi ürünler</strong> ise duyarlı (pazara hızlı yanıt veren) bir zincir ister. Son yıllarda bu iki eksene dayanıklılık ve sürdürülebilirlik de eklendi. Aynı YZ yeteneği, bu dört önceliğin her birinde farklı bir değer yaratır; bu yüzden fırsat listesine strateji filtresinden bakmadan başlamamalısınız.</p>
<div class="tbl-wrap"><table>
  <thead><tr><th>Stratejik öncelik</th><th>Tedarik zincirinde ne demek?</th><th>Öne çıkan YZ fırsatları</th><th>Kuzey yıldızı metrikler</th></tr></thead>
  <tbody>
    <tr><th>Maliyet liderliği</th><td>Birim başına toplam teslim maliyetini düşürmek; ölçek, kapasite kullanımı, standartlaşma</td><td>Harcama analitiği, navlun fatura denetimi, rota ve yükleme optimizasyonu, üretim çizelgeleme</td><td>Satılan malın maliyeti (SMM) içinde lojistik payı, ton-km maliyeti, OEE</td></tr>
    <tr><th>Çeviklik (duyarlılık)</th><td>Talep değişimine hızlı yanıt; kısa tedarik süresi, esnek kapasite</td><td>Talep algılama, YZ destekli talep tahmini, dinamik güvenlik stoğu, sipariş vaat (ATP) optimizasyonu</td><td>Dolum oranı, OTIF, sipariş çevrim süresi, tahmin doğruluğu</td></tr>
    <tr><th>Dayanıklılık</th><td>Kesintiyi önceden görmek, absorbe etmek ve hızla toparlanmak</td><td>Tedarikçi risk izleme, kontrol kulesi, dijital ikiz ile senaryo analizi, alternatif kaynak önerisi</td><td>Toparlanma süresi, tek kaynaklı kritik malzeme sayısı, risk altındaki ciro</td></tr>
    <tr><th>Sürdürülebilirlik</th><td>Emisyonu, israfı ve uyum riskini azaltmak</td><td>Kapsam 3 veri toplama ve sınıflandırma, mod değişimi (karayolundan demiryoluna) analizi, fire tahmini</td><td>ton CO2e / ton ürün, fire oranı, AB müşterisi uyum puanı</td></tr>
  </tbody>
</table></div>
<p>Pratikte şirketlerin çoğu bir karışım izler: ana kategoride maliyet liderliği, yeni ürün serisinde çeviklik, ihracat kanalında dayanıklılık ve uyum. Yapmanız gereken, yönetim kuruluyla bu dengenin bugünkü ağırlığını açıkça konuşmaktır. Çünkü 5. bölümde göreceğiniz "Stratejik Uyum" puanı, ancak strateji yazılıysa tutarlı verilebilir.</p>

<h3>Değer sürücü ağacı: EBITDA'dan SKU'ya</h3>
<p><strong>Değer sürücü ağacı (value driver tree)</strong>, en tepedeki finansal sonucu, onu oluşturan ve yönetilebilen operasyonel sürücülere ayrıştıran bir şemadır. Finans ekiplerinin uzun süredir kullandığı bu yapı, YZ fırsatlarını "güzel fikir" olmaktan çıkarıp bilançodaki bir kaleme bağlar. Tedarik zinciri için iki ana kol vardır: kârlılık (EBITDA) ve işletme sermayesi.</p>
<ol>
  <li><strong>Seviye 1 – Finansal sonuç:</strong> EBITDA ve işletme sermayesi; ikisi birlikte sermaye getirisini (ROCE) belirler.</li>
  <li><strong>Seviye 2 – Finansal kalemler:</strong> EBITDA tarafında ciro, SMM, lojistik ve depo giderleri; işletme sermayesi tarafında stok, alacaklar ve borçlar. Nakit dönüşüm döngüsü (stok gün sayısı + alacak gün sayısı − borç gün sayısı) bu kolun özet göstergesidir.</li>
  <li><strong>Seviye 3 – Operasyonel sürücüler:</strong> ciro için dolum oranı ve kayıp satış; SMM için satın alma fiyatı ve fire; lojistik için navlun birim maliyeti ve acil sevkiyat payı; stok için güvenlik stoğu, döngü stoğu ve yavaş dönen stok.</li>
  <li><strong>Seviye 4 – SKU ve süreç düzeyi:</strong> tahmin hatası (MAPE), tedarik süresi ve değişkenliği, MOQ, sipariş sıklığı, stok doğruluğu, rota başına doluluk.</li>
</ol>
<p>YZ genellikle 4. seviyede çalışır; değer ise 1. seviyede raporlanır. Ağaç, ikisinin arasındaki zinciri görünür kılar: "tahmin hatası 8 puan düşerse güvenlik stoğu ne kadar azalır, bu stokun taşıma maliyeti EBITDA'ya ne katar?" sorusu ancak bu zincir kuruluysa cevaplanabilir.</p>

<h3>Sahadan örnek: Bir gıda üreticisinin değer ağacı (temsili örnek)</h3>
<p>Bu modül boyunca aynı temsili şirketi izleyeceğiz: Manisa'da fabrikası, Gebze ve Ankara'da dağıtım depoları olan, cirosunun beşte birini AB'deki perakende zincirlerine ihracattan elde eden bir gıda üreticisi. Yıllık ciro 4,2 milyar TL, ortalama stok 520 milyon TL, envanter devir hızı yılda yaklaşık 6.</p>
<div class="tbl-wrap"><table>
  <thead><tr><th>Seviye 1</th><th>Seviye 2</th><th>Seviye 3 sürücü</th><th>Seviye 4 (SKU/süreç)</th><th>Aday YZ yeteneği</th></tr></thead>
  <tbody>
    <tr><th>EBITDA</th><td>Ciro</td><td>Stoksuzluk kaynaklı kayıp satış</td><td>Top 300 SKU'da tahmin hatası, depo stok doğruluğu</td><td>YZ destekli talep tahmini, döngüsel sayım önceliklendirme</td></tr>
    <tr><th>EBITDA</th><td>Lojistik gideri</td><td>Acil sevkiyat payı, navlun fatura hataları</td><td>Rota doluluk oranı, fatura-sözleşme uyumsuzluğu</td><td>Navlun fatura denetimi, yükleme optimizasyonu</td></tr>
    <tr><th>İşletme sermayesi</th><td>Stok</td><td>Güvenlik stoğu ve yavaş dönen stok</td><td>SKU başına talep ve tedarik süresi değişkenliği, MOQ</td><td>Dinamik güvenlik stoğu, çok kademeli stok optimizasyonu</td></tr>
    <tr><th>İşletme sermayesi</th><td>Borçlar</td><td>Tedarikçi ödeme vadeleri</td><td>Sözleşme dışı (maverick) harcama</td><td>Harcama analitiği ve sözleşme uyum izleme</td></tr>
  </tbody>
</table></div>
<p>Ağacı çizen ekip ilk kez şunu fark eder: tartışılan on beş YZ fikrinden dördü hiçbir dala bağlanamamaktadır. Bu fikirler kötü olmayabilir, ama yol haritasında yer almaları için önce hangi değeri ürettiklerini göstermeleri gerekir.</p>

<h3>Ne zaman işe yaramaz?</h3>
<p>Değer ağacı, sürücüler arasındaki ilişki bilinmiyorsa sahte bir kesinlik yaratır. Örneğin "tahmin doğruluğu 1 puan artarsa stok %X düşer" ilişkisi her SKU grubunda farklıdır; ABC/XYZ analizinde X sınıfı (istikrarlı) ürünlerde etki küçük, Z sınıfında (düzensiz) büyük olabilir. Ağacı bir kez çizip duvara asmak yerine her bölüm sonunda ve her çalıştayda güncelleyin; ilişkileri Finans ile birlikte doğrulayın.</p>

<div class="callout"><h4>Liderin soruları</h4><ul>
  <li>Şirketimizin tedarik zinciri stratejisi yazılı mı ve dört öncelik arasındaki ağırlık son bir yılda değişti mi?</li>
  <li>Masadaki her YZ fikrini değer ağacında bir dala bağlayabiliyor muyuz? Bağlanamayanlar için kimin sorumluluğu var?</li>
  <li>Ağaçtaki 3. ve 4. seviye ilişkileri kim doğruladı: tedarik zinciri mi, Finans mı, ikisi birlikte mi?</li>
</ul></div>
<div class="callout ok"><h4>Akılda kalacaklar</h4><ul>
  <li>Teknoloji listesine değil, stratejiye bakarak başlayın: maliyet liderliği, çeviklik, dayanıklılık ve sürdürülebilirlik farklı YZ önceliklerine yol açar.</li>
  <li>Değer sürücü ağacı, SKU düzeyindeki bir iyileşmeyi EBITDA ve işletme sermayesine bağlayan köprüdür.</li>
  <li>Ağaçta yeri olmayan bir fikir, değeri gösterilene kadar yol haritasına girmez.</li>
  <li>Sürücüler arası ilişkileri Finans ile doğrulayın ve düzenli güncelleyin.</li>
</ul></div>`
    },
    /* ---------------------------------------------------------------- 2 */
    {
      title: "İş İhtiyacı, Temel Çizgi ve Hareketsizlik Maliyeti",
      html: `
<p class="intro">Yatırım komitesi "bu proje ne kazandırır?" diye sorar; asıl sorulması gereken "hiçbir şey yapmazsak her ay ne kaybediyoruz?" sorusudur. İyi yazılmış bir iş ihtiyacı, bu kaybı bugünkü gerçek değerlerle ölçer ve TL'ye çevirir. Bu bölüm, yol haritasındaki her satırın dayanacağı problem tanımını kurmayı öğretir.</p>

<h3>Çözümden değil, sorundan başlamak</h3>
<p>Yöneticilerin en sık düştüğü tuzak, bir çözümü sorun gibi yazmaktır: "Depoya YZ destekli sayım sistemi kurmalıyız" bir sorun değil, bir çözüm önerisidir. Sorun, bu sistemin neyi düzelteceğidir. Yuvarlak ifadeler de aynı derecede zararlıdır; "verimliliği artırmak" veya "dijitalleşmek" hiçbir yatırım kararını taşımaz.</p>
<div class="compare">
  <div class="no"><b>Yanlış</b>"Depo süreçlerimizi dijitalleştirmek istiyoruz."</div>
  <div class="yes"><b>Doğru</b>"Gebze deposunda stok sayım hataları nedeniyle acil siparişlerin %18'i iptal ediliyor; bu durum yıllık yaklaşık 95 milyon TL ciro kaybına ve iki büyük perakende müşterimizin tedarikçi puanımızı düşürmesine yol açıyor." (rakamlar temsilidir)</div>
</div>

<h3>Problem ifadesi şablonu</h3>
<p>Aşağıdaki altı alanlı şablon, fikir kartlarının ve çalıştay belgelerinin ortak dili olsun. Her alan doldurulmadan bir fikir puanlamaya alınmasın.</p>
<div class="tbl-wrap"><table>
  <thead><tr><th>Alan</th><th>Soru</th><th>Örnek (temsili)</th></tr></thead>
  <tbody>
    <tr><th>1. Kapsam</th><td>Hangi süreç, hangi ürün grubu, hangi lokasyon?</td><td>Gebze ve Ankara depoları, kuru gıda kategorisi, perakende kanalı</td></tr>
    <tr><th>2. Belirti</th><td>Ne oluyor, kim etkileniyor?</td><td>Sistem stok gösteriyor ama raf boş; sipariş toplamada eksik çıkıyor, müşteri siparişi iptal ediliyor</td></tr>
    <tr><th>3. Metrik ve temel çizgi</th><td>Hangi metrik, son 12 aydaki değeri ne?</td><td>Stok doğruluğu %85; perakende OTIF %86; stok kaynaklı iptal oranı %18</td></tr>
    <tr><th>4. Finansal etki</th><td>TL olarak yıllık etkisi ne?</td><td>Kayıp brüt kâr, ceza kesintileri, acil navlun: yılda yaklaşık 34 milyon TL</td></tr>
    <tr><th>5. Neden şimdi?</th><td>Beklemenin bedeli ne, hangi pencere kapanıyor?</td><td>İki zincirin yıllık tedarikçi değerlendirmesi ilk çeyrekte; puan düşerse raf alanı kaybı riski</td></tr>
    <tr><th>6. Kapsam dışı</th><td>Neyi bu iş kapsamında çözmüyoruz?</td><td>Fabrika hammadde deposu ve ihracat konsolidasyon alanı ikinci dalgaya bırakıldı</td></tr>
  </tbody>
</table></div>

<h3>Temel çizgi (baseline) ölçümü: kurallar</h3>
<p><strong>Temel çizgi (baseline)</strong>, iyileştirmeyi ölçeceğiniz başlangıç değeridir. Temel çizgisi olmayan bir proje, bittiğinde başarısını kanıtlayamaz; Modül 6'da ROI hesabı yaparken bu eksikliğin bedelini görürsünüz. Sağlam bir temel çizgi için şu kuralları uygulayın:</p>
<ol>
  <li><strong>Tanımı yazılı hale getirin.</strong> OTIF'i kim, hangi formülle ölçüyor? "Zamanında" müşterinin talep ettiği tarih mi, onaylanan tarih mi? Tanım değişirse karşılaştırma anlamsızlaşır.</li>
  <li><strong>En az 12 ay geriye bakın.</strong> Gıda, içecek ve beyaz eşya gibi mevsimsel kategorilerde Ramazan, bayram, yaz sezonu ve kampanya dönemleri tek ayda bile metrikleri oynatır.</li>
  <li><strong>Veri kaynağını ve sahibini belirleyin.</strong> ERP raporu mu, depo yönetim sistemi mi, Excel mi? Her metriğin bir sahibi olsun.</li>
  <li><strong>Olağandışı dönemleri işaretleyin, silmeyin.</strong> Bir liman grevi veya hammadde krizi dönemini ayrı etiketleyin; modelleme ve karşılaştırmada bu bilgiye ihtiyacınız olacak.</li>
  <li><strong>Karşılaştırma grubunu baştan tasarlayın.</strong> Mümkünse pilot depo ile benzer bir kontrol deposunu aynı dönemde izleyin; aksi halde piyasadaki genel iyileşmeyi projeye yazarsınız.</li>
</ol>

<h3>Sahadan örnek: Hareketsizlik maliyeti hesabı (temsili örnek)</h3>
<p><strong>Hareketsizlik maliyeti (cost of inaction)</strong>, hiçbir şey yapılmazsa her dönem kaybedilmeye devam edecek tutardır; yatırım kararının asıl karşılaştırma noktası budur. Temsili gıda üreticimiz için hesap şöyle:</p>
<div class="tbl-wrap"><table>
  <thead><tr><th>Kalem</th><th>Hesap</th><th>Yıllık etki (TL)</th></tr></thead>
  <tbody>
    <tr><th>Kayıp brüt kâr</th><td>Stok kaynaklı iptal edilen 95 M TL ciro × %28 brüt marj</td><td>26.600.000</td></tr>
    <tr><th>Müşteri ceza kesintileri</th><td>Perakende zincirlerinin eksik teslimat kesintileri (son 12 ay faturalarından)</td><td>4.100.000</td></tr>
    <tr><th>Acil navlun</th><td>İptali önlemek için yapılan ekspres sevkiyatların normal navluna göre farkı</td><td>3.200.000</td></tr>
    <tr><th>İhtiyaç fazlası stok taşıma maliyeti</th><td>Güven eksikliğiyle tutulan 60 M TL fazla stok × %35 yıllık taşıma maliyeti oranı</td><td>21.000.000</td></tr>
    <tr><th>Toplam</th><td></td><td><strong>≈ 54.900.000 (ayda ≈ 4,6 M TL)</strong></td></tr>
  </tbody>
</table></div>
<p>Bu tablodan üç ders çıkar. Birincisi, toplam rakamın tamamı geri kazanılamaz; ulaşılabilir pay (ör. %40, yani yılda yaklaşık 22 milyon TL) Finans ile birlikte belirlenmeli ve hedefe bu yazılmalıdır. İkincisi, 60 milyon TL'lik fazla stok bir kerelik nakit serbest bırakma fırsatıdır; her yıl tekrar eden kazanç bunun taşıma maliyetidir. Üçüncüsü, yüksek enflasyon ve finansman maliyeti dönemlerinde taşıma maliyeti oranı yükselir; oranı her bütçe döneminde Finans ile güncelleyin. Kararı erteleyen bir komiteye "her ay bekleme yaklaşık 1,8 milyon TL'lik ulaşılabilir değerden vazgeçmek demek" diyebilmek, tartışmanın yönünü değiştirir.</p>

<h3>Ne zaman işe yaramaz? Olasılığa bağlı kayıplar</h3>
<p>Her sorun düzenli bir aylık kayıp üretmez. Tedarikçi iflası, liman kapanması veya AB müşterisinin yeni bir sürdürülebilirlik şartını karşılayamamak gibi riskler belki hiç gerçekleşmez, ama gerçekleşirse çok büyük bir etki yaratır. Bu tür sorunlarda hareketsizlik maliyetini "olasılık × etki" ile, yani beklenen kayıp olarak yazın: örneğin yıllık %10 olasılıkla gerçekleşecek ve 80 milyon TL ciro kaybına yol açacak bir kesinti, brüt marj %28 ise yılda yaklaşık 2,2 milyon TL beklenen kâr kaybı demektir. Bu rakam kesin değildir; varsayımları açıkça yazın ve senaryoyu yönetim kurulunun risk iştahıyla birlikte tartışın. Uyum gerektiren konularda (ör. SKDM veya müşteri tedarikçi davranış kuralları) güncel resmi kaynaktan teyit almadan tutar yazmayın.</p>
<div class="callout"><h4>Sık yapılan hatalar</h4><ul>
  <li><strong>Ciroyu kâr gibi saymak.</strong> Kayıp satışın etkisi brüt marj kadardır; cironun tamamını yazmak etkiyi birkaç kat şişirir ve Finans'ın güvenini ilk toplantıda kaybettirir.</li>
  <li><strong>Aynı kaybı iki kez saymak.</strong> Kayıp satış ile ceza kesintisi aynı siparişten doğabilir; kesintinin iptal edilen siparişe mi, eksik sevkiyata mı ait olduğunu ayırın.</li>
  <li><strong>Temel çizgiyi proje başladıktan sonra ölçmek.</strong> Ekip dikkat ettiği için metrikler zaten iyileşmeye başlar ve gerçek etki görünmez olur.</li>
  <li><strong>Hareketsizliği sıfır maliyetli sanmak.</strong> Rakip iyileşirken yerinizde saymak, pazar payı ve raf alanı kaybı olarak geri döner.</li>
</ul></div>
<div class="callout ok"><h4>Akılda kalacaklar</h4><ul>
  <li>Sorunu çözümden ayırın: kapsam, belirti, metrik, TL etkisi, neden şimdi ve kapsam dışı.</li>
  <li>Temel çizgi en az 12 aylık, tanımı yazılı ve sahibi belli olmalıdır.</li>
  <li>Hareketsizlik maliyetini brüt marj, taşıma maliyeti ve ceza kalemleriyle hesaplayın; ulaşılabilir payı Finans'la belirleyin.</li>
  <li>Bir kerelik nakit etkisini tekrarlayan kâr etkisinden ayırın.</li>
</ul></div>`
    },
    /* ---------------------------------------------------------------- 3 */
    {
      title: "SMART Hedefler, OKR ve Öncü Göstergeler",
      html: `
<p class="intro">Sorun ve hareketsizlik maliyeti yazıldıktan sonra sıra "ne zaman, neyi, ne kadar" sorusuna gelir. SMART bir hedef tek bir sonucu netleştirir; OKR ise o sonuca giden yolu ölçülebilir kilometre taşlarına böler. İkisini doğru kullanan yönetici, projenin daha ilk haftalarında yolda olup olmadığını bilir.</p>

<h3>SMART: tek bir hedefi netleştirmek</h3>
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
<p class="muted">Not: R harfi çoğu kaynakta "Relevant" (ilgili, anlamlı) olarak geçer; bu derste kullanılan "Result-oriented" (sonuç odaklı) yaygın bir varyanttır. İkisi de hedefin bir iş sonucuna hizmet etmesini ister.</p>
<div class="callout info"><h4>Örnek</h4><p>"Mevcut personel sayısını artırmadan, 2027'nin 2. çeyreğine kadar Gebze ve Ankara depolarında stok doğruluğunu %85'ten %98'e çıkarmak ve stok kaynaklı sipariş iptallerini %18'den %5'in altına indirmek." (rakamlar temsilidir)</p></div>

<h3>OKR: hedefi anahtar sonuçlara bölmek</h3>
<p><strong>OKR (Objectives and Key Results – Amaçlar ve Anahtar Sonuçlar)</strong>, Intel'de Andy Grove'un geliştirdiği, John Doerr'un "Measure What Matters" kitabıyla yaygınlaşan bir hedef yönetimi yöntemidir. Yapısı basittir: bir <strong>amaç</strong> (nitel, ilham veren, yönü gösteren bir cümle) ve onu ölçen 3–5 <strong>anahtar sonuç</strong> (sayısal, tarihli, doğrulanabilir). OKR'ler genellikle çeyreklik döngülerle izlenir ve şeffaf tutulur; böylece farklı ekiplerin hedefleri birbirine bağlanır.</p>
<p>SMART ile OKR rakip değil, tamamlayıcıdır. SMART bir hedefin kalitesini test eden bir kontrol listesidir; OKR ise bir hedefler sistemidir. İyi yazılmış her anahtar sonuç aslında küçük bir SMART hedeftir. Doerr'un anlattığı ayrım da önemlidir: <strong>taahhüt edilen (committed)</strong> OKR'ler tamamen tutturulmalıdır; <strong>iddialı (aspirational)</strong> OKR'lerde kısmi başarı da değerlidir. YZ programlarında operasyonel servis hedeflerini taahhüt, yeni yetenek hedeflerini iddialı olarak işaretlemek beklentileri doğru yönetir.</p>
<div class="callout info"><h4>Temsili OKR: Depo stok güvenilirliği (2027 1. yarıyıl)</h4>
<p><strong>Amaç:</strong> Perakende müşterilerimiz için "sistemde varsa rafta vardır" güvenini kurmak.</p>
<ul>
  <li><strong>AS1:</strong> Stok doğruluğunu iki depoda %85'ten %98'e çıkarmak (gecikmeli gösterge).</li>
  <li><strong>AS2:</strong> Perakende kanalında OTIF'i %86'dan %94'e çıkarmak (gecikmeli gösterge).</li>
  <li><strong>AS3:</strong> YZ'nin önceliklendirdiği döngüsel sayım listesinin haftalık tamamlanma oranını en az %95'te tutmak (öncü gösterge).</li>
  <li><strong>AS4:</strong> Mal kabulde barkod okutulmadan sisteme girilen palet oranını %12'den %2'ye indirmek (öncü gösterge).</li>
</ul></div>

<h3>Öncü ve gecikmeli göstergeler</h3>
<p><strong>Gecikmeli gösterge (lagging indicator)</strong> sonucu gösterir ama geç gelir: OTIF, envanter devir hızı, EBITDA. <strong>Öncü gösterge (leading indicator)</strong> sonucu önceden haber veren ve ekibin doğrudan etkileyebildiği davranış ya da girdi ölçüsüdür. Bir YZ projesinde gecikmeli göstergeler aylar sonra hareket eder; yalnızca onlara bakan bir yönlendirme komitesi, sorunu ancak bütçe harcandıktan sonra görür.</p>
<div class="tbl-wrap"><table>
  <thead><tr><th>Proje</th><th>Öncü göstergeler (haftalık)</th><th>Gecikmeli göstergeler (aylık/çeyreklik)</th></tr></thead>
  <tbody>
    <tr><th>YZ destekli talep tahmini</th><td>Planlamacının model önerisini kabul oranı, ana veri tamlık oranı, haftalık MAPE</td><td>Dolum oranı, stok gün sayısı, kayıp satış</td></tr>
    <tr><th>Döngüsel sayım önceliklendirme</th><td>Sayım listesi tamamlanma oranı, sayım farkı bulunan lokasyon oranı</td><td>Stok doğruluğu, stok kaynaklı iptal oranı</td></tr>
    <tr><th>Navlun fatura denetimi</th><td>Otomatik eşleşen fatura oranı, itiraz edilen fatura sayısı</td><td>Geri kazanılan navlun tutarı, ton-km maliyeti</td></tr>
  </tbody>
</table></div>

<h3>İyi ve kötü hedef örnekleri</h3>
<div class="tbl-wrap"><table>
  <thead><tr><th>Kötü hedef</th><th>Sorun</th><th>İyi hedef (temsili)</th></tr></thead>
  <tbody>
    <tr><th>"Tedarikçi performansını önemli ölçüde iyileştirmek."</th><td>Metrik, temel çizgi ve tarih yok</td><td>"Tedarikçi OTIF'ini 2027 Q2'ye kadar %82'den %92'ye çıkarmak."</td></tr>
    <tr><th>"Talep tahmininde YZ kullanmak."</th><td>Hedef değil, araç seçimi</td><td>"Top 300 SKU'da haftalık MAPE'yi 2027 sonuna kadar %38'den %28'e indirmek ve stok gün sayısını 46'dan 40'a düşürmek."</td></tr>
    <tr><th>"Stok doğruluğunu %100 yapmak."</th><td>Ulaşılabilir değil; ekip baştan inanmaz</td><td>"Stok doğruluğunu iki depoda 9 ayda %85'ten %98'e çıkarmak."</td></tr>
    <tr><th>"Model doğruluğunu %95'e çıkarmak."</th><td>Bir iş sonucuna bağlı değil</td><td>"Fire tahminiyle son kullanma tarihi kaynaklı imhayı yılda 6 M TL'den 3,5 M TL'ye indirmek."</td></tr>
    <tr><th>"Navlun maliyetini %15 azaltmak." (piyasa navlunu %30 artarken)</th><td>Dış etken kontrol edilmemiş</td><td>"Endeksli navlun birim maliyetini piyasa endeksine göre 4 puan daha düşük tutmak."</td></tr>
  </tbody>
</table></div>

<h3>Hedefleri kademelendirmek: şirketten projeye</h3>
<p>Proje OKR'si havada asılı kalmamalıdır. İyi bir yapı üç kademelidir: şirket düzeyinde bir amaç (ör. "işletme sermayesini serbest bırakarak büyümeyi kendi nakdimizle finanse etmek"), tedarik zinciri düzeyinde onu destekleyen bir amaç (ör. "stok gün sayısını servis seviyesinden ödün vermeden azaltmak") ve proje düzeyinde ölçülebilir anahtar sonuçlar. Her kademe bir üsttekinin anahtar sonuçlarından birine bağlanır. Bu zincir, 1. bölümdeki değer ağacının hedef diline çevrilmiş hâlidir. Puanlama çalıştayında "Stratejik Uyum" boyutuna 5 puan vermek isteyen biri, projenin hangi şirket OKR'sine bağlandığını gösterebilmelidir; gösteremiyorsa puan en fazla 3 olmalıdır.</p>
<div class="callout"><h4>Sık yapılan hatalar</h4><ul>
  <li><strong>Çok fazla anahtar sonuç.</strong> Bir amaç altında 8–10 anahtar sonuç, odağı dağıtır; 3–5 ile sınırlayın.</li>
  <li><strong>Faaliyeti sonuç sanmak.</strong> "Modeli canlıya almak" bir faaliyettir; anahtar sonuç, canlıya almanın yarattığı ölçülebilir değişimdir.</li>
  <li><strong>OKR'yi performans primine doğrudan bağlamak.</strong> İddialı hedefler o zaman bilinçli olarak düşük yazılır.</li>
</ul></div>
<div class="callout ok"><h4>Akılda kalacaklar</h4><ul>
  <li>SMART bir hedefin kalite testidir; OKR ise amaç ve 3–5 anahtar sonuçtan oluşan bir hedef sistemidir.</li>
  <li>Her YZ projesi en az bir öncü ve bir gecikmeli gösterge ile izlenmelidir.</li>
  <li>Araç seçimi hedef değildir; hedef her zaman bir iş sonucunu ölçer.</li>
  <li>Dış etkenlerin (piyasa navlunu, kur) etkisini hedefin tanımında ayrıştırın.</li>
</ul></div>`
    },
    /* ---------------------------------------------------------------- 4 */
    {
      title: "Fırsat Keşfi: SCOR Kataloğu ve Sinerji Haritası",
      html: `
<p class="intro">Hedef netleşince, ona hizmet edebilecek tüm yapay zeka ve analitik yeteneklerini masaya yatırma zamanı gelir. Bu adımda önce kısıtlamaları bir kenara bırakıp geniş düşünün; eleme puanlama çalıştayında yapılacak. Ama geniş düşünmek dağınık düşünmek demek değildir: SCOR modeli size tüm tedarik zincirini eksiksiz tarayacak bir harita verir.</p>

<h3>Önce genişlet, sonra daralt</h3>
<p>İngiltere Tasarım Konseyi'nin (Design Council) yaygınlaştırdığı <strong>Çift Elmas (Double Diamond)</strong> yaklaşımı, keşfin iki aşamalı olduğunu hatırlatır: önce seçenekleri genişletirsiniz (ıraksak düşünme), sonra eleyip odaklanırsınız (yakınsak düşünme). Yöneticilerin sık yaptığı hata, ilk akla gelen fikri hemen değerlendirmeye başlamaktır. Bu bölüm genişletme aşamasıdır; 5. ve 6. bölümler daraltma aşamasıdır.</p>
<p>Bir problemi parçalara bölün ve her parçayı uygun teknolojiyle eşleştirin:</p>
<div class="cards-3">
  <div><b>Kök nedeni bulmak</b>Süreç madenciliği: sistem kayıtlarından sürecin gerçekte nasıl aktığını ve nerede tıkandığını gösterir (Modül 2).</div>
  <div><b>Harcamaları sınıflandırıp izlemek</b>YZ destekli harcama analitiği: binlerce fatura satırını kategoriye ayırır, sözleşme dışı harcamayı görünür kılar.</div>
  <div><b>Gelecekteki ağ değişikliklerini test etmek</b>Dijital ikiz: yeni depo, yeni tedarikçi veya kesinti senaryolarını gerçek dünyayı riske atmadan dener (Modül 3).</div>
</div>

<h3>SCOR süreç alanlarına göre kullanım alanı kataloğu</h3>
<p><strong>SCOR modeli (Supply Chain Operations Reference)</strong>, bugün ASCM (Association for Supply Chain Management) tarafından yürütülen, tedarik zinciri süreçleri için ortak bir dil ve referans çerçevesidir. Klasik sürümü altı süreç alanı tanımlar: Planla, Kaynak Sağla, Üret, Teslim Et, İade Et ve bunları destekleyen Etkinleştir (Enable). Daha yeni "SCOR Digital Standard" sürümü bu yapıyı genişletip bazı alanları yeniden adlandırmıştır; güncel yapı için ASCM kaynaklarına bakın. Fırsat keşfi için klasik beş operasyonel alan yeterli ve herkesçe anlaşılır bir tarama ızgarasıdır.</p>
<p>Aşağıdaki katalogda son sütun, Gartner'ın analitik olgunluk basamaklarını (betimleyici → tanısal → kestirimci → kuralcı) gösterir. Bu bilgi, karmaşıklık puanının ilk ipucudur: kuralcı (ne yapmalıyız?) çözümler genellikle betimleyici (ne oldu?) çözümlerden daha fazla veri, entegrasyon ve değişim yönetimi gerektirir.</p>
<div class="tbl-wrap"><table>
  <thead><tr><th>SCOR alanı</th><th>Tipik sorun</th><th>YZ kullanım alanı</th><th>Ana veri</th><th>Olgunluk basamağı</th></tr></thead>
  <tbody>
    <tr><th>Planla</th><td>Yüksek tahmin hatası, S&amp;OP'de tek sayı yok</td><td>YZ destekli talep tahmini, talep algılama, dinamik güvenlik stoğu</td><td>Satış geçmişi, kampanya takvimi, fiyat, hava durumu</td><td>Kestirimci → kuralcı</td></tr>
    <tr><th>Kaynak Sağla</th><td>Sözleşme dışı harcama, tedarikçi gecikmeleri</td><td>Harcama sınıflandırma, tedarikçi risk izleme, sözleşme maddesi çıkarımı (üretken YZ)</td><td>Satın alma siparişleri, faturalar, sözleşmeler, dış risk haberleri</td><td>Betimleyici → kestirimci</td></tr>
    <tr><th>Üret</th><td>Plansız duruş, ürün geçişlerinde kayıp</td><td>Kestirimci bakım, çizelgeleme optimizasyonu, görüntü ile kalite kontrol</td><td>Sensör (IoT) verisi, bakım kayıtları, üretim emirleri</td><td>Kestirimci → kuralcı</td></tr>
    <tr><th>Teslim Et</th><td>Düşük araç doluluğu, stok doğruluğu, navlun fatura hataları</td><td>Rota ve yükleme optimizasyonu, döngüsel sayım önceliklendirme, navlun fatura denetimi</td><td>Sevkiyat ve rota verisi, depo yönetim sistemi kayıtları, taşıyıcı faturaları</td><td>Tanısal → kuralcı</td></tr>
    <tr><th>İade Et</th><td>İade nedeni belirsiz, iade işleme yavaş</td><td>İade nedeni sınıflandırma (doğal dil işleme), iade tahmini, yeniden satış kararı</td><td>İade formları, müşteri yorumları, kalite kayıtları</td><td>Tanısal → kestirimci</td></tr>
    <tr><th>Etkinleştir</th><td>Dağınık ana veri, raporlama yükü</td><td>Ana veri tekilleştirme, kurumsal bilgi asistanı (RAG), otomatik raporlama</td><td>Malzeme ve tedarikçi ana verisi, prosedürler</td><td>Betimleyici</td></tr>
  </tbody>
</table></div>

<h3>Sinerji haritası: veri ve platform ortaklığı</h3>
<p>Aynı veri varlığının veya platformun birden fazla kullanım alanına hizmet ettiği noktalar <strong>sinerji noktalarıdır</strong>. Satın almada kurulan süreç madenciliği altyapısı ve veri bağlantıları, depo ve finans süreçlerinde de kullanılabilir; ikinci kullanımın maliyeti ilkinden çok daha düşüktür. Sinerji haritası, satırlarda ortak varlıkları, sütunlarda kullanım alanlarını gösteren basit bir tablodur:</p>
<div class="tbl-wrap"><table>
  <thead><tr><th>Ortak varlık</th><th>Talep tahmini</th><th>Döngüsel sayım</th><th>Navlun denetimi</th><th>Kontrol kulesi</th><th>Dijital ikiz</th></tr></thead>
  <tbody>
    <tr><th>Temiz malzeme ana verisi (birim, ambalaj, ölçü)</th><td>Gerekli</td><td>Gerekli</td><td>Yararlı</td><td>Gerekli</td><td>Gerekli</td></tr>
    <tr><th>Doğru stok verisi</th><td>Gerekli</td><td>Üretir</td><td>—</td><td>Gerekli</td><td>Gerekli</td></tr>
    <tr><th>Sevkiyat ve rota veri katmanı</th><td>Yararlı</td><td>—</td><td>Gerekli</td><td>Gerekli</td><td>Gerekli</td></tr>
    <tr><th>Talep tahmini çıktısı</th><td>Üretir</td><td>Yararlı</td><td>—</td><td>Gerekli</td><td>Gerekli</td></tr>
    <tr><th>Belge okuma ve dil modeli platformu</th><td>—</td><td>—</td><td>Gerekli</td><td>Yararlı</td><td>—</td></tr>
  </tbody>
</table></div>
<p>Bu tablo iki şeyi hemen gösterir. Birincisi, temiz malzeme ana verisi beş kullanım alanından dördü için ön koşuldur; yani bir "proje" değil, bir <strong>yetenek temelidir</strong> ve yol haritasında ayrı bütçelenmelidir. İkincisi, döngüsel sayım projesi doğru stok verisini "üretir"; bu veri daha sonra talep tahmini, kontrol kulesi ve dijital ikiz için girdi olur. Dolayısıyla bu proje yalnızca kendi değeriyle değil, açtığı yollarla da değerlendirilmelidir.</p>

<h3>Sahadan örnek: Fikir kartları (temsili örnek)</h3>
<p>Temsili gıda üreticimizde iki haftalık keşif sürecinde tedarik zinciri, satın alma, üretim, finans ve BT'den 23 fikir toplandı. Her fikir tek sayfalık bir <strong>fikir kartına</strong> yazıldı: çözdüğü problem (2. bölümdeki şablonla), kullanacağı veri, çıktıyı kullanacak kişi, değer ağacındaki dalı ve tahmini etki. Kartlar SCOR alanlarına göre gruplanınca dört fikrin aynı sorunu farklı adlarla tarif ettiği görüldü ve birleştirildi; üç fikir değer ağacına bağlanamadığı için bekleme listesine alındı. Çalıştaya 16 kart kaldı ve ön elemeyle en olgun yedi aday puanlamaya taşındı.</p>
<div class="callout"><h4>Liderin soruları</h4><ul>
  <li>Keşifte beş SCOR alanının hepsini taradık mı, yoksa yalnızca en çok konuşulan alanda mı kaldık?</li>
  <li>Hangi veri varlığı birden fazla fikrin ön koşulu? Onu kim sahipleniyor ve bütçesi nerede?</li>
  <li>Aynı sorunu farklı adlarla tarif eden fikirleri birleştirdik mi?</li>
</ul></div>
<div class="callout ok"><h4>Akılda kalacaklar</h4><ul>
  <li>Önce genişletin, sonra daraltın: keşif ile eleme ayrı aşamalardır.</li>
  <li>SCOR alanları (Planla, Kaynak Sağla, Üret, Teslim Et, İade Et) eksiksiz bir tarama ızgarası sağlar.</li>
  <li>Sinerji haritası, ortak veri ve platformları görünür kılar; birden çok projenin ön koşulu olan varlık bir yetenek temelidir.</li>
  <li>Her fikir aynı şablondaki bir fikir kartıyla çalıştaya gelmelidir.</li>
</ul></div>`
    },
    /* ---------------------------------------------------------------- 5 */
    {
      title: "Çapraz Fonksiyonlu Puanlama Çalıştayı",
      html: `
<p class="intro">Puanlamayı tek başınıza yaparsanız sizin önyargılarınız şirketin yol haritası olur. Finans, BT ve Operasyon liderleriyle ortak bir çalıştay, hem daha doğru puanlar hem de daha güçlü bir sahiplenme üretir. Amacınız matematiksel kesinlik değil, projeleri birbirine kıyasla tutarlı biçimde konumlandırmaktır.</p>

<h3>Kim masada olmalı?</h3>
<div class="tbl-wrap"><table>
  <thead><tr><th>Rol</th><th>Neden masada?</th><th>Getirdiği bilgi</th></tr></thead>
  <tbody>
    <tr><th>Tedarik zinciri direktörü (sponsor)</th><td>Kararın sahibi; stratejik uyumu temsil eder</td><td>Strateji ağırlıkları, yönetim kurulu hedefleri</td></tr>
    <tr><th>Finans iş ortağı (controller)</th><td>Finansal etki puanının bağımsız doğrulayıcısı</td><td>Brüt marj, taşıma maliyeti oranı, bütçe kısıtları</td></tr>
    <tr><th>BT / veri mimarı</th><td>Teknik zorluk ve veri hazırlığını gerçekçi değerlendirir</td><td>Sistem envanteri, entegrasyon maliyeti, güvenlik gereksinimleri</td></tr>
    <tr><th>Operasyon yöneticileri (planlama, depo, satın alma, üretim)</th><td>Uygulama çabasını ve sahadaki gerçeği bilir</td><td>Süreç değişiminin zorluğu, kullanıcı kabulü</td></tr>
    <tr><th>Son kullanıcı temsilcisi (ör. kıdemli planlamacı)</th><td>"Kim bu çıktıyı her sabah kullanacak?" sorusunun cevabı</td><td>Günlük iş akışı, mevcut geçici çözümler</td></tr>
    <tr><th>Tarafsız kolaylaştırıcı</th><td>Süreci ve zamanı yönetir, puan vermez</td><td>Kalibrasyon, önyargı kontrolü, kayıt</td></tr>
  </tbody>
</table></div>
<p>İdeal grup 8–12 kişidir. Daha kalabalık gruplarda tartışma yüzeysel kalır; daha küçük gruplarda kritik bir fonksiyonun sesi eksik kalır. Hukuk, KVKK veya bilgi güvenliği gerektiren kullanım alanları varsa ilgili uzmanı en azından ilgili kartların tartışmasına davet edin.</p>

<h3>Ön hazırlık: çalıştaydan iki hafta önce</h3>
<ol>
  <li><strong>Fikir kartlarını dağıtın.</strong> Her katılımcı kartları önceden okusun; çalıştayda sunum değil, tartışma yapılsın.</li>
  <li><strong>Finans'tan kaba hesap isteyin.</strong> Her aday için hareketsizlik maliyeti ve ulaşılabilir pay, aynı varsayımlarla (marj, taşıma oranı) hesaplansın.</li>
  <li><strong>BT'den veri ön kontrolü isteyin.</strong> Her kartta adı geçen veri kaynağı için "var mı, nerede, ne kadar temiz?" sorusunun tek satırlık cevabı.</li>
  <li><strong>Puanlama ölçütlerini önceden paylaşın.</strong> Katılımcılar ölçeği çalıştayda ilk kez görmesin.</li>
</ol>

<h3>Yarım günlük gündem</h3>
<div class="tbl-wrap"><table>
  <thead><tr><th>Saat</th><th>Bölüm</th><th>Çıktı</th></tr></thead>
  <tbody>
    <tr><th>09:00–09:20</th><td>Açılış: strateji ağırlıkları, değer ağacı, kurallar</td><td>Ortak çerçeve</td></tr>
    <tr><th>09:20–09:50</th><td>Kalibrasyon: iki çapa proje birlikte puanlanır</td><td>Ölçeğin ortak yorumu</td></tr>
    <tr><th>09:50–11:00</th><td>Bireysel ve sessiz puanlama (her kart için 6 boyut)</td><td>Bağımsız puan tablosu</td></tr>
    <tr><th>11:00–11:15</th><td>Ara (kolaylaştırıcı puanları birleştirir, farkları işaretler)</td><td>Fark haritası</td></tr>
    <tr><th>11:15–12:30</th><td>Yalnızca 2 puandan fazla farklı boyutların tartışılması</td><td>Gerekçeli uzlaşı puanları</td></tr>
    <tr><th>12:30–13:00</th><td>Matrise yerleştirme, sınırdaki projeler ve sonraki adımlar</td><td>Taslak matris, açık sorular listesi, sorumlular</td></tr>
  </tbody>
</table></div>

<h3>Puanlama ölçütleri</h3>
<p class="muted">1 = en düşük, 5 = en yüksek. 2 ve 4 puanlar ara durumlar için kullanılır.</p>
<h4>Değer boyutları (yüksek puan = daha değerli)</h4>
<div class="tbl-wrap"><table>
  <thead><tr><th>Boyut</th><th>1 puan</th><th>3 puan</th><th>5 puan</th></tr></thead>
  <tbody>
    <tr><th>Finansal Etki</th><td>İlgili maliyet veya gelir kaleminde &lt;%5 iyileşme</td><td>%5–%10 arası</td><td>&gt;%10</td></tr>
    <tr><th>Operasyonel Etki</th><td>Küçük iyileştirmeler</td><td>Mevcut süreçte ciddi hızlanma</td><td>Kritik bir iş akışını baştan sona dönüştürme</td></tr>
    <tr><th>Stratejik Uyum</th><td>Yalnızca yerel/küçük fayda</td><td>Departman hedeflerine katkı</td><td>Yönetim kurulu hedeflerine doğrudan katkı</td></tr>
  </tbody>
</table></div>
<h4>Karmaşıklık boyutları (yüksek puan = daha zor)</h4>
<div class="tbl-wrap"><table>
  <thead><tr><th>Boyut</th><th>1 puan</th><th>3 puan</th><th>5 puan</th></tr></thead>
  <tbody>
    <tr><th>Teknik Zorluk</th><td>Basit analitik/otomasyon</td><td>Kendini kanıtlamış hazır (ör. bulut) çözümler</td><td>Özel uzmanlık gerektiren ileri düzey YZ modelleri</td></tr>
    <tr><th>Veri Hazırlığı</th><td>Veri hazır ve temiz</td><td>Veri var ama birleştirme ve temizlik lazım</td><td>Veri hiç yok veya kâğıt üzerinde dağınık</td></tr>
    <tr><th>Uygulama Çabası</th><td>Mevcut iş akışına hemen uyar (&lt;3 ay)</td><td>Orta düzey süreç değişimi (3–6 ay)</td><td>Köklü organizasyonel değişim (&gt;9 ay)</td></tr>
  </tbody>
</table></div>
<p>Dikkat: "Veri Hazırlığı" bir karmaşıklık boyutudur; adı olumlu görünse de yüksek puan verinin <em>hazır olmadığını</em>, yani işin zor olduğunu gösterir. Katılımcıların en sık karıştırdığı nokta budur; kalibrasyonda özellikle vurgulayın.</p>

<h3>Kalibrasyon ve önyargı tuzakları</h3>
<p>Kalibrasyonun amacı, herkesin "3 puan"dan aynı şeyi anlamasıdır. Bunun için iki <strong>çapa proje</strong> seçin: ekibin iyi bildiği, biri başarılı biri sorunlu geçmiş iki proje. Önce bunları birlikte puanlayın; ölçek bu iki örnek üzerinden somutlaşır. Ardından bağımsız ve sessiz puanlama gelir. Bu yöntem, karar bilimindeki <strong>nominal grup tekniğine</strong> ve Delphi yöntemine dayanan bilinen bir uygulamadır: önce bağımsız görüş, sonra yapılandırılmış tartışma.</p>
<div class="tbl-wrap"><table>
  <thead><tr><th>Önyargı</th><th>Çalıştayda nasıl görünür?</th><th>Önlem</th></tr></thead>
  <tbody>
    <tr><th>HiPPO etkisi</th><td>En yüksek maaşlı kişinin (Highest Paid Person's Opinion) görüşü açıklanınca herkes ona yaklaşır</td><td>Sessiz bireysel puanlama; kıdemli kişiler en son konuşur</td></tr>
    <tr><th>Çapalama (anchoring)</th><td>İlk söylenen rakam sonraki tüm tahminleri çeker</td><td>Puanlar aynı anda açılır; Finans'ın kaba hesabı yazılı gelir</td></tr>
    <tr><th>İyimserlik ve planlama yanılgısı</th><td>Uygulama süresi ve veri temizliği sistematik olarak küçümsenir</td><td>Benzer geçmiş projelerin gerçek sürelerine bakılır</td></tr>
    <tr><th>Grup düşüncesi (groupthink)</th><td>Uyum bozulmasın diye itirazlar dile getirilmez</td><td>Her kart için bir "şeytanın avukatı" atanır</td></tr>
    <tr><th>Gözde proje (pet project)</th><td>Sahibi kendi fikrine yüksek puan verir</td><td>Kart sahibi kendi kartında puan vermez, yalnızca soru cevaplar</td></tr>
    <tr><th>Yakın geçmiş etkisi</th><td>Geçen ayki kriz, ilgili projenin değerini şişirir</td><td>Hareketsizlik maliyeti 12 aylık temel çizgiyle hesaplanır</td></tr>
  </tbody>
</table></div>

<h3>Sahadan örnek: Bir fark tartışması (temsili örnek)</h3>
<p>Temsili gıda üreticimizin çalıştayında YZ destekli talep tahmini kartında "Veri Hazırlığı" boyutunda BT mimarı 2, kıdemli planlamacı 5 puan verdi. Tartışmada fark ortaya çıktı: BT, satış verisinin veri ambarında eksiksiz olduğunu biliyordu; planlamacı ise kampanya takviminin Excel dosyalarında, stoksuzluk dönemlerinin hiçbir yerde işaretlenmediğini biliyordu. Uzlaşı puanı 3 oldu ve karta "kampanya ve stoksuzluk verisinin toplanması" bir ön koşul olarak eklendi. Bu tek tartışma, projenin ilk üç ayındaki en büyük riskini görünür kıldı.</p>
<div class="callout"><h4>Sık yapılan hatalar</h4><ul>
  <li>Ortalama alıp geçmek: 1 ve 5 puanın ortalaması 3'tür ama gerçeği değil, bir anlaşmazlığı gösterir.</li>
  <li>Finansal etkiyi Finans'ın onaylamadığı bir hesaba dayandırmak.</li>
  <li>Kolaylaştırıcının da puan vermesi; tarafsızlık kaybolur.</li>
</ul></div>
<div class="callout ok"><h4>Akılda kalacaklar</h4><ul>
  <li>Finans, BT, Operasyon ve son kullanıcı aynı masada olmadan puanlama yapmayın.</li>
  <li>Ön hazırlık, çalıştayın kalitesini belirler: fikir kartları, Finans hesabı, veri ön kontrolü.</li>
  <li>Önce çapa projelerle kalibre edin, sonra sessiz ve bağımsız puanlayın; yalnızca 2 puandan büyük farkları tartışın.</li>
  <li>HiPPO, çapalama ve iyimserlik yanılgısı için önlemleri gündeme baştan yazın.</li>
</ul></div>`
    },
    /* ---------------------------------------------------------------- 6 */
    {
      title: "Değer-Karmaşıklık Matrisi ve Çözümlü Örnek",
      html: `
<p class="intro">Uzlaşı puanları çıktıktan sonra her projeyi tek bir resimde görmeniz gerekir. Değer-karmaşıklık matrisi bu resmi verir; ama gerçek karar, matrisin kenarlarındaki sınır projelerinde ve projeler arasındaki bağımlılıklarda verilir. Bu bölümde yedi projelik çözümlü bir örnekle ikisini de çalışacağız.</p>

<h3>Kural: ortalamalar ve eşik</h3>
<p>Her proje için üç değer boyutunun (Finansal Etki, Operasyonel Etki, Stratejik Uyum) ve üç karmaşıklık boyutunun (Teknik Zorluk, Veri Hazırlığı, Uygulama Çabası) ayrı ayrı ortalamasını alın. Bu derste kullanılan puanlama aracı şu eşiği uygular: <strong>değer ortalaması 3 veya üzeriyse "yüksek değer"</strong>, <strong>karmaşıklık ortalaması 3'ün altındaysa "düşük karmaşıklık"</strong>. Yani tam 3,00 değer yüksek sayılır; tam 3,00 karmaşıklık ise düşük sayılmaz, yüksek tarafa düşer.</p>
<div class="matrix">
  <div class="axis-y">Değer →</div>
  <div class="q q-hk"><b>Hızlı Kazanımlar</b><span>Önce başla</span></div>
  <div class="q q-sp"><b>Stratejik Öncelikler</b><span>Fazlara böl &amp; planla</span></div>
  <div class="q q-ik"><b>İvme Kazandırıcılar</b><span>Özgüven için kolay işler</span></div>
  <div class="q q-si"><b>Soru İşaretleri</b><span>Önceliğini düşür / iptal et</span></div>
  <div class="axis-x">Karmaşıklık →</div>
</div>
<div class="tbl-wrap"><table>
  <thead><tr><th>Kadran</th><th>Koşul</th><th>Yönetim yaklaşımı</th></tr></thead>
  <tbody>
    <tr><th>Hızlı Kazanımlar</th><td>Değer ≥ 3, karmaşıklık &lt; 3</td><td>İlk dalgada başlatın; sonuçları hızla ölçüp güven ve bütçe kazanın</td></tr>
    <tr><th>Stratejik Öncelikler</th><td>Değer ≥ 3, karmaşıklık ≥ 3</td><td>Fazlara bölün; önce ön koşulları (veri, platform) çözün, aşama kapılarıyla ilerleyin</td></tr>
    <tr><th>İvme Kazandırıcılar</th><td>Değer &lt; 3, karmaşıklık &lt; 3</td><td>Düşük bütçeyle yapın; ekibin öğrenmesi ve görünür başarı için kullanın, sayısını sınırlayın</td></tr>
    <tr><th>Soru İşaretleri</th><td>Değer &lt; 3, karmaşıklık ≥ 3</td><td>Önceliğini düşürün veya iptal edin; koşullar değişirse yeniden puanlayın</td></tr>
  </tbody>
</table></div>

<h3>Çözümlü örnek: Yedi aday proje (temsili örnek)</h3>
<p>Temsili gıda üreticimizin çalıştayından çıkan uzlaşı puanları şöyle:</p>
<div class="tbl-wrap"><table>
  <thead><tr><th>Aday proje</th><th>Fin.</th><th>Op.</th><th>Str.</th><th>Değer ort.</th><th>Tek.</th><th>Veri</th><th>Uyg.</th><th>Karm. ort.</th><th>Kadran</th></tr></thead>
  <tbody>
    <tr><th>P1: YZ ile döngüsel sayım önceliklendirme (hangi raf bugün sayılmalı?)</th><td>3</td><td>4</td><td>3</td><td><strong>3,33</strong></td><td>2</td><td>2</td><td>2</td><td><strong>2,00</strong></td><td>Hızlı Kazanım</td></tr>
    <tr><th>P2: Navlun fatura denetimi (fatura-sözleşme eşleştirme)</th><td>3</td><td>3</td><td>3</td><td><strong>3,00</strong></td><td>2</td><td>3</td><td>2</td><td><strong>2,33</strong></td><td>Hızlı Kazanım (sınırda)</td></tr>
    <tr><th>P3: YZ destekli talep tahmini (top 300 SKU)</th><td>5</td><td>4</td><td>4</td><td><strong>4,33</strong></td><td>3</td><td>3</td><td>3</td><td><strong>3,00</strong></td><td>Stratejik Öncelik (sınırda)</td></tr>
    <tr><th>P4: Uçtan uca tedarik ağı dijital ikizi</th><td>5</td><td>4</td><td>5</td><td><strong>4,67</strong></td><td>5</td><td>4</td><td>4</td><td><strong>4,33</strong></td><td>Stratejik Öncelik</td></tr>
    <tr><th>P5: Satın alma e-postalarını özetleyen üretken YZ asistanı</th><td>2</td><td>3</td><td>2</td><td><strong>2,33</strong></td><td>2</td><td>1</td><td>2</td><td><strong>1,67</strong></td><td>İvme Kazandırıcı</td></tr>
    <tr><th>P6: Drone ile depo envanter sayımı (tek depo, düşük raf)</th><td>2</td><td>3</td><td>2</td><td><strong>2,33</strong></td><td>4</td><td>3</td><td>4</td><td><strong>3,67</strong></td><td>Soru İşareti</td></tr>
    <tr><th>P7: Dolum hattında kestirimci bakım</th><td>3</td><td>3</td><td>2</td><td><strong>2,67</strong></td><td>3</td><td>4</td><td>3</td><td><strong>3,33</strong></td><td>Soru İşareti (sınıra yakın)</td></tr>
  </tbody>
</table></div>

<h3>Sınırdaki projeler: tartışarak karar verin</h3>
<p>Puanlar 1–5 arası tam sayılar ve kişisel yargılardır; değer ortalamasında 3,00 ile 2,67 arasındaki fark, tek bir boyutta bir puanlık anlaşmazlıktan ibarettir. Bu nedenle eşik çizgisine 0,5'ten yakın projeleri "kesin" saymayın, tartışın:</p>
<ul>
  <li><strong>P2 (değer tam 3,00):</strong> Kural gereği yüksek değer, yani Hızlı Kazanım. Tartışılması gereken soru, finansal etkinin doğrulanıp doğrulanmadığıdır. Ekip geçmiş üç ayın faturalarından 200 tanesini örneklem olarak elle kontrol etmeye karar verdi; fazla faturalanan tutar beklentiyi tutarsa proje ilk dalgada kalacak.</li>
  <li><strong>P3 (karmaşıklık tam 3,00):</strong> Kural gereği düşük karmaşıklık sayılmaz; Stratejik Öncelik. Bu doğru bir sonuçtur: kampanya ve stoksuzluk verisi toplanmadan model güvenilir olmaz. Ama proje fazlara bölünürse ilk faz (tek kategoride pilot) Hızlı Kazanım gibi yönetilebilir.</li>
  <li><strong>P7 (değer 2,67):</strong> Değeri, dolum hattındaki plansız duruşların gerçek maliyetine bağlıdır. Bakım kayıtları dağınık olduğu için Finansal Etki 3 verildi. Üç aylık duruş kaydı toplanır ve sensör verisinin durumu netleşirse yeniden puanlanacak.</li>
</ul>

<h3>Bağımlılıklar: matrisin göstermediği şey</h3>
<p>Matris projeleri birbirinden bağımsız varsayar; gerçekte değildirler. 4. bölümdeki sinerji haritasını burada kullanın:</p>
<ol>
  <li><strong>P1 → P3 → P4:</strong> Döngüsel sayım doğru stok verisini üretir; talep tahmini bu stok ve stoksuzluk verisini kullanır; dijital ikiz her ikisinin çıktısını girdi olarak alır. P4'ü P1 ve P3'ten önce başlatmak, dijital ikizi kirli veriyle beslemek demektir.</li>
  <li><strong>Ana veri temizliği → P1, P3, P4:</strong> Birim ve ambalaj hiyerarşisi hatalı malzeme kartları üç projeyi birden yavaşlatır. Bu bir proje değil, yetenek temelidir.</li>
  <li><strong>P2 ve P5 → belge okuma platformu:</strong> İkisi aynı dil modeli ve belge okuma altyapısını kullanabilir; ikincinin maliyeti belirgin biçimde düşer.</li>
</ol>
<p>Bağımlılıkları gördükten sonra matris sırası biraz değişir: P4 en yüksek değere sahip olsa da yol haritasında en sona, P1 ise kendi değerinin ötesinde açtığı yollar nedeniyle en başa yerleşir.</p>

<h3>Ağırlıklı puanlama ve duyarlılık testi</h3>
<p>Bu dersteki araç altı boyutu eşit ağırlıkla ortalar. Bazı şirketler stratejilerine göre ağırlık kullanır; örneğin dayanıklılık önceliği olan bir şirket Stratejik Uyum'a daha fazla ağırlık verebilir. Ağırlık kullanacaksanız iki kurala uyun: ağırlıkları çalıştaydan <em>önce</em> ve projeleri görmeden belirleyin (aksi halde istenen sonucu üretecek ağırlık seçilir) ve bir duyarlılık testi yapın. Duyarlılık testi basittir: her projenin en belirsiz boyutunu bir puan yukarı ve aşağı oynatın; kadranı değişen projeler "sınırda" listesine girer. Örneğimizde bu test P2, P3 ve P7'yi işaretler; P1, P4, P5 ve P6'nın kadranı ise değişmez.</p>
<div class="callout"><h4>Sık yapılan hatalar</h4><ul>
  <li><strong>Eşik sınırındaki projeleri kesin sanmak.</strong> Değer ortalaması 3,0 ile 2,9 arasındaki fark puanlama belirsizliğinden küçüktür; sınırdaki projeleri tartışarak karara bağlayın.</li>
  <li><strong>Yalnızca Hızlı Kazanımlarla yetinmek.</strong> Rekabet avantajı genellikle Stratejik Önceliklerden gelir; onları fazlara bölerek mutlaka yol haritasına alın.</li>
  <li><strong>İvme Kazandırıcıları çoğaltmak.</strong> Beş küçük asistan projesi bir yol haritası değildir; ekibin enerjisini değerli işlerden çalar.</li>
  <li><strong>Puanlamayı bir kez yapıp bırakmak.</strong> Veri hazırlığı iyileştikçe ve iş öncelikleri değiştikçe matrisi her çeyrek güncelleyin.</li>
</ul></div>
<div class="callout ok"><h4>Akılda kalacaklar</h4><ul>
  <li>Değer ortalaması ≥ 3 yüksek, karmaşıklık ortalaması &lt; 3 düşük sayılır; tam 3,00 karmaşıklık yüksek tarafa düşer.</li>
  <li>Eşiğe 0,5'ten yakın projelerde kararı ortalama değil, tartışma ve ek veri verir.</li>
  <li>Bağımlılıklar sıralamayı değiştirir: veri üreten projeler, veri tüketen projelerden önce gelir.</li>
  <li>Stratejik Öncelikleri fazlara bölerek ilk fazlarını erken başlatabilirsiniz.</li>
</ul></div>`
    },
    /* ---------------------------------------------------------------- 7 */
    {
      title: "Yol Haritasını Kurmak: Dalgalar, Temeller, Bütçe",
      html: `
<p class="intro">Matris neyin önemli olduğunu söyler; yol haritası ise neyin ne zaman, hangi kaynakla ve hangi ön koşulla yapılacağını söyler. Yönetim kurulu bir proje listesini değil, bütçesi, riskleri ve karar noktaları belli bir yatırım programını onaylar. Bu bölümde 36 aylık bir programı dalgalar hâlinde kurup tek sayfada sunmayı öğreneceksiniz.</p>

<h3>Üç dalga: 0–6, 6–18, 18–36 ay</h3>
<p>Yol haritasını takvim yıllarına değil, <strong>dalgalara</strong> bölün. Her dalganın amacı farklıdır ve bir sonraki dalgaya geçiş bir karar noktasıdır (aşama kapısı, stage gate).</p>
<div class="tbl-wrap"><table>
  <thead><tr><th>Dalga</th><th>Amaç</th><th>Tipik içerik</th><th>Geçiş kriteri</th></tr></thead>
  <tbody>
    <tr><th>Dalga 1: 0–6 ay<br>Kanıtla</th><td>Hızlı değer üretmek, güven kazanmak, temelleri başlatmak</td><td>Hızlı Kazanımlar, 1–2 İvme Kazandırıcı, Stratejik Önceliklerin pilot fazı, veri temeli çalışmaları</td><td>Hızlı Kazanımlarda ölçülmüş TL etkisi; pilotun başarı kriterleri</td></tr>
    <tr><th>Dalga 2: 6–18 ay<br>Ölçekle</th><td>Kanıtlanan çözümleri yaygınlaştırmak, platformu kurmak</td><td>Pilotların tüm kategori ve lokasyonlara yayılması; Stratejik Önceliklerin ilk tam fazı; ortak veri platformu</td><td>Kullanım oranı, öncü göstergelerde sürdürülen iyileşme</td></tr>
    <tr><th>Dalga 3: 18–36 ay<br>Dönüştür</th><td>Kuralcı ve uçtan uca yeteneklere geçmek</td><td>Dijital ikiz ile senaryo planlama, S&amp;OP'ye entegre karar desteği, otomatik karar alanları</td><td>EBITDA ve işletme sermayesinde ölçülen katkı</td></tr>
  </tbody>
</table></div>

<h3>Yetenek temelleri: projelerin altındaki zemin</h3>
<p>Kullanım alanları görünürdür; temeller görünmez ama projelerin çoğu onlar yüzünden gecikir. Yol haritanızda her dalga için üç temel satırı ayrı ayrı yer almalıdır:</p>
<div class="cards-3">
  <div><b>Veri</b>Ana veri temizliği ve sahipliği, stoksuzluk ve kampanya gibi olayların kaydı, veri kalitesi ölçümü. Veri sorumluları iş birimlerinden atanır (Modül 6).</div>
  <div><b>Platform</b>Ortak veri katmanı, model geliştirme ve izleme ortamı, belge okuma ve dil modeli altyapısı, güvenlik ve erişim yönetimi.</div>
  <div><b>Yönetişim</b>Yönlendirme komitesi, aşama kapıları, RACI, KVKK ve model risk kuralları, değer takibi; insanlar ve değişim yönetimi (Modül 7).</div>
</div>
<p>Bütçe sıkıştığında ilk kesilmek istenen kalem genellikle temellerdir, çünkü doğrudan bir "çıktı" gibi görünmezler. Bu kesinti, Dalga 2'de ölçeklemenin durmasıyla geri döner. Sinerji haritasını bu tartışmada kanıt olarak kullanın: "ana veri temizliği dört projenin ön koşuludur."</p>

<h3>Sahadan örnek: 36 aylık yol haritası ve bütçe (temsili örnek)</h3>
<p>Temsili gıda üreticimizin 6. bölümdeki matrisi ve bağımlılıkları şu programa dönüştü:</p>
<div class="tbl-wrap"><table>
  <thead><tr><th>Satır</th><th>Dalga 1 (0–6 ay)</th><th>Dalga 2 (6–18 ay)</th><th>Dalga 3 (18–36 ay)</th></tr></thead>
  <tbody>
    <tr><th>Kullanım alanları</th><td>P1 döngüsel sayım (2 depo); P2 navlun denetimi; P5 e-posta asistanı; P3 pilotu (tek kategori)</td><td>P3 tüm top 300 SKU'ya ve S&amp;OP'ye; P4 faz 1: kontrol kulesi görünürlüğü</td><td>P4 faz 2: dijital ikiz ile senaryo ve ağ planlama; P7 yeniden puanlanırsa</td></tr>
    <tr><th>Veri temeli</th><td>Malzeme ana verisi temizliği; stoksuzluk ve kampanya kaydı</td><td>Veri kalitesi panosu; tedarikçi ana verisi</td><td>Sensör verisi (üretim)</td></tr>
    <tr><th>Platform</th><td>Belge okuma altyapısı (P2 ve P5 ortak)</td><td>Ortak veri katmanı, model izleme</td><td>Senaryo motoru, otomatik karar entegrasyonu</td></tr>
    <tr><th>Yönetişim ve insan</th><td>Yönlendirme komitesi, ürün sahipleri, temel çizgiler</td><td>YZ şampiyonları ağı, eğitim</td><td>Karar haklarının yeniden tasarımı</td></tr>
    <tr><th>Bütçe (M TL)</th><td>8 (temel payı 3)</td><td>22 (temel payı 9)</td><td>30 (temel payı 10)</td></tr>
    <tr><th>Hedeflenen yıllık değer (M TL, dalga sonunda)</th><td>8–10</td><td>30–35</td><td>50+</td></tr>
  </tbody>
</table></div>
<p>Kaynak planı da aynı dalga mantığıyla kurulur: Dalga 1'de tam zamanlı bir program lideri, iki ürün sahibi (depo ve planlama), bir veri mühendisi ve dış iş ortağı; Dalga 2'de iç veri ekibi büyür ve dış kaynak payı azalır. Her kullanım alanında, çıktıyı her gün kullanacak iş biriminden bir ürün sahibi olmadan bütçe açılmaz. Hedeflenen değer, 2. bölümdeki ulaşılabilir pay mantığıyla ve Finans onayıyla yazılmıştır; dalga sonundaki değerler aralık olarak verilmiştir, çünkü yönetim kuruluna sahte kesinlik sunmak güven kaybettirir.</p>

<h3>Yönetim kuruluna tek sayfa</h3>
<p>Barbara Minto'nun <strong>Piramit İlkesi (Pyramid Principle)</strong> yönetici iletişiminin temel kuralını verir: önce sonuç, sonra gerekçe. Yönetim kurulu sayfası buna göre şu yapıda olmalıdır:</p>
<ol>
  <li><strong>Karar talebi (tek cümle):</strong> "Dalga 1 için 8 M TL bütçe ve iki ürün sahibi atanmasını onaylamanızı istiyoruz."</li>
  <li><strong>Neden şimdi:</strong> Hareketsizlik maliyeti (ayda ≈ 4,6 M TL, ulaşılabilir payı ≈ 1,8 M TL) ve kapanan pencere (müşteri değerlendirme dönemi).</li>
  <li><strong>Stratejiye bağ:</strong> Değer ağacındaki iki dal ve ilgili OKR.</li>
  <li><strong>Program özeti:</strong> Üç dalga, her birinin bütçesi, değer aralığı ve geçiş kriteri.</li>
  <li><strong>Riskler ve önlemler:</strong> En büyük üç risk (veri, benimseme, tedarikçi bağımlılığı) ve her birinin sahibi.</li>
  <li><strong>Karar noktaları:</strong> Kurulun bir sonraki onayı hangi tarihte, hangi kanıtla isteyeceği.</li>
</ol>
<h3>Yol haritasını canlı tutmak</h3>
<p>Onaylanan yol haritası bir sözleşme değil, bir başlangıç hipotezidir. Her çeyrek yönlendirme komitesinde üç soru sorun: Hangi projeler öncü göstergelerde hedefin gerisinde? Hangi Soru İşaretinin koşulları değişti ve yeniden puanlanmalı? Hangi yeni fikir kartı geldi? Bu gözden geçirmeyi S&amp;OP'nin yönetim toplantısı ve yıllık bütçe döngüsüyle aynı takvime koyun; ayrı bir takvim, yol haritasını kısa sürede gündemden düşürür. Durdurma kriterlerini de baştan yazın: örneğin bir pilot 90 günün sonunda başarı kriterlerinin yarısına ulaşamadıysa bütçesi bir sonraki adaya aktarılır. Durdurulan bir projeyi başarısızlık değil, portföy yönetiminin doğal sonucu olarak sunun; bu, ekiplerin sorunları erken söylemesini kolaylaştırır.</p>
<div class="callout"><h4>Liderin soruları</h4><ul>
  <li>Bütçenin ne kadarı temellere ayrıldı ve bu pay kesilirse hangi projeler durur?</li>
  <li>Her dalganın sonunda devam, düzelt veya durdur kararını hangi kanıtla vereceğiz?</li>
  <li>Yol haritası S&amp;OP ve yıllık bütçe döngüsüyle aynı takvimde mi güncelleniyor?</li>
</ul></div>
<div class="callout ok"><h4>Akılda kalacaklar</h4><ul>
  <li>Yol haritasını dalgalara bölün: kanıtla (0–6), ölçekle (6–18), dönüştür (18–36); her geçiş bir aşama kapısıdır.</li>
  <li>Veri, platform ve yönetişim temellerini kullanım alanlarından ayrı satırlarda bütçeleyin.</li>
  <li>Değeri tek rakam değil, Finans onaylı aralık olarak sunun.</li>
  <li>Yönetim kurulu sayfası karar talebiyle başlar; gerekçe ve ayrıntı onu izler.</li>
</ul></div>`
    },
    /* ---------------------------------------------------------------- 8 */
    {
      title: "Uygulama: Kendi Projenizi Puanlayın",
      html: `
<p class="intro">Şimdi sıra sizde. Masanızdaki gerçek bir aday projeyi düşünün ve bu modülde öğrendiğiniz adımları kısa bir sürümle uygulayın. Amaç doğru puanı bulmak değil, çalıştaya hangi varsayımlarla ve hangi açık sorularla gideceğinizi netleştirmektir.</p>

<h3>Beş adımlık bireysel hazırlık</h3>
<ol>
  <li><strong>Stratejiye bağlayın.</strong> Proje dört stratejik öncelikten (maliyet liderliği, çeviklik, dayanıklılık, sürdürülebilirlik) hangisine hizmet ediyor? Değer ağacında hangi 3. seviye sürücüyü etkiliyor?</li>
  <li><strong>Problem ifadesini yazın.</strong> Altı alanlı şablonu doldurun: kapsam, belirti, metrik ve temel çizgi, TL etkisi, neden şimdi, kapsam dışı.</li>
  <li><strong>Hareketsizlik maliyetini kabaca hesaplayın.</strong> Kayıp brüt kâr, taşıma maliyeti, ceza ve acil navlun kalemlerinden hangileri geçerli? Ulaşılabilir pay için ihtiyatlı bir oran seçin ve bunu not edin.</li>
  <li><strong>Bir SMART hedef ve iki gösterge yazın.</strong> Biri öncü (haftalık izlenebilir), biri gecikmeli (iş sonucu) olsun.</li>
  <li><strong>Altı boyutu puanlayın.</strong> Aşağıdaki aracı kullanın; emin olmadığınız boyutu ve nedenini not edin.</li>
</ol>

<h3>Puanlama ipuçları</h3>
<div class="tbl-wrap"><table>
  <thead><tr><th>Boyut</th><th>Kendinize sorun</th><th>Kanıt olarak ne getirebilirsiniz?</th></tr></thead>
  <tbody>
    <tr><th>Finansal Etki</th><td>İlgili maliyet veya gelir kaleminde iyileşme %5'in altında mı, %5–10 mu, %10'un üstünde mi?</td><td>Finans ile hesaplanmış hareketsizlik maliyeti ve ulaşılabilir pay</td></tr>
    <tr><th>Operasyonel Etki</th><td>Küçük bir iyileştirme mi, ciddi bir hızlanma mı, bir iş akışının dönüşümü mü?</td><td>Temel çizgi metrikleri, süreç madenciliği bulguları</td></tr>
    <tr><th>Stratejik Uyum</th><td>Yerel bir fayda mı, departman hedefi mi, yönetim kurulu hedefi mi?</td><td>Strateji belgesi, şirket OKR'leri</td></tr>
    <tr><th>Teknik Zorluk</th><td>Basit analitik mi, hazır bir çözüm mü, özel bir model mi?</td><td>Benzer çözümler ve tedarikçi görüşmeleri, BT değerlendirmesi</td></tr>
    <tr><th>Veri Hazırlığı</th><td>Veri hazır ve temiz mi (1), var ama dağınık mı (3), hiç yok mu (5)?</td><td>BT veri ön kontrolü, örnek veri çekimi</td></tr>
    <tr><th>Uygulama Çabası</th><td>3 aydan kısa mı, 3–6 ay mı, 9 aydan uzun ve köklü değişim mi?</td><td>Etkilenen rol sayısı, eğitim ihtiyacı, sistem değişiklikleri</td></tr>
  </tbody>
</table></div>

<h3>Kendi projenizi puanlayın</h3>
<p>Aşağıdaki kaydırıcılarla bir aday projeyi puanlayın; matris üzerindeki konumu anında güncellenir. Araç, değer boyutlarının (Finansal Etki, Operasyonel Etki, Stratejik Uyum) ve karmaşıklık boyutlarının (Teknik Zorluk, Veri Hazırlığı, Uygulama Çabası) ortalamasını alır; değer ortalaması 3 veya üzeriyse yüksek, karmaşıklık ortalaması 3'ün altındaysa düşük sayar. Önce çözümlü örnekteki P1'in puanlarını (3-4-3 / 2-2-2) girerek aracı deneyin: sonuç Hızlı Kazanım olmalı. Sonra P3'ün puanlarını (5-4-4 / 3-3-3) girin ve karmaşıklık tam 3,0 olduğunda sonucun Stratejik Öncelik'e döndüğünü görün.</p>
<div data-widget="scorer"></div>

<h3>Sonucu nasıl yorumlamalısınız?</h3>
<ul>
  <li><strong>Sınırdaysanız (ortalamalardan biri 2,5–3,5 aralığında):</strong> Hangi tek boyutun bir puan değişmesi sonucu değiştirir? O boyutu doğrulamak için hangi veriyi toplamanız gerektiğini yazın.</li>
  <li><strong>Hızlı Kazanım çıktıysa:</strong> Gerçekten 3 aydan kısa sürede değer ölçebilir misiniz? Temel çizginiz hazır mı? Hazır değilse ilk iş temel çizgiyi ölçmektir.</li>
  <li><strong>Stratejik Öncelik çıktıysa:</strong> Projeyi en az iki faza bölün. İlk faz, tek bir kategori veya lokasyonda 90 günlük bir pilot olabilir (Modül 6).</li>
  <li><strong>İvme Kazandırıcı çıktıysa:</strong> Ekibe ne öğreteceğini yazın; öğrenme değeri yoksa yapmayın.</li>
  <li><strong>Soru İşareti çıktıysa:</strong> Hangi koşul değişirse değerinin artacağını not edin ve bir yeniden puanlama tarihi belirleyin.</li>
</ul>

<h3>Sahadan örnek: Bir direktörün öz puanlaması (temsili örnek)</h3>
<p>Kocaeli'de bir otomotiv yan sanayi şirketinin satın alma direktörü, "tedarikçi teslim gecikmelerini önceden tahmin eden model" fikrini puanladı: Finansal Etki 4 (hat duruşu ve acil hava kargosu maliyeti yılda yaklaşık 18 M TL), Operasyonel Etki 4, Stratejik Uyum 3; Teknik Zorluk 3, Veri Hazırlığı 4, Uygulama Çabası 2. Değer ortalaması 3,67, karmaşıklık 3,00: Stratejik Öncelik. Direktör, veri hazırlığı puanını düşürmenin yolunun tedarikçilerin onay tarihlerini sistemde düzenli kaydetmek olduğunu fark etti; bu kayıt üç ay tutulursa Veri Hazırlığı 3'e iner, karmaşıklık ortalaması 2,67 olur ve proje Hızlı Kazanım bölgesine geçer. Böylece ilk adım "model kurmak" değil, "veriyi üretmek" oldu. Çalıştayda Finans, hat duruşu maliyetini 18 değil 12 M TL olarak hesapladı; Finansal Etki puanı yine 4'te kaldı, çünkü iyileşme ilgili maliyet kaleminin %10'unun üzerindeydi. Varsayımı önceden yazmış olmak, bu düzeltmeyi bir tartışma değil, birkaç dakikalık bir kontrol hâline getirdi.</p>

<h3>Çalıştaya götüreceğiniz tek sayfa</h3>
<p>Bireysel hazırlığınızı aşağıdaki kontrol listesiyle tek sayfaya dökün. Bu sayfa, 4. bölümdeki fikir kartının olgunlaşmış hâlidir ve çalıştayda diğer katılımcıların puanlarıyla karşılaştırılacaktır.</p>
<ul>
  <li><strong>Başlık ve sahip:</strong> Projenin adı, çıktıyı her gün kullanacak ürün sahibi adayı.</li>
  <li><strong>Stratejik bağ:</strong> Hangi stratejik öncelik, değer ağacının hangi dalı, hangi şirket OKR'si.</li>
  <li><strong>Problem ifadesi:</strong> Altı alan, temel çizgi değerleri ve veri kaynağı.</li>
  <li><strong>Hareketsizlik maliyeti:</strong> Kalem kalem hesap, ulaşılabilir pay ve bir kerelik nakit etkisi ayrı.</li>
  <li><strong>Hedef:</strong> Bir SMART hedef, bir öncü ve bir gecikmeli gösterge.</li>
  <li><strong>Altı puan ve varsayımlar:</strong> Her puanın yanında bir cümlelik gerekçe; en belirsiz boyut işaretli.</li>
  <li><strong>Bağımlılıklar:</strong> Hangi veri veya platforma ihtiyaç duyuyor, hangi projeye veri üretiyor.</li>
  <li><strong>İlk 90 gün:</strong> Proje onaylanırsa ilk üç ayda ne yapılacak ve neyle ölçülecek.</li>
</ul>
<p>Bu modülde kurduğunuz yol haritası, Modül 6'da uygulamaya dönüşecek: orada 90 günlük pilot planını, veri kalitesi ölçümünü ve TL bazında ROI hesabını çalışacağız. Modül 7 ise yol haritasının en çok gözden kaçan temelini, insanları ve dijital zihniyeti ele alıyor.</p>
<div class="callout"><h4>Sık yapılan hatalar</h4><ul>
  <li>Kendi fikrinize karmaşıklık boyutlarında düşük puan vermek; iyimserlik yanılgısı en çok kendi projelerimizde çalışır.</li>
  <li>Aracı bir karar makinesi gibi kullanmak; araç bir tartışma başlatıcıdır, kararı çalıştay verir.</li>
  <li>Puanı not edip varsayımları not etmemek; çalıştayda savunacağınız şey puan değil, varsayımdır.</li>
</ul></div>
<div class="callout ok"><h4>Akılda kalacaklar</h4><ul>
  <li>Çalıştaya puanla değil, puanın arkasındaki varsayımlar ve kanıtlarla gidin.</li>
  <li>Sınırdaki sonuçlarda, sonucu değiştirecek tek boyutu bulun ve onu doğrulayın.</li>
  <li>Karmaşıklığı düşürmenin en ucuz yolu çoğu zaman veriyi üretmeye bugünden başlamaktır.</li>
  <li>Puanlamayı her çeyrek tekrarlayın; matris canlı bir yönetim aracıdır.</li>
</ul></div>`
    }
  ],
  quiz: [
    {
      s: 1,
      q: "Bir moda ve aksesuar perakendecisi, ürünlerinin çoğu tek sezonluk, talebi belirsiz ve marjı yüksek. Yönetim kurulu tedarik zinciri stratejisini çeviklik olarak belirledi. Aşağıdaki YZ fırsatlarından hangisi stratejiyle en uyumludur?",
      options: [
        "Depo aydınlatmasında enerji tüketimini optimize eden model",
        "Talep algılama ve sezon içi yeniden dağıtım (mağazalar arası transfer) önerileri",
        "Satın alma faturalarını sınıflandıran harcama analitiği",
        "Tüm tedarikçilerle uzun vadeli, düşük fiyatlı toplu alım sözleşmeleri için fiyat tahmini"
      ],
      answer: 1,
      explain: "Fisher'ın ayrımına göre yenilikçi ürünler duyarlı (çevik) bir zincir ister; talebi erken algılayıp stoku sezon içinde doğru yere kaydırmak bu stratejinin çekirdeğidir. Enerji optimizasyonu ve harcama analitiği maliyet liderliğine hizmet eder; değerli olabilir ama stratejik uyumları düşüktür. Uzun vadeli toplu alım ise esnekliği azaltarak çeviklik stratejisiyle çelişir."
    },
    {
      s: 2,
      q: "Bir dağıtım şirketinde proje ekibi, YZ destekli rota optimizasyonunun ilk ayında araç başına teslimat sayısının 'yaklaşık %15 arttığını' raporluyor. Finans direktörü sonuca itiraz ediyor. En olası ve en temel eksiklik hangisidir?",
      options: [
        "Modelin hangi algoritmayı kullandığının raporda yazılmaması",
        "Sonucun yönetim kuruluna sunulmamış olması",
        "Sürücülerin yeni uygulamayı beğenip beğenmediğinin sorulmamış olması",
        "Tanımı yazılı, mevsimselliği hesaba katan ve proje öncesinde ölçülmüş bir temel çizginin ve karşılaştırma grubunun olmaması"
      ],
      answer: 3,
      explain: "Temel çizgisi ve karşılaştırma grubu olmayan bir iyileşme iddiası, mevsimsellik, sipariş karmasındaki değişim veya ekibin dikkat etkisiyle açıklanabilir; Finans haklı olarak itiraz eder. Algoritma adı ve kullanıcı memnuniyeti ikincil bilgilerdir; sunum yapılmış olması ise ölçümün geçerliliğini değiştirmez."
    },
    {
      s: 3,
      q: "Bir talep tahmini projesinin OKR'sini yazıyorsunuz. Aşağıdakilerden hangisi bir öncü göstergedir?",
      options: [
        "Planlamacıların model önerisini değiştirmeden kabul etme oranı (haftalık)",
        "Çeyreklik EBITDA",
        "Yıl sonu envanter devir hızı",
        "Yıllık müşteri OTIF ortalaması"
      ],
      answer: 0,
      explain: "Öncü gösterge, sonucu önceden haber veren ve ekibin doğrudan etkileyebildiği bir davranış ölçüsüdür. Planlamacıların öneri kabul oranı haftalık izlenir ve modelin sahada benimsenip benimsenmediğini erken gösterir. EBITDA, envanter devir hızı ve yıllık OTIF ise sonucu geç gösteren gecikmeli göstergelerdir."
    },
    {
      s: 4,
      q: "Bir beyaz eşya üreticisinin sinerji haritasında temiz malzeme ana verisi; talep tahmini, kontrol kulesi, dijital ikiz ve stok optimizasyonu projelerinin dördü için de 'gerekli' görünüyor. Bütçe yalnızca bir yeni girişime yetiyor. En doğru yaklaşım hangisidir?",
      options: [
        "En yüksek değerli proje olan dijital ikizi başlatmak; ana veri sorunu proje içinde çözülür",
        "Ana veriyi her proje kendi içinde, kendi ihtiyacı kadar temizlesin",
        "Ana veri temizliğini ayrı bütçeli bir yetenek temeli olarak ele almak ve onu en hızlı değer üretecek bir kullanım alanıyla birlikte başlatmak",
        "Ana veri sorunu BT'nin işi olduğu için yol haritasından çıkarmak"
      ],
      answer: 2,
      explain: "Birden fazla projenin ön koşulu olan bir varlık bir yetenek temelidir; ayrı bütçelenmeli ve sahiplenilmelidir. Onu hızlı değer üreten bir kullanım alanıyla eşleştirmek, temelin değerini de görünür kılar. Dijital ikizi kirli veriyle başlatmak riskleri büyütür; her projenin ayrı temizlik yapması işi dört kez tekrarlar; sorunu BT'ye bırakmak ise iş sahipliğini ortadan kaldırır."
    },
    {
      s: 5,
      q: "Puanlama çalıştayının açılışında CEO söz alıp 'Bence dijital ikiz açık ara en önemli projemiz' diyor. Kolaylaştırıcı olarak ne yaparsınız?",
      options: [
        "CEO'nun görüşünü esas alıp dijital ikize 5 puan verilmesini önermek",
        "CEO'ya teşekkür edip görüşünü bireysel ve sessiz puanlama bitene kadar tartışmaya açmamak; puanlar aynı anda açıldıktan sonra kıdemli katılımcıların en son konuşmasını sağlamak",
        "Çalıştayı iptal edip puanlamayı yalnızca BT ekibine yaptırmak",
        "Dijital ikizi tartışmasız biçimde listeden çıkarmak ki önyargı oluşmasın"
      ],
      answer: 1,
      explain: "Bu bir HiPPO etkisi riskidir: en kıdemli kişinin görüşü açıklanınca diğerleri ona yaklaşır. Doğru önlem, bağımsız ve sessiz puanlamayı korumak ve tartışmada kıdemli kişilerin en son konuşmasını sağlamaktır. CEO'nun görüşünü esas almak önyargıyı kurumsallaştırır; çalıştayı iptal etmek çapraz fonksiyonlu bakışı kaybettirir; projeyi listeden çıkarmak ise başka bir önyargıdır."
    },
    {
      s: 6,
      q: "Bir proje değer boyutlarında 3, 3, 3; karmaşıklık boyutlarında 3, 3, 2 puan aldı. Puanlama aracının kuralına göre (değer ortalaması ≥ 3 yüksek, karmaşıklık ortalaması < 3 düşük) proje nereye düşer ve nasıl ele alınmalıdır?",
      options: [
        "Hızlı Kazanım; ancak iki ortalama da eşiğe çok yakın olduğu için sonuç tartışılarak ve finansal etki doğrulanarak kesinleştirilmelidir",
        "Stratejik Öncelik; karmaşıklık 3'e yuvarlanır",
        "İvme Kazandırıcı; değer 3'ün üzerinde değildir",
        "Soru İşareti; puanlar kararsızlığı gösterir"
      ],
      answer: 0,
      explain: "Değer ortalaması tam 3,00'tür ve kural gereği yüksek sayılır; karmaşıklık ortalaması 2,67'dir ve 3'ün altında olduğu için düşüktür. Sonuç Hızlı Kazanım'dır. Ancak iki ortalama da eşiğe 0,5'ten yakındır; tek bir boyuttaki bir puanlık değişiklik sonucu değiştirir. Bu yüzden karar tartışma ve ek kanıtla kesinleştirilmelidir. Ortalamalar yuvarlanmaz; 'değer 3'ün üzerinde olmalı' kuralı ise aracın kuralı değildir."
    },
    {
      s: 7,
      q: "Yönetim kurulu, 36 aylık yol haritasının Dalga 1 bütçesini 8 M TL'den 6 M TL'ye indirmek istiyor ve 'veri temeli' satırını kesmeyi öneriyor. Sinerji haritanız bu temelin üç projenin ön koşulu olduğunu gösteriyor. En doğru yanıt hangisidir?",
      options: [
        "Öneriyi kabul etmek; temeller doğrudan değer üretmez",
        "Tüm projeleri eşit oranda kısarak 6 M TL'ye sığdırmak",
        "Temeli koruyup bir İvme Kazandırıcıyı ve bir pilotu ertelemek; temelin hangi projeleri, ne kadar gecikmeyle durduracağını tek sayfada göstermek",
        "Yol haritasını iptal edip bütçenin artırılmasını beklemek"
      ],
      answer: 2,
      explain: "Temeller kesildiğinde Dalga 2'deki ölçekleme durur; kısa vadeli tasarruf, uzun vadeli değer kaybına döner. Doğru yanıt, kesintiyi düşük değerli veya ertelenebilir kalemlerden yapmak ve temelin etkisini sinerji haritasıyla kanıtlamaktır. Eşit oranlı kesinti tüm projeleri işlemez hâle getirebilir; iptal ise hareketsizlik maliyetini sürdürür."
    },
    {
      s: 8,
      q: "Verinin hiç olmadığı veya kâğıt üzerinde dağınık olduğu bir proje 'Veri Hazırlığı' boyutunda kaç puan alır?",
      options: [
        "1 puan",
        "3 puan",
        "0 puan",
        "5 puan"
      ],
      answer: 3,
      explain: "Veri Hazırlığı bir karmaşıklık boyutudur ve karmaşıklık boyutlarında yüksek puan daha zor demektir. Verinin hiç olmaması en zor durumdur, bu yüzden 5 puan alır. 1 puan verinin hazır ve temiz olduğu durumdur; ölçekte 0 puan yoktur. Değer boyutlarındaki 'yüksek = iyi' mantığıyla karıştırmayın."
    },
    {
      s: 2,
      type: "open",
      q: "Kendi şirketinizden (veya bir vaka şirketinden) bir tedarik zinciri sorununu seçin. Altı alanlı problem ifadesi şablonuyla yazın ve TL bazında kaba bir yıllık hareketsizlik maliyeti hesaplayın. Ulaşılabilir payı ve bir kerelik nakit etkisini ayrıca belirtin.",
      hint: "Kapsam, belirti, metrik ve temel çizgi, finansal etki, neden şimdi ve kapsam dışı alanlarını doldurun. Kayıp satışı ciro değil brüt marj üzerinden hesaplayın; fazla stok için yıllık taşıma maliyeti oranını kullanın; aynı kaybı iki kez saymayın.",
      model: "<p><strong>Kapsam:</strong> İzmir'deki yedek parça deposu, A sınıfı 400 SKU, servis kanalı.</p><p><strong>Belirti:</strong> Servis siparişlerinde stoksuzluk; müşteriler parçayı rakipten alıyor.</p><p><strong>Metrik ve temel çizgi (son 12 ay):</strong> Dolum oranı %89, stok gün sayısı 72.</p><p><strong>Finansal etki (temsili):</strong></p><ul><li>Kayıp satış 40 M TL × %35 brüt marj = 14 M TL</li><li>Acil hava kargosu farkı = 2,5 M TL</li><li>Yavaş dönen 30 M TL fazla stok × %35 taşıma maliyeti oranı = 10,5 M TL</li><li><strong>Toplam ≈ 27 M TL/yıl (ayda ≈ 2,25 M TL)</strong></li></ul><p><strong>Ulaşılabilir pay:</strong> Finans ile %40 kabul edildi, yani yılda ≈ 10,8 M TL. <strong>Bir kerelik nakit etkisi:</strong> fazla stokun yarısı eritilirse ≈ 15 M TL işletme sermayesi serbest kalır; bu tekrarlayan kâr olarak sayılmaz.</p><p><strong>Neden şimdi:</strong> Bayi sözleşmeleri yenileme dönemi altı ay sonra. <strong>Kapsam dışı:</strong> B ve C sınıfı SKU'lar, ihracat kanalı.</p>"
    },
    {
      s: 7,
      type: "open",
      q: "6. bölümdeki yedi projelik çözümlü örneği (veya kendi şirketinizin aday listesini) kullanarak yönetim kuruluna sunulacak tek sayfalık yol haritası özetini yazın. Karar talebi, neden şimdi, üç dalga ve her birinin içeriği, yetenek temelleri, en büyük üç risk ve bir sonraki karar noktası yer alsın.",
      hint: "Piramit İlkesine göre önce karar talebini yazın. Bağımlılıkları dikkate alın: veri üreten projeler (döngüsel sayım) veri tüketen projelerden (dijital ikiz) önce gelir. Değeri tek rakam yerine aralık olarak verin ve temelleri ayrı satırda bütçeleyin.",
      model: "<p><strong>Karar talebi:</strong> Dalga 1 için 8 M TL bütçe ve depo ile planlamadan iki ürün sahibi atanmasının onayı.</p><p><strong>Neden şimdi:</strong> Stok kaynaklı kayıpların hareketsizlik maliyeti ayda ≈ 4,6 M TL (ulaşılabilir pay ≈ 1,8 M TL); iki büyük müşterinin değerlendirme dönemi ilk çeyrekte.</p><p><strong>Dalgalar:</strong></p><ul><li><strong>0–6 ay (Kanıtla):</strong> Döngüsel sayım (P1), navlun fatura denetimi (P2), e-posta asistanı (P5), tek kategoride talep tahmini pilotu (P3). Hedef değer 8–10 M TL/yıl.</li><li><strong>6–18 ay (Ölçekle):</strong> Talep tahmini top 300 SKU ve S&amp;OP; kontrol kulesi (P4 faz 1). Hedef 30–35 M TL/yıl.</li><li><strong>18–36 ay (Dönüştür):</strong> Dijital ikiz ile senaryo planlama (P4 faz 2); kestirimci bakım (P7) yeniden puanlanırsa.</li></ul><p><strong>Temeller:</strong> Malzeme ana verisi temizliği, stoksuzluk ve kampanya kaydı, ortak belge okuma altyapısı, yönlendirme komitesi; Dalga 1 bütçesinin 3 M TL'si.</p><p><strong>Riskler:</strong> Veri kalitesi (sahibi: veri sorumlusu), planlamacı benimsemesi (sahibi: ürün sahibi), dış iş ortağına bağımlılık (sahibi: program lideri).</p><p><strong>Sonraki karar noktası:</strong> 6. ayda, Hızlı Kazanımların ölçülmüş TL etkisi ve pilotun başarı kriterleriyle Dalga 2 bütçesi istenecek.</p>"
    }
  ],
  terms: [
    {
      term: "Değer-Karmaşıklık Matrisi",
      en: "Value-Complexity Matrix",
      def: "Aday projeleri değer ve karmaşıklık puanlarına göre Hızlı Kazanımlar, Stratejik Öncelikler, İvme Kazandırıcılar ve Soru İşaretleri olarak dört kutuya yerleştiren önceliklendirme aracı."
    },
    {
      term: "Hareketsizlik Maliyeti",
      en: "Cost of Inaction",
      def: "Bir sorunu çözmek için hiçbir şey yapılmazsa her dönem kaybedilmeye devam edecek tutar; yatırım kararlarında asıl karşılaştırma noktasıdır."
    },
    {
      term: "SMART Hedef",
      en: "SMART Goal",
      def: "Belirli, Ölçülebilir, Ulaşılabilir, Sonuç odaklı (çoğu kaynakta 'ilgili / relevant') ve Zaman sınırlı hedef tanımlama çerçevesi."
    },
    {
      term: "Değer Sürücü Ağacı",
      en: "Value Driver Tree",
      def: "EBITDA ve işletme sermayesi gibi finansal sonuçları, onları oluşturan operasyonel sürücülere (dolum oranı, güvenlik stoğu, navlun birim maliyeti) ve SKU düzeyindeki ölçülere ayrıştıran şema."
    },
    {
      term: "Temel Çizgi",
      en: "Baseline",
      def: "Bir iyileştirmenin ölçüleceği, proje başlamadan önce yazılı tanımla ve genellikle en az 12 aylık veriyle ölçülmüş başlangıç değeri."
    },
    {
      term: "OKR",
      en: "Objectives and Key Results",
      def: "Nitel bir amaç ile onu ölçen 3–5 sayısal ve tarihli anahtar sonuçtan oluşan, genellikle çeyreklik izlenen hedef yönetimi yöntemi."
    },
    {
      term: "Öncü Gösterge",
      en: "Leading Indicator",
      def: "Sonucu önceden haber veren ve ekibin doğrudan etkileyebildiği ölçü; örneğin planlamacıların model önerisini kabul oranı veya döngüsel sayım tamamlanma oranı."
    },
    {
      term: "Gecikmeli Gösterge",
      en: "Lagging Indicator",
      def: "Ulaşılan sonucu gösteren ama geç gelen ölçü; örneğin OTIF, envanter devir hızı veya EBITDA."
    },
    {
      term: "SCOR Modeli",
      en: "Supply Chain Operations Reference Model",
      def: "ASCM'nin yürüttüğü, tedarik zinciri süreçlerini Planla, Kaynak Sağla, Üret, Teslim Et, İade Et ve Etkinleştir gibi alanlarda tanımlayan referans çerçeve; güncel sürümü SCOR Digital Standard olarak geçer."
    },
    {
      term: "HiPPO Etkisi",
      en: "Highest Paid Person's Opinion",
      def: "Toplantıda en kıdemli veya en yüksek maaşlı kişinin görüşünün, veriye ve diğer katılımcıların bilgisine baskın gelmesi; sessiz bağımsız puanlama ile azaltılır."
    },
    {
      term: "Nakit Dönüşüm Döngüsü",
      en: "Cash Conversion Cycle",
      def: "Stok gün sayısı ile alacak gün sayısının toplamından borç gün sayısının çıkarılmasıyla bulunan, nakdin operasyonda kaç gün bağlı kaldığını gösteren ölçü."
    }
  ]
};
