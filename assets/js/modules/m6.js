/* Modül 6: Kusursuz Uygulama – Çevik Yönetim, Veri ve ROI
   Şema: README "İçerik şeması" bölümüne bakın.
   Not: Bölüm html alanları okunurluk için şablon dizgi olarak yazılmıştır; metin içinde ters tırnak ve dolar-süslü parantez kullanılmaz. */
window.COURSE.modules[5] = {
  "id": 6,
  "title": "Kusursuz Uygulama – Çevik Yönetim, Veri ve ROI",
  "short": "Çevik Uygulama, Veri ve ROI",
  "desc": "YZ projesini aşama kapılarıyla yönetmek, veri temelini ve model izlemeyi kurmak, benimsemeyi ölçmek ve değeri NBD ile dengeli puan kartında kanıtlamak.",
  "sections": [
    {
      "title": "YZ Projesi Neden Klasik BT Projesi Gibi Yönetilmez?",
      "html": `
<div class="callout info"><h4>Bu modülde öğrenecekleriniz</h4><ul>
  <li>Bir YZ projesini CRISP-DM yaşam döngüsü ve aşama kapılarıyla (keşif → PoC → pilot → ölçekleme) yönetmek; her kapıda "devam / düzelt / durdur" kararını ölçütle vermek.</li>
  <li>Çevik ilkeleri ve iki haftalık sprint ritmini sahaya uygulamak; "pilot cehennemi"nden çıkış yolunu bilmek.</li>
  <li>Veri kalitesini beş boyutta ölçmek, veri karnesi kurmak ve ana veri sorumluluğunu iş birimlerine dağıtmak.</li>
  <li>Tarihsel verideki önyargıyı tespit etmek; canlıdaki modeli izlemek ve kaymaya karşı yeniden eğitim kuralı koymak.</li>
  <li>Benimsemeyi ölçmek; maliyet ve faydayı TL bazında NBD ve geri ödeme süresiyle hesaplamak; dengeli puan kartı ve RACI ile 90 günlük pilotu yönetmek.</li>
</ul></div>
<p class="intro">Bir ERP modülünü kurarken ne yapacağınızı baştan bilirsiniz: süreç tasarlanır, sistem yapılandırılır, test edilir ve belirlenen tarihte canlıya alınır. Bir YZ projesinde ise başlangıçta en önemli soru yanıtsızdır: "Bu veriyle, bu problem, işe yarayacak doğrulukta çözülebilir mi?" Bu belirsizliği yönetmeden yapılan her bütçe ve takvim planı, kâğıt üzerinde kalır.</p>
<h3>Deterministik proje ile deneysel proje arasındaki fark</h3>
<p>Klasik BT projesi <strong>deterministiktir</strong>: Gereksinim doğru yazıldıysa ve kod doğru çalışıyorsa sonuç bellidir. Bir satın alma siparişi onay akışı ya çalışır ya çalışmaz. YZ projesi ise <strong>olasılıksaldır ve deneyseldir</strong>: Talep tahmin modeli hiçbir zaman "doğru" değildir, yalnızca mevcut yöntemden daha az ya da daha çok hata yapar. Hangi veri alanının işe yarayacağı, hangi algoritmanın uygun olduğu, hangi doğruluğa ulaşılabileceği ancak denenerek öğrenilir.</p>
<p>Bunun yönetim açısından üç sonucu vardır. Birincisi, kapsam başta sabitlenemez; ilk dört haftada verinin beklediğinizden kirli olduğunu ve kapsamı daraltmanız gerektiğini öğrenebilirsiniz. İkincisi, başarı bir "teslim tarihi" değil, bir <em>ölçüt</em>tür (ör. MAPE'de 5 puan iyileşme). Üçüncüsü, projeyi durdurmak bir başarısızlık değil, iyi yönetilmiş bir deneyin meşru sonucudur. Bu nedenle YZ yatırımlarını tek seferlik büyük bir onayla değil, aşamalı ve koşullu bütçeyle yönetmek gerekir.</p>
<div class="compare">
  <div class="no"><b>Klasik BT projesi gibi yönetmek</b>18 aylık plan, baştan sabitlenmiş kapsam, tek seferde tüm bütçe onayı, "big bang" canlıya geçiş (tek seferde tüm sistemin devreye alınması), başarı ölçütü "zamanında ve bütçesinde bitti mi?".</div>
  <div class="yes"><b>Deneysel bir ürün gibi yönetmek</b>Aşama kapıları, her kapıda yeni bütçe dilimi, önceden yazılmış başarı ve durdurma ölçütleri, kademeli devreye alma, başarı ölçütü "iş metriği hedeflenen kadar iyileşti mi?".</div>
</div>
<h3>CRISP-DM: veri projelerinin ortak yaşam döngüsü</h3>
<p>1990'ların sonunda sanayi şirketlerinden oluşan bir konsorsiyumun geliştirdiği <strong>CRISP-DM (Cross-Industry Standard Process for Data Mining)</strong>, bugün hâlâ en yaygın kullanılan veri projesi çerçevesidir. Altı aşamadan oluşur ve en önemli mesajı şudur: Süreç doğrusal değil, döngüseldir. Modelleme aşamasında veri sorununu fark edip geri dönmek, kusur değil olağan akıştır.</p>
<div class="tbl-wrap"><table>
  <thead><tr><th>CRISP-DM aşaması</th><th>Tedarik zincirinde sorulacak soru</th><th>Yöneticinin rolü</th></tr></thead>
  <tbody>
    <tr><th>1. İş anlayışı (Business Understanding)</th><td>Hangi karar iyileşecek? Örneğin "haftalık SKU-depo bazında sipariş miktarı" mı, "aylık S&amp;OP hacmi" mi?</td><td>Problemi ve başarı metriğini (OTIF, stok gün sayısı, acil navlun) yazılı hale getirmek.</td></tr>
    <tr><th>2. Veri anlayışı (Data Understanding)</th><td>Kaç yıllık satış, stok, kampanya, stoksuzluk verisi var? Hangi alanlar güvenilir?</td><td>Veri erişimini açmak, veri sorumlularını atamak.</td></tr>
    <tr><th>3. Veri hazırlığı (Data Preparation)</th><td>Birim dönüşümleri, iade ve iptallerin ayrıştırılması, stoksuz haftaların işaretlenmesi.</td><td>Genellikle sürenin yarısından fazlasını aldığını kabul etmek ve takvimi buna göre kurmak.</td></tr>
    <tr><th>4. Modelleme (Modeling)</th><td>Basit istatistiksel yöntem mi, makine öğrenimi mi? Karşılaştırma ölçütü (benchmark) ne?</td><td>Her modelin mevcut yöntemle karşılaştırılmasını şart koşmak.</td></tr>
    <tr><th>5. Değerlendirme (Evaluation)</th><td>Model iş hedefini karşılıyor mu? Hangi ürün gruplarında kötü?</td><td>Teknik metriği iş diline çevirtmek: "MAPE 6 puan düştü" yerine "güvenlik stoğu %8 azalabilir".</td></tr>
    <tr><th>6. Devreye alma (Deployment)</th><td>Öneri kimin ekranına, hangi sıklıkla, hangi kararı değiştirmek için düşecek?</td><td>Süreç değişikliğini, yetkiyi ve izleme sorumlusunu tanımlamak.</td></tr>
  </tbody>
</table></div>
<h3>Aşama kapıları: bütçeyi koşullu açmak</h3>
<p>Robert G. Cooper'ın ürün geliştirme için önerdiği <strong>aşama kapısı (Stage-Gate)</strong> mantığı YZ projelerine çok iyi uyar: Her aşamanın sonunda bir karar toplantısı yapılır ve proje ancak önceden yazılmış ölçütleri karşılarsa bir sonraki aşamanın bütçesini alır. Dört kapılı bir yapı çoğu tedarik zinciri projesi için yeterlidir.</p>
<div class="tbl-wrap"><table>
  <thead><tr><th>Aşama</th><th>Tipik süre ve kapsam</th><th>Kapıdan geçiş ölçütleri</th></tr></thead>
  <tbody>
    <tr><th>Keşif</th><td>2–4 hafta; problem tanımı, veri envanteri, değer tahmini</td><td>Ölçülebilir bir iş metriği var; en kritik 5 veri alanının kalitesi ölçüldü; kaba fayda tahmini maliyetin belirgin biçimde üstünde; bir iş sahibi sorumluluğu üstlendi.</td></tr>
    <tr><th>Kavram kanıtı (PoC)</th><td>4–8 hafta; geçmiş veri üzerinde, sınırlı kapsamda (ör. tek kategori)</td><td>Model, geçmiş dönem testinde mevcut yöntemi önceden belirlenen farkla geçiyor; sonuç birden fazla dönemde tutarlı; veri hazırlığı tekrarlanabilir.</td></tr>
    <tr><th>Pilot</th><td>8–13 hafta; gerçek kullanıcılarla, canlı veriyle, sınırlı bir depo veya bölgede</td><td>İş metriği sahada iyileşti; kullanıcılar öneriyi kullanıyor (kabul oranı hedefte); süreç değişikliği ve yetki kuralları çalışıyor; güncel ROI hâlâ olumlu.</td></tr>
    <tr><th>Ölçekleme</th><td>3–12 ay; tüm kategori, depo veya ülkelere yayılım</td><td>İzleme panosu, yeniden eğitim kuralı, destek modeli ve bütçe sahibi tanımlı; ölçeklenmiş faydanın ilk çeyrek sonuçları raporlandı.</td></tr>
  </tbody>
</table></div>
<div class="callout"><h4>Sahadan örnek (temsili örnek)</h4><p>Kocaeli'de 4.000 SKU yöneten bir kimya distribütörü, tedarikçi teslim süresi tahmini için toplam 3,6 milyon TL'lik bir program planlıyor. Program tek seferde onaylanmak yerine kapılara bölünüyor: keşif 250.000 TL, PoC 600.000 TL, pilot 1,1 milyon TL, ölçekleme 1,65 milyon TL. PoC sonunda modelin, ithal hammaddelerde mevcut sabit lead time varsayımına göre ortalama sapmayı 9 günden 7 güne indirdiği, ancak yerli tedarikçilerde hiçbir iyileşme sağlamadığı görülüyor. Komite projeyi durdurmuyor ama kapsamı ithal hammaddelerle sınırlayıp pilota geçiriyor. Tek seferlik onay modelinde bu öğrenme muhtemelen 1,5 milyon TL harcandıktan sonra gelecekti; burada 850.000 TL'lik harcamayla geldi.</p></div>
<div class="callout"><h4>Liderin soruları</h4><ul>
  <li>Bu projenin başarı ölçütü ve durdurma ölçütü yazılı mı, yoksa sonuçlara bakıp mı karar vereceğiz?</li>
  <li>Model hangi mevcut yöntemle karşılaştırılıyor? "Hiç yoktan iyi" bir karşılaştırma değildir.</li>
  <li>Bir sonraki kapıda kim karar verecek ve o kişi toplantıya gerçekten katılacak mı?</li>
</ul></div>
<div class="callout ok"><h4>Akılda kalacaklar</h4><ul>
  <li>YZ projesi deneyseldir: Kapsam, doğruluk ve fayda ancak denenerek öğrenilir.</li>
  <li>CRISP-DM döngüseldir; veri hazırlığına geri dönmek olağandır ve takvime yazılmalıdır.</li>
  <li>Bütçeyi aşama kapılarıyla, önceden yazılmış ölçütlere bağlı dilimler halinde açın.</li>
  <li>Durdurulan ya da daraltılan bir proje, iyi yönetilmiş bir deneyin meşru sonucudur.</li>
</ul></div>`
    },
    {
      "title": "Çevik İlkeler Sahada: Sprint Ritmi ve Pilot Cehennemi",
      "html": `
<p class="intro">Çevik (agile) yönetim yazılım ekiplerine özgü bir moda değildir; belirsizlik altında kısa döngülerle öğrenmenin disiplinidir. YZ projelerinde bu disiplini kurmayan şirketler genellikle iki uçtan birine düşer: ya hiç başlamaz ya da sonu gelmeyen pilotlarda bütçe tüketir.</p>
<h3>Sahada uygulanacak beş çevik ilke</h3>
<ol>
  <li><strong>Küçük başla, kanıtla, ölçeklendir.</strong> Süreç madenciliğini aynı anda 10 depoda başlatmayın. Tek bir deponun yalnızca "mal kabul" sürecinde başlatın, değeri kanıtlayın, hataları öğrenip diğer 9 depoya yayın. Küçük kapsam, hatanın bedelini ve öğrenme süresini kısaltır.</li>
  <li><strong>Hızlı prototip ve asgari uygulanabilir ürün.</strong> Tüm şirket verisinin yıllarca temizlenmesini beklemeyin. Örneğin satın alma verisinin temiz olan küçük bir kısmıyla en büyük tasarruf fırsatlarını gösteren hızlı bir prototip çıkarın. Ardından sahada kullanılabilecek en sade sürümü, yani <strong>asgari uygulanabilir ürünü veya modeli (Minimum Viable Product / Model, MVP / MVM)</strong> devreye alın. MVP'nin amacı "en az özellik" değil, "en hızlı gerçek kullanıcı geri bildirimi"dir.</li>
  <li><strong>Hızlı başarısız ol (fail fast).</strong> İşe yaramayan bir denemeyi gurur meselesi yapıp sürdürmeyin. Önceden belirlenmiş ölçütler karşılanmıyorsa erken aşamada durdurun ve bütçeyi koruyun. Bunun için başarısızlığın cezalandırılmadığı, öğrenmenin raporlandığı bir kültür gerekir (Modül 2'deki psikolojik güvenlik tartışmasına bakın).</li>
  <li><strong>Son kullanıcıyı ilk gün masaya oturtun.</strong> Depo şefinin veya talep planlama uzmanının fikrini almadan geliştirilen "teknik olarak harika" bir arayüz, sahada kimse kullanmadığı için değer üretmez. Kullanıcı yalnızca test için değil, problemi tanımlamak için de masada olmalıdır.</li>
  <li><strong>Karma ekipler.</strong> İşi bilen operasyoncu ile modeli geliştiren veri uzmanı aynı toplantılarda yan yana çalışmalıdır. Operasyoncu "bu SKU'nun satışı Ramazan Bayramı'na göre kayar" bilgisini verir; veri uzmanı bunu bir değişkene çevirir.</li>
</ol>
<h3>İki haftalık sprint ritmi</h3>
<p>Scrum çerçevesindeki <strong>sprint</strong>, sabit uzunlukta (çoğunlukla iki hafta) bir çalışma döngüsüdür. YZ projelerinde iki hafta, hem anlamlı bir deney yapmaya hem de yanlış yöne fazla gitmemeye yetecek bir süredir. Aşağıdaki ritim, kod yazmayan bir yöneticinin de izleyebileceği biçimde kurgulanmıştır.</p>
<div class="tbl-wrap"><table>
  <thead><tr><th>Toplantı</th><th>Ne zaman, ne kadar</th><th>Kimler</th><th>Çıktı</th></tr></thead>
  <tbody>
    <tr><th>Sprint planlama</th><td>Sprintin ilk günü, 1–2 saat</td><td>Ürün sahibi, veri ekibi, iş temsilcisi</td><td>Bu sprintte test edilecek hipotez ve bitti tanımı (ör. "kampanya değişkeni eklenince MAPE ölçülmüş olacak").</td></tr>
    <tr><th>Günlük kısa toplantı</th><td>Her gün, 15 dakika</td><td>Çekirdek ekip</td><td>Engeller: veri erişimi, onay bekleyen konu, belirsiz iş kuralı.</td></tr>
    <tr><th>Sprint gözden geçirme</th><td>Son gün, 1 saat</td><td>Ekip, son kullanıcılar, ilgili yöneticiler</td><td>Çalışan bir şey gösterilir: tahmin ekranı, öneri listesi, karşılaştırma grafiği. Slayt değil.</td></tr>
    <tr><th>Retrospektif</th><td>Son gün, 45 dakika</td><td>Çekirdek ekip</td><td>Çalışma biçiminde bir sonraki sprintte değişecek tek bir şey.</td></tr>
  </tbody>
</table></div>
<p><strong>Ürün sahibi (product owner)</strong>, iş birimini temsil eden ve iş listesinin önceliğine karar veren kişidir (rolün ayrıntısı Modül 7'de). Tedarik zinciri projelerinde bu kişi genellikle talep planlama müdürü, depo operasyon müdürü veya satın alma kategori lideridir; BT proje yöneticisi değildir. Ürün sahibinin haftada en az birkaç saatini projeye ayırması gerekir. "Adı ürün sahibi ama takvimi dolu" bir yönetici, çevik projenin en sık rastlanan tıkanma noktasıdır.</p>
<p>Karma bir YZ ekibinin tipik çekirdeği şöyledir: ürün sahibi (iş), bir veya iki veri bilimci, bir veri mühendisi (veri hatları ve entegrasyon), bir süreç veya iş analisti, son kullanıcıları temsil eden bir YZ şampiyonu ve gerektiğinde BT altyapı ile bilgi güvenliği temsilcileri. Beş ile dokuz kişi arası, kararların hızlı alınabileceği bir büyüklüktür.</p>
<h3>Pilot cehennemi ve çıkış yolu</h3>
<p>Sektörde <strong>pilot cehennemi (pilot purgatory)</strong> olarak anılan durum, şirketin çok sayıda başarılı görünen pilotu olduğu hâlde hiçbirinin ölçeklenmemesidir. Her yıl yeni bir pilot başlar, sunumlarda "umut verici sonuçlar" gösterilir, ancak P&amp;L'de iz kalmaz. Bunun nedenleri genellikle teknik değil, yönetimseldir.</p>
<div class="tbl-wrap"><table>
  <thead><tr><th>Neden</th><th>Belirti</th><th>Çıkış yolu</th></tr></thead>
  <tbody>
    <tr><th>Ölçeklemenin sahibi yok</th><td>Pilotu inovasyon ekibi yürütür, operasyon "bizim projemiz değil" der.</td><td>Pilot başlamadan ölçekleme bütçesinin ve sahibinin (iş birimi) belirlenmesi.</td></tr>
    <tr><th>Başarı ölçütü belirsiz</th><td>Her sonuç "başarılı" ilan edilir, kimse durdurma kararı vermez.</td><td>Kapı ölçütlerinin pilot öncesinde yazılması ve komite tarafından imzalanması.</td></tr>
    <tr><th>Pilot gerçek süreçten kopuk</th><td>Model ayrı bir ekranda çalışır, planlamacı ERP'de eski yöntemle devam eder.</td><td>Önerinin kullanıcının mevcut iş akışına (ERP, APS, WMS ekranı) entegre edilmesi.</td></tr>
    <tr><th>Altyapı tek seferlik</th><td>Pilot verisi elle hazırlanmış Excel dosyalarıyla beslenir.</td><td>Pilotun ikinci yarısında otomatik veri hattının kurulması; elle beslenen model ölçeklenmez.</td></tr>
    <tr><th>Çok fazla eşzamanlı pilot</th><td>Kaynaklar 8–10 pilota bölünür, hiçbiri derinleşmez.</td><td>Portföyü değer-karmaşıklık matrisiyle (Modül 5) daraltıp en fazla 2–3 öncelikli pilota odaklanmak.</td></tr>
  </tbody>
</table></div>
<div class="callout"><h4>Sahadan örnek (temsili örnek)</h4><p>İstanbul Tuzla'da e-ticaret müşterilerine hizmet veren bir fulfilment deposu, toplama rotası optimizasyonu için iki haftalık sprintlerle çalışıyor. İlk sprintte yalnızca bir koridor grubunda, günde yaklaşık 6.000 sipariş satırı için rota önerisi üretiliyor. Gözden geçirmede depo şefi, modelin ağır ürünleri rotanın sonuna koymadığını, bu yüzden toplayıcıların öneriyi göz ardı ettiğini söylüyor. İkinci sprintte "ağır ürün en altta" kuralı eklenince öneri uygulanma oranı %45'ten %80'e çıkıyor ve satır başına toplama süresi 38 saniyeden 33 saniyeye iniyor. 12 haftalık bir kapalı geliştirme sürecinde bu bilgi ancak canlıya geçişte, çok daha pahalıya öğrenilirdi.</p></div>
<div class="callout"><h4>Sık yapılan hatalar</h4><ul>
  <li>Sprinti "iki haftalık mini şelale" haline getirip gözden geçirmede çalışan bir şey yerine durum raporu sunmak.</li>
  <li>Ürün sahibi olarak, karar yetkisi ve zamanı olmayan birini atamak.</li>
  <li>Pilotun ölçekleme bütçesini pilot bittikten sonra aramaya başlamak.</li>
</ul></div>
<div class="callout ok"><h4>Akılda kalacaklar</h4><ul>
  <li>Beş ilke: küçük başla, hızlı prototip ve MVP, hızlı başarısız ol, son kullanıcı masada, karma ekip.</li>
  <li>İki haftalık sprintin sonunda slayt değil, çalışan bir çıktı gösterilir.</li>
  <li>Ürün sahibi iş biriminden gelir; zamanı ve karar yetkisi olmalıdır.</li>
  <li>Pilot cehenneminden çıkışın anahtarı, ölçeklemenin sahibini ve bütçesini pilot başlamadan belirlemektir.</li>
</ul></div>`
    },
    {
      "title": "Veri Temeli: Kalite Boyutları, Veri Karnesi ve Ana Veri",
      "html": `
<p class="intro">Bir YZ modeli, beslendiği verinin kalitesini aşamaz. Tedarik zincirinde verinin çoğu operasyonu yürütmek için yeterli, ama tahmin ve optimizasyon için yetersizdir; çünkü insanlar eksik veriyi kafalarında tamamlar, model tamamlayamaz.</p>
<h3>Veri kalitesinin beş boyutu</h3>
<p>Veri yönetimi literatüründe (ör. DAMA-DMBOK) farklı listeler bulunur; tedarik zinciri yöneticisi için en kullanışlı olanı aşağıdaki beş boyuttur. Her birinin ölçülebilir bir tanımı olmalıdır; "verimiz kötü" bir tespit değil, bir şikâyettir.</p>
<div class="tbl-wrap"><table>
  <thead><tr><th>Boyut</th><th>Tanım</th><th>Tedarik zinciri örneği ve ölçüm</th></tr></thead>
  <tbody>
    <tr><th>Eksiksizlik (completeness)</th><td>Zorunlu alanların dolu olması</td><td>Malzeme ana verisinde ağırlık, hacim ve palet katsayısı dolu SKU oranı.</td></tr>
    <tr><th>Doğruluk (accuracy)</th><td>Kaydın gerçeği yansıtması</td><td>ERP'deki planlanan teslim süresi ile son 12 aydaki gerçekleşen teslim süresinin ±%20 içinde kalma oranı.</td></tr>
    <tr><th>Tutarlılık (consistency)</th><td>Aynı bilginin sistemler arasında aynı olması</td><td>ERP ile WMS'teki birim dönüşüm katsayılarının (1 koli = 12 adet) eşleşme oranı.</td></tr>
    <tr><th>Güncellik (timeliness)</th><td>Verinin karar için zamanında ve güncel olması</td><td>Stok hareketlerinin aynı gün sisteme işlenme oranı; tedarikçi fiyat listesinin son güncelleme tarihi.</td></tr>
    <tr><th>Benzersizlik (uniqueness)</th><td>Aynı varlığın tek kayıtla temsil edilmesi</td><td>Aynı tedarikçinin farklı vergi numarası yazımlarıyla açılmış mükerrer kayıt sayısı.</td></tr>
  </tbody>
</table></div>
<p>Dikkat edilmesi gereken nokta: Boyutlar birbirinin yerine geçmez. Bir alan %100 dolu olup %50 yanlış olabilir. Tedarik zincirinde en sık görülen tuzak budur: ERP kurulumu sırasında zorunlu yapılan lead time alanı her SKU'da doludur, ama içindeki değer yıllar önce girilmiş varsayılan bir sayıdır.</p>
<h3>Tedarik zincirine özgü veri sorunları</h3>
<ul>
  <li><strong>Birim dönüşümleri:</strong> Satın alma "ton", depo "palet", satış "koli", muhasebe "adet" ile çalışır. Dönüşüm katsayısı yanlışsa, model talebi 12 kat fazla veya az görür.</li>
  <li><strong>Güncel olmayan lead time alanları:</strong> Tedarikçi değiştiği, liman yoğunlaştığı veya taşıma modu değiştiği hâlde ana veride eski süre durur. Güvenlik stoğu ve sipariş zamanı bu yanlış sayı üzerinden hesaplanır.</li>
  <li><strong>Sansürlenmiş talep:</strong> Stoksuz kalınan dönemde satış sıfır görünür ama talep sıfır değildir. Bu dönemler işaretlenmezse model gerçek talebi olduğundan düşük öğrenir (ayrıntısı bir sonraki bölümde).</li>
  <li><strong>Sipariş tarihi karmaşası:</strong> Müşteri sipariş tarihi, istenen teslim tarihi, sevk tarihi ve faturalama tarihi farklıdır. Talep tahmini fatura tarihine göre yapılırsa sevkiyat kapasitesi kısıtları talep gibi görünür.</li>
  <li><strong>Ürün yaşam döngüsü:</strong> Yeni ürün eskisinin yerine geçtiğinde iki SKU arasındaki bağ ("halef-selef" ilişkisi) tanımlanmazsa yeni ürünün geçmişi yok sanılır.</li>
  <li><strong>Serbest metin alanları:</strong> İade nedeni, gecikme açıklaması, kalite notu gibi bilgiler kodlu değil serbest metin olarak tutulur ve analiz edilemez.</li>
</ul>
<h3>Veri karnesi: sorunu görünür kılmak</h3>
<p><strong>Veri karnesi (data quality scorecard)</strong>, modelin kullanacağı kritik alanları kalite boyutlarına göre puanlayan, aylık izlenen ve her satırın bir sorumlusu olan bir tablodur. Aşağıdaki örnek bir talep ve tedarik planlama pilotu içindir.</p>
<div class="tbl-wrap"><table>
  <thead><tr><th>Veri alanı</th><th>Boyut</th><th>Ölçüm kuralı</th><th>Mevcut</th><th>Hedef</th><th>Sorumlu</th></tr></thead>
  <tbody>
    <tr><th>Tedarikçi lead time</th><td>Eksiksizlik</td><td>Dolu kayıt / aktif SKU</td><td>%96</td><td>%99</td><td>Satın alma</td></tr>
    <tr><th>Tedarikçi lead time</th><td>Doğruluk</td><td>Gerçekleşen ile ±%20 içinde</td><td>%58</td><td>%85</td><td>Satın alma</td></tr>
    <tr><th>Birim dönüşüm katsayısı</th><td>Tutarlılık</td><td>ERP ile WMS eşleşmesi</td><td>%91</td><td>%99,5</td><td>Ana veri ekibi</td></tr>
    <tr><th>Stoksuzluk işareti</th><td>Eksiksizlik</td><td>Stoksuz günlerin işaretlenme oranı</td><td>%0</td><td>%95</td><td>Talep planlama</td></tr>
    <tr><th>Kampanya takvimi</th><td>Güncellik</td><td>Kampanyanın en az 4 hafta önce girilmesi</td><td>%40</td><td>%90</td><td>Pazarlama</td></tr>
    <tr><th>Tedarikçi kartı</th><td>Benzersizlik</td><td>Mükerrer kayıt oranı</td><td>%6</td><td>%1</td><td>Satın alma</td></tr>
  </tbody>
</table></div>
<p class="muted">Tablodaki değerler temsilidir. Mevcut değer sütunu, pilotun ilk iki haftasında ölçülmelidir.</p>
<h3>Ana veri yönetimi ve veri sorumlusu modeli</h3>
<p><strong>Ana veri yönetimi (Master Data Management, MDM)</strong>, malzeme, tedarikçi, müşteri ve lokasyon gibi temel varlıkların tüm sistemlerde tek ve tutarlı tanımla tutulmasını sağlar. A deposunda "Koli", B deposunda "Paket", muhasebede "Adet" olarak geçen birimler MDM ile tekilleştirilir; dönüşüm katsayıları tek bir yerde tutulur. Tedarik zinciri için üç ana veri alanı kritiktir:</p>
<div class="cards-3">
  <div><b>Malzeme ana verisi</b>Birim ve dönüşüm, ağırlık-hacim, ambalaj hiyerarşisi, planlama parametreleri (lead time, MOQ, sipariş katı, güvenlik stoğu yöntemi), ABC/XYZ sınıfı, halef-selef ilişkisi.</div>
  <div><b>Tedarikçi ana verisi</b>Tekil kimlik, menşe ülke, teslim şartı (Incoterms), ödeme vadesi, sözleşmeli ve gerçekleşen teslim süresi, kalite ve sürdürülebilirlik sınıfı.</div>
  <div><b>Lokasyon ana verisi</b>Depo, fabrika, bayi ve teslimat noktaları; koordinat, kapasite, çalışma takvimi, mal kabul saatleri, bölge eşleştirmesi.</div>
</div>
<p>Veri kalitesi yalnızca BT'nin işi değildir. <strong>Veri sorumlusu (data steward)</strong> modelinde her veri alanının bir iş birimi sahibi vardır: Satın alma müdürü tedarikçi verisinin, lojistik müdürü taşıma ve lokasyon verisinin, talep planlama müdürü planlama parametrelerinin doğruluğundan sorumludur. BT ise altyapıyı, erişimi ve kontrol kurallarını sağlar. Bu sorumluluğun kalıcı olması için veri karnesindeki hedeflerin ilgili yöneticinin performans hedeflerine bağlanması etkili bir yoldur.</p>
<div class="callout"><h4>Sahadan örnek (temsili örnek)</h4><p>Bursa'da bir otomotiv yan sanayi şirketi 2.500 satın alınan malzeme için güvenlik stoğu modeli kuruyor. Veri karnesi, ERP'deki lead time alanının %97 dolu olduğunu, ancak yalnızca %55'inin gerçekleşen değerlere ±%20 yakınlıkta olduğunu gösteriyor. Uzak Doğu'dan gelen bir malzeme grubunda ERP'de 30 gün yazılıyken son 12 ayın ortalaması 52 gün. Satın alma ekibi, ilk ay A sınıfı 400 malzemenin lead time değerini gerçekleşen veriyle günceller. Model henüz devreye alınmadan, yalnızca bu düzeltmeyle stoksuzluk kaynaklı hat duruşu uyarıları belirgin biçimde azalır. Ders: Bazen en hızlı getiri, modelden önce veri düzeltmesinden gelir.</p></div>
<div class="callout"><h4>Liderin soruları</h4><ul>
  <li>Modelin kullanacağı en kritik beş alanın her biri için doluluk ve doğruluk oranı nedir? Kim ölçtü?</li>
  <li>Her alanın bir iş birimi sahibi var mı, yoksa sorumluluk "BT'de" mi bırakıldı?</li>
  <li>Planlama parametreleri (lead time, MOQ, güvenlik stoğu) en son ne zaman ve hangi veriyle güncellendi?</li>
</ul></div>
<div class="callout ok"><h4>Akılda kalacaklar</h4><ul>
  <li>Veri kalitesini beş boyutta ölçün: eksiksizlik, doğruluk, tutarlılık, güncellik, benzersizlik. Dolu alan doğru alan değildir.</li>
  <li>Veri karnesi, her satırı sorumlusu ve hedefi olan, aylık izlenen bir yönetim aracıdır.</li>
  <li>Malzeme, tedarikçi ve lokasyon ana verisi tedarik zinciri YZ'sinin temelidir.</li>
  <li>Veri sorumluluğu iş birimlerindedir; BT altyapıyı ve kuralları sağlar.</li>
</ul></div>`
    },
    {
      "title": "Önyargı ve Adalet: Tarihsel Verinin Gizli Mirası",
      "html": `
<p class="intro">Bir model geçmişten öğrenir; geçmişteki kararlar yanlı, eksik veya bir dönemin kısıtlarına bağlıysa model bu yanlılığı otomatikleştirir ve ölçekler. Tedarik zincirinde önyargı genellikle etik bir tartışma olarak başlamaz; kaybedilen müşteri, haksız yere elenen tedarikçi veya yanlış yere konan stok olarak ortaya çıkar.</p>
<h3>Önyargı nereden gelir?</h3>
<p>Yapay zekada <strong>önyargı (bias)</strong>, modelin belirli bir grup, bölge, ürün veya tedarikçi için sistematik olarak farklı ve haksız sonuç üretmesidir. Modül 1'deki istatistiksel "sapma" (tahminin sürekli fazla veya eksik olması) ile karıştırılmamalıdır; ikisi ilişkili olabilir ama önyargı, sonucun kimi etkilediğine dair bir sorudur. Tedarik zincirinde dört tipik kaynak vardır:</p>
<div class="tbl-wrap"><table>
  <thead><tr><th>Kaynak</th><th>Nasıl oluşur?</th><th>Tedarik zinciri örneği</th></tr></thead>
  <tbody>
    <tr><th>Tarihsel karar önyargısı</th><td>Geçmişteki insan kararları veri olarak kaydedilmiştir.</td><td>Yıllarca belirli ilçelere az araç ayrıldığı için teslimat performansı düşük görünür; model bu bölgeleri "kârsız ve sorunlu" sanıp kapsam dışı önerir.</td></tr>
    <tr><th>Sansürlenmiş talep</th><td>Gözlenen satış, gerçek talebin yalnızca karşılanan kısmıdır.</td><td>Stoksuz kalınan mağazada satış düşük görünür; model daha az stok önerir; stoksuzluk artar.</td></tr>
    <tr><th>Temsil önyargısı</th><td>Bazı gruplar veride az temsil edilir.</td><td>Yeni ve küçük yerli tedarikçilerin az sipariş geçmişi olduğu için risk puanları belirsiz ve yüksek çıkar; model hep büyük tedarikçileri önerir.</td></tr>
    <tr><th>Vekil değişken (proxy)</th><td>Masum görünen bir değişken, hassas bir özelliği dolaylı olarak taşır.</td><td>Posta kodu, sosyo-ekonomik düzeyi temsil eder; teslimat önceliği veya kredi limiti posta koduna bağlanırsa belirli mahalleler sistematik olarak dezavantajlı olur.</td></tr>
  </tbody>
</table></div>
<div class="callout"><h4>Erdemli döngü ve kısır döngü</h4><p>Yapay zeka kullanıldıkça yeni veri üretir ve bu yeni veriyle beslendikçe iyileşir; buna <strong>erdemli döngü (virtuous cycle)</strong> denir. Döngünün tersi de mümkündür: Stoksuz haftalarda sıfır satışı "talep yok" diye öğrenen model daha az stok önerir, daha çok stoksuzluk yaşanır ve döngü kısırlaşır. Modelin kendi kararlarının sonucunu yeniden veri olarak öğrendiği her sistemde bu geri besleme riski vardır. Stoksuzluk dönemlerini işaretlemek ve planlamacı müdahalelerini nedenleriyle kayıt altına almak bu yüzden önemlidir.</p></div>
<h3>Önyargı nasıl tespit edilir?</h3>
<p>Önyargı tespiti kod yazmayı gerektirmez; doğru soruları sormayı ve sonuçları segmentlere ayırarak okumayı gerektirir. Aşağıdaki beş adım, yönetim kurulu sunumundan önce her model için istenebilir.</p>
<ol>
  <li><strong>Etkilenen grupları listeleyin.</strong> Model kimin hakkında karar veriyor? Bölgeler, müşteri segmentleri, tedarikçi tipleri (büyük-küçük, yerli-ithal), ürün grupları, vardiyalar.</li>
  <li><strong>Performansı segmentlere ayırın.</strong> Ortalama doğruluk yanıltıcıdır. Model genelde %88 doğru olup kırsal teslimat noktalarında %60 doğru olabilir. Her segment için hata oranı ve hata yönü ayrı raporlanmalıdır.</li>
  <li><strong>Sonuç oranlarını karşılaştırın.</strong> Model önerilerinin gruplar arası dağılımına bakın: Hangi bölgelere "ertesi gün teslimat" sözü veriliyor, hangi tedarikçiler "onaylı" listesinde kalıyor? İnsan kaynaklarında kullanılan "beşte dört kuralı" (bir grubun olumlu sonuç oranı en iyi grubun %80'inin altındaysa dikkat) burada da kaba bir alarm eşiği olarak kullanılabilir; yasal bir ölçüt olarak değil, inceleme tetikleyicisi olarak.</li>
  <li><strong>Değişkenleri sorgulayın.</strong> Modelin en etkili değişkenleri hangileri? Posta kodu, şirket büyüklüğü, kuruluş yılı gibi değişkenler gerçek bir iş nedeni mi, yoksa bir vekil mi? Açıklanabilirlik araçları (Modül 1) bu soruyu yanıtlamaya yardım eder.</li>
  <li><strong>Karşı-olgusal test yapın.</strong> Aynı kaydı tek bir değişkeni değiştirerek modele yeniden verin: Tedarikçi aynı performansla ama "küçük işletme" yerine "büyük işletme" olsaydı puanı ne olurdu? Fark büyükse model performansı değil, profili puanlıyor demektir.</li>
</ol>
<h3>Ne yapılır?</h3>
<p>Tespit edilen önyargı için tek bir çözüm yoktur; çoğu zaman birkaçı birlikte uygulanır. Veri düzeyinde: sansürlenmiş talep düzeltilir, az temsil edilen gruplar için ek veri toplanır, yanlı geçmiş kararların dönemi eğitim verisinden çıkarılır. Model düzeyinde: vekil değişkenler çıkarılır veya etkisi sınırlandırılır. Karar düzeyinde: belirli kararlar (ör. bir bölgenin teslimat kapsamından çıkarılması, bir tedarikçinin listeden düşürülmesi) modelin otomatik yetkisinden alınır ve insan onayına bağlanır. Yönetişim düzeyinde: önyargı kontrolleri modelin canlıya alınma kontrol listesine ve periyodik izleme raporuna eklenir.</p>
<p>Düzenleyici çerçeve de hızla gelişiyor. Kişisel veri işleyen modeller KVKK kapsamındadır; AB pazarına ürün veya hizmet sunan şirketler AB Yapay Zeka Yasası'nın (EU AI Act) risk sınıflandırmasını izlemelidir. Tedarik zinciri uygulamalarının çoğu yüksek riskli sınıfta yer almasa da, çalışan performansını değerlendiren veya kişilere ilişkin karar veren uygulamalar farklı değerlendirilebilir. Güncel yükümlülükler için resmi kaynaklara ve hukuk biriminize başvurun.</p>
<div class="callout"><h4>Sahadan örnek (temsili örnek)</h4><p>Ankara merkezli bir ilaç dağıtım şirketi, eczanelere teslimat sıklığını belirleyen bir model geliştiriyor. Model, geçmiş veriye göre sipariş başına kârlılığı düşük olan 140 kırsal eczaneyi haftada bir teslimata indirmeyi öneriyor. Segment analizi, bu eczanelerin düşük kârlılığının büyük ölçüde geçmişte bölgeye ayrılan tek aracın uzun rotasından kaynaklandığını gösteriyor; yani düşük performans eczanelerin değil, şirketin kendi geçmiş kaynak kararının sonucu. Ayrıca bu eczanelerde stoksuzluk nedeniyle kaybedilen siparişler veride hiç görünmüyor. Ekip, kayıp sipariş tahmini ile talebi düzeltip rotayı yeniden tasarladığında 140 eczaneden yalnızca 35'i için seyrek teslimatın gerçekten ekonomik olduğu ortaya çıkıyor. Son karar, bölge müdürünün onayına bağlanıyor.</p></div>
<div class="callout"><h4>Sık yapılan hatalar</h4><ul>
  <li>Hassas değişkeni (ör. bölge) modelden çıkarıp sorunun çözüldüğünü sanmak; vekil değişkenler aynı bilgiyi taşımaya devam eder.</li>
  <li>Yalnızca genel doğruluğa bakmak; önyargı segmentlerde saklanır.</li>
  <li>Önyargı kontrolünü bir kerelik yapmak; model yeniden eğitildikçe yeni önyargı oluşabilir.</li>
</ul></div>
<div class="callout ok"><h4>Akılda kalacaklar</h4><ul>
  <li>Model geçmiş kararları öğrenir; geçmiş yanlıysa yanlılık otomatikleşir ve ölçeklenir.</li>
  <li>Dört tipik kaynak: tarihsel karar, sansürlenmiş talep, temsil eksikliği, vekil değişken.</li>
  <li>Performansı ve sonuç oranlarını segmentlere ayırarak okuyun; karşı-olgusal test yapın.</li>
  <li>Kapsam dışı bırakma veya listeden çıkarma gibi ağır kararları insan onayına bağlayın.</li>
</ul></div>`
    },
    {
      "title": "MLOps Yönetici Düzeyinde: Canlıya Alma, İzleme ve Kayma",
      "html": `
<p class="intro">Bir model canlıya alındığı gün eskimeye başlar. Pazar değişir, ürün portföyü değişir, müşteri davranışı değişir; model ise kendisine öğretilen dünyada kalır. Modelin değerini korumak, onu geliştirmek kadar yönetim dikkati gerektirir.</p>
<h3>MLOps nedir ve yöneticiyi neden ilgilendirir?</h3>
<p><strong>MLOps (Machine Learning Operations)</strong>, makine öğrenimi modellerinin canlıya alınması, izlenmesi, güncellenmesi ve gerektiğinde geri alınması için kullanılan süreç, araç ve sorumluluklar bütünüdür. Yazılım dünyasındaki DevOps'un modellere uyarlanmış hâlidir. Yönetici olarak MLOps aracının adını bilmeniz gerekmez; ancak şu dört soruya yanıt istemeniz gerekir: Model nasıl canlıya alındı? Kim, neyi, hangi sıklıkla izliyor? Ne olunca yeniden eğitiliyor? Bir sorun çıkarsa önceki sürüme ne kadar sürede dönülebiliyor?</p>
<h3>Canlıya alma biçimleri</h3>
<div class="tbl-wrap"><table>
  <thead><tr><th>Biçim</th><th>Nasıl çalışır?</th><th>Ne zaman uygun?</th></tr></thead>
  <tbody>
    <tr><th>Gölge çalıştırma (shadow mode)</th><td>Model gerçek veriyle çalışır, öneri üretir ama kararları değiştirmez; sonuçlar mevcut yöntemle karşılaştırılır.</td><td>Pilotun ilk haftaları; hata maliyeti yüksek kararlar (üretim planı, büyük satın alma).</td></tr>
    <tr><th>Kademeli devreye alma (canary)</th><td>Model önce küçük bir kapsamda (bir depo, bir kategori, SKU'ların %10'u) karar verir; sorun yoksa kapsam genişletilir.</td><td>Ölçekleme aşaması; çok lokasyonlu yapılar.</td></tr>
    <tr><th>Şampiyon-meydan okuyan (champion-challenger)</th><td>Canlıdaki model (şampiyon) ile yeni sürüm (meydan okuyan) aynı dönemde paralel çalışır; yeni sürüm ancak kanıtlanmış üstünlükle yerini alır.</td><td>Yeniden eğitim sonrası; olgun modeller.</td></tr>
    <tr><th>İnsan onaylı öneri</th><td>Model öneri yapar, planlamacı onaylar veya değiştirir.</td><td>Güvenin henüz oluşmadığı ve istisnaların sık olduğu süreçler.</td></tr>
  </tbody>
</table></div>
<h3>Model kayması: veri kayması ve kavram kayması</h3>
<p><strong>Model kayması (model drift)</strong>, modelin eğitildiği koşullar ile bugünkü koşullar arasındaki fark büyüdükçe performansın düşmesidir. Yönetici düzeyinde iki türünü ayırt etmek yeterlidir:</p>
<div class="compare">
  <div class="no"><b>Veri kayması (data drift)</b>Modele giren verinin dağılımı değişir. Örnek: Şirket yeni bir e-ticaret kanalı açar, sipariş büyüklükleri küçülür ve sıklığı artar; model ağırlıklı olarak toptan siparişlerle eğitilmiştir. İlişkiler aynı kalabilir ama model daha önce görmediği bir bölgede çalışmaktadır.</div>
  <div class="yes"><b>Kavram kayması (concept drift)</b>Girdi ile sonuç arasındaki ilişki değişir. Örnek: Yüksek enflasyon döneminde aynı %10'luk indirim, eskisinden çok farklı bir talep artışı yaratır; ya da müşteriler fiyat artışı beklentisiyle öne çekilmiş alım yapar. Veri benzer görünse de "kurallar" değişmiştir.</div>
</div>
<p>Kaymanın önemli bir kısmı aslında modelden değil, veri hattından kaynaklanır: Kopan bir entegrasyon, değişen bir ERP alanı, yeni açılan ama ana veride tanımlanmamış bir depo. Bu nedenle izleme, model performansından önce veri hattının sağlığıyla başlar.</p>
<h3>İzleme panosu: beş katmanlı metrik seti</h3>
<div class="tbl-wrap"><table>
  <thead><tr><th>Katman</th><th>Örnek metrikler</th><th>Sıklık ve alarm</th></tr></thead>
  <tbody>
    <tr><th>Veri hattı sağlığı</th><td>Verinin zamanında gelme oranı, eksik kayıt sayısı, beklenmeyen boş veya sıfır değerler</td><td>Günlük; eşik aşılırsa veri mühendisine otomatik alarm.</td></tr>
    <tr><th>Girdi dağılımı (veri kayması)</th><td>Ortalama sipariş büyüklüğü, yeni SKU oranı, kanal karması; dağılım farkını ölçen Popülasyon İstikrar Endeksi (Population Stability Index, PSI) gibi göstergeler</td><td>Haftalık; belirgin değişim veri bilimciye bildirilir.</td></tr>
    <tr><th>Model performansı</th><td>Ürün grubu bazında MAPE ve sapma, tahmin aralığı dışında kalan gerçekleşme oranı</td><td>Haftalık; ardışık iki hafta eşik aşılırsa kök neden analizi.</td></tr>
    <tr><th>İş etkisi</th><td>Dolum oranı, OTIF, stok gün sayısı, acil navlun tutarı</td><td>Aylık; S&amp;OP toplantısında gözden geçirme.</td></tr>
    <tr><th>Benimseme</th><td>Öneri kabul oranı, manuel düzeltme oranı ve büyüklüğü</td><td>Haftalık; ani artış güven veya kalite sorunu işaretidir.</td></tr>
  </tbody>
</table></div>
<h3>Yeniden eğitim tetikleyicileri ve versiyonlama</h3>
<p>Yeniden eğitim dört tür tetikleyiciyle yapılır: <strong>takvime bağlı</strong> (ör. her ay sonu), <strong>performansa bağlı</strong> (MAPE eşiği aşıldığında), <strong>kaymaya bağlı</strong> (girdi dağılımı belirgin değiştiğinde) ve <strong>olaya bağlı</strong> (yeni kanal, büyük müşteri kaybı, fiyat politikası değişikliği). Hangi tetikleyicinin kullanılacağı, kimin onay vereceği ve yeni modelin hangi testten geçeceği yazılı bir kurala bağlanmalıdır.</p>
<p><strong>Versiyonlama</strong>, her model sürümünün hangi veriyle, hangi kodla ve hangi ayarlarla üretildiğinin kayıt altında tutulmasıdır. Bunun yönetim açısından anlamı şudur: Bir denetçi veya müşteri "Geçen mart ayındaki o kararı hangi model verdi?" diye sorduğunda yanıt verebilmek ve yeni sürüm sorun çıkarırsa birkaç saat içinde önceki sürüme dönebilmek.</p>
<h3>Şok dönemlerinde tahmin modelleri</h3>
<p>Pandemi, ani kur şoku, liman kapanması veya büyük bir deprem gibi olaylarda geçmiş veriden öğrenen modeller tipik olarak üç hata yapar: Şokun ilk haftalarında geç tepki verir, şok geçtikten sonra ise o dönemi "normal" sanıp yanlış örüntü öğrenir. Türkiye'de sert kur hareketlerinin yaşandığı dönemlerde öne çekilmiş alımlar, stoklama davranışı ve fiyat etiketlerinin sık değişmesi talep verisini birkaç ay boyunca bozabilir. Önceden yazılmış bir <strong>kriz protokolü</strong> şunları içermelidir:</p>
<ul>
  <li>Otomatik kararların geçici olarak insan onayına alınması ve planlamacı müdahalesinin artmasının beklenmesi.</li>
  <li>Kısa vadeli tahmin için daha kısa veri penceresi veya talep algılama sinyallerinin (Modül 1) ağırlığının artırılması.</li>
  <li>Kur, fiyat endeksi gibi dış değişkenlerin modele açık sürücü olarak eklenmesi ve senaryo bazlı planlama.</li>
  <li>Şok döneminin veride işaretlenmesi; sonraki eğitimlerde bu dönemin ayrı ele alınması veya dışlanması.</li>
</ul>
<div class="callout"><h4>Sahadan örnek (temsili örnek)</h4><p>Gaziantep'te bir gıda üreticisinin bakliyat kategorisinde haftalık MAPE yıllarca %18 civarındadır. Ani bir kur hareketinin ardından bayiler fiyat artışı beklentisiyle iki hafta boyunca normalin iki katı sipariş verir, ardından altı hafta düşük sipariş gelir. İzleme panosu ikinci hafta girdi dağılımında belirgin değişim, üçüncü hafta MAPE'de %31 ile eşik aşımı gösterir. Kriz protokolü devreye girer: Önümüzdeki 8 hafta için planlamacı onayı zorunlu olur, öne çekilmiş alım dönemi veride işaretlenir. Şok sonrası yeniden eğitimde bu dönem ayrı ele alınır; model 10 hafta sonra %19 MAPE ile normal düzeyine döner. Protokol olmasaydı, model öne çekilmiş alımı kalıcı talep artışı sanıp fazla üretim önerecekti.</p></div>
<div class="callout"><h4>Liderin soruları</h4><ul>
  <li>Canlıdaki her modelin bir izleme sorumlusu ve yazılı bir yeniden eğitim kuralı var mı?</li>
  <li>Önceki model sürümüne dönmemiz ne kadar sürer?</li>
  <li>Bir sonraki şokta otomatik kararları kim, hangi kritere göre durduracak?</li>
</ul></div>
<div class="callout ok"><h4>Akılda kalacaklar</h4><ul>
  <li>MLOps, modelin değerini canlıda korumanın süreç ve sorumluluk disiplinidir.</li>
  <li>Veri kayması girdinin, kavram kayması ilişkinin değişmesidir; ikisi de izlenmelidir.</li>
  <li>İzleme beş katmanlıdır: veri hattı, girdi dağılımı, model performansı, iş etkisi, benimseme.</li>
  <li>Şok dönemleri için kriz protokolünü şoktan önce yazın.</li>
</ul></div>`
    },
    {
      "title": "Değişim ve Benimseme: Güven, İstisna Yönetimi ve Metrikler",
      "html": `
<p class="intro">Teknik olarak başarılı bir modelin değer üretmesi, ancak insanlar onun önerisine göre farklı karar verdiğinde mümkündür. Birçok YZ projesi doğruluk eksikliğinden değil, kimsenin öneriyi kullanmamasından başarısız olur.</p>
<h3>Güvenin üç dayanağı</h3>
<p>Planlamacı, satın almacı veya depo şefi bir modele üç koşul sağlandığında güvenir: <strong>yetkinlik</strong> (model çoğu zaman doğru mu?), <strong>anlaşılabilirlik</strong> (neden bu öneriyi yaptı?) ve <strong>öngörülebilirlik</strong> (nerede hata yapacağını biliyor muyum?). Akademik çalışmalar, insanların bir algoritmanın hata yaptığını gördükten sonra ona, aynı hatayı yapan bir insana göre çok daha hızlı güvenini kaybettiğini gösteriyor; bu eğilim <strong>algoritma kaçınması (algorithm aversion)</strong> olarak anılır. Aynı araştırma çizgisi, kullanıcılara öneriyi sınırlı ölçüde değiştirme hakkı verildiğinde modeli kullanma isteğinin belirgin biçimde arttığını da bulmuştur. Yönetim açısından ders açıktır: Kullanıcıyı tamamen devre dışı bırakmak değil, kontrollü bir müdahale alanı tanımak benimsemeyi artırır.</p>
<p>Açıklanabilirlik (Modül 1) burada pratik bir araçtır. "Bu SKU için önerilen sipariş 1.200 koli" yerine "Önerilen sipariş 1.200 koli; geçen yılın aynı dönemine göre %15 fazla, çünkü 3. haftada kampanya var ve son 4 haftada talep eğilimi yukarı" demek, planlamacının öneriyi kendi bilgisiyle karşılaştırmasını sağlar. Tam bir teknik açıklama değil, kararın ana sürücülerini gösteren kısa bir gerekçe yeterlidir.</p>
<h3>"İnsan modelden iyi" itirazı</h3>
<p>Bu itiraz bazen doğrudur, bazen değildir; doğru yanıt tartışmak değil, ölçmektir. Michael Gilliland'ın yaygınlaştırdığı <strong>tahmine katkı değeri (Forecast Value Added, FVA)</strong> yaklaşımı, tahmin sürecindeki her adımın (istatistiksel model, planlamacı düzeltmesi, satış ekibi girdisi, yönetici onayı) hatayı azaltıp azaltmadığını ölçer. Her adımın çıktısı ayrı kaydedilir ve gerçekleşmeyle karşılaştırılır. Tahmin literatüründeki saha çalışmaları da benzer bir örüntüye işaret eder: Küçük ve sık yapılan düzeltmeler genellikle değer katmaz, belirli bir bilgiye (kampanya, müşteri kaybı, tedarik kısıtı) dayanan büyük düzeltmeler ise sıklıkla katar.</p>
<div class="tbl-wrap"><table>
  <thead><tr><th>Süreç adımı</th><th>MAPE</th><th>Bir önceki adıma göre FVA</th><th>Yorum</th></tr></thead>
  <tbody>
    <tr><th>Naif tahmin (geçen yılın aynı dönemi)</th><td>%34</td><td>—</td><td>Karşılaştırma tabanı</td></tr>
    <tr><th>İstatistiksel / YZ modeli</th><td>%22</td><td>+12 puan</td><td>Model değer katıyor</td></tr>
    <tr><th>Planlamacı düzeltmesi</th><td>%20</td><td>+2 puan</td><td>Bilgiye dayalı düzeltmeler değerli</td></tr>
    <tr><th>Satış ekibi revizyonu</th><td>%25</td><td>−5 puan</td><td>İyimser hedefler hatayı artırıyor</td></tr>
  </tbody>
</table></div>
<p class="muted">Temsili örnek. FVA, iyileşmeyi puan farkı olarak gösterir; negatif değer, o adımın tahmini kötüleştirdiğini anlatır.</p>
<h3>Yetki ve istisna yönetimi</h3>
<p>Modelin önerisi ile insanın kararı arasındaki ilişkiyi açıkça tanımlamak, hem güveni hem verimliliği artırır. Bunun için üç kural yazılmalıdır:</p>
<ol>
  <li><strong>Karar yetkisi matrisi:</strong> Hangi kararlarda model otomatik uygular (ör. C sınıfı, düşük değişkenlikli SKU'ların yenileme siparişi), hangilerinde öneri yapar ve insan onaylar (A sınıfı SKU'lar), hangilerinde yalnızca uyarı verir (yeni ürün, kampanya)? ABC/XYZ analizi bu ayrımı yapmak için iyi bir başlangıçtır.</li>
  <li><strong>Gerekçeli müdahale:</strong> Planlamacı öneriyi değiştirebilir, ancak sistemde bir neden kodu seçer (kampanya bilgisi, müşteri görüşmesi, tedarik kısıtı, modele güvensizlik). Bu kayıt hem FVA hesabını hem de modelin geliştirilmesini besler.</li>
  <li><strong>İstisna yönetimi:</strong> Model, kendinden emin olmadığı durumları (tahmin aralığı geniş, veri eksik, alışılmadık sipariş) işaretler; planlamacının zamanı tüm SKU'lar yerine bu istisnalara ayrılır. Hedef, planlamacıyı "her satırı kontrol eden" kişiden "istisnaları yöneten" kişiye dönüştürmektir.</li>
</ol>
<h3>Benimseme metrikleri</h3>
<div class="tbl-wrap"><table>
  <thead><tr><th>Metrik</th><th>Tanım</th><th>Nasıl okunur?</th></tr></thead>
  <tbody>
    <tr><th>Kullanım oranı</th><td>Aracı haftada en az bir kez kullanan hedef kullanıcı oranı</td><td>Düşükse sorun erişim, eğitim veya iş akışına entegrasyondadır.</td></tr>
    <tr><th>Öneri kabul oranı</th><td>Değiştirilmeden uygulanan öneri / toplam öneri</td><td>Çok düşükse güven veya kalite sorunu; %100'e yakınsa kullanıcı düşünmeden onaylıyor olabilir.</td></tr>
    <tr><th>Manuel düzeltme oranı ve büyüklüğü</th><td>Değiştirilen öneri oranı ve ortalama değişiklik yüzdesi</td><td>Neden kodlarıyla birlikte okunmalı; sistematik yönlü düzeltme model sapmasına işaret edebilir.</td></tr>
    <tr><th>Düzeltmenin katkısı (FVA)</th><td>Düzeltilen satırlarda hatanın azalıp azalmadığı</td><td>Hangi kullanıcıların ve hangi neden kodlarının değer kattığını gösterir.</td></tr>
    <tr><th>İstisna çözüm süresi</th><td>İşaretlenen istisnanın ortalama kapanma süresi</td><td>Planlamacının yeni rolüne geçip geçmediğini gösterir.</td></tr>
  </tbody>
</table></div>
<div class="callout"><h4>Sahadan örnek (temsili örnek)</h4><p>İzmir'de bir beyaz eşya yedek parça deposunda 9.000 SKU için yenileme önerisi devreye alınıyor. İlk ay öneri kabul oranı %35, planlamacılar önerilerin çoğunu %20–30 artırarak uyguluyor. Neden kodları incelendiğinde düzeltmelerin %60'ının "modele güvensizlik" olduğu, bu düzeltmelerin de stok gün sayısını artırıp dolum oranını değiştirmediği görülüyor. Ekip üç adım atıyor: Her öneriye iki satırlık gerekçe ekleniyor, C sınıfı 6.000 SKU otomatik yenilemeye alınıyor, planlamacıların hedefi "istisna çözüm süresi" ile ölçülmeye başlanıyor. Üçüncü ayın sonunda kabul oranı %72'ye çıkıyor, ortalama stok gün sayısı 64'ten 55'e iniyor, dolum oranı %96 seviyesini koruyor.</p></div>
<p>Değişim yönetiminin kurumsal boyutu, yani ADKAR gibi modeller, YZ şampiyonları ve rol değişimleri, Modül 7'de ayrıntılı ele alınıyor. Bu bölümün mesajı daha dar ve ölçülebilir: Benimsemeyi bir his olarak değil, haftalık izlenen bir metrik seti olarak yönetin.</p>
<div class="callout ok"><h4>Akılda kalacaklar</h4><ul>
  <li>Güven; yetkinlik, anlaşılabilirlik ve öngörülebilirlik üzerine kurulur. Kısa bir gerekçe, uzun bir eğitimden etkilidir.</li>
  <li>"İnsan modelden iyi" itirazına FVA ölçümüyle yanıt verin; tartışmayı veriye taşıyın.</li>
  <li>Karar yetkisi matrisi, gerekçeli müdahale ve istisna yönetimi yazılı olmalıdır.</li>
  <li>Kullanım, kabul, düzeltme ve FVA metriklerini haftalık izleyin; %100 kabul de bir uyarıdır.</li>
</ul></div>`
    },
    {
      "title": "ROI, NBD ve Dengeli Puan Kartı",
      "html": `
<p class="intro">YZ yatırımları yönetim kurulunda iki yönden haksızlığa uğrar: Ya fayda abartılır ve proje güvenini kaybeder, ya da veri altyapısı, izleme ve değişim yönetimi gibi kalemler "doğrudan gelir getirmiyor" diye kesilir. Doğru bir finansal hesap, hem şişirilmiş vaatleri hem de yanlış iptalleri önler.</p>
<h3>Maliyet kalemleri: görünen ve görünmeyen</h3>
<div class="tbl-wrap"><table>
  <thead><tr><th>Kalem</th><th>Tür</th><th>Sık unutulan nokta</th></tr></thead>
  <tbody>
    <tr><th>Yazılım lisansı veya abonelik</th><td>Yıllık</td><td>Döviz bazlıysa TL karşılığı kurla artar; kullanıcı veya SKU sayısına bağlı fiyatlama ölçeklemede maliyeti katlar.</td></tr>
    <tr><th>Bulut altyapısı ve veri depolama</th><td>Yıllık, kullanıma bağlı</td><td>Pilotta küçük görünür; tüm SKU'lar ve günlük yeniden hesaplama ile belirgin artar.</td></tr>
    <tr><th>Entegrasyon ve danışmanlık</th><td>Tek seferlik</td><td>ERP, WMS ve APS bağlantıları çoğu zaman modelin kendisinden pahalıdır.</td></tr>
    <tr><th>İç ekip zamanı</th><td>Tek seferlik ve süregelen</td><td>Ürün sahibi, veri sorumluları ve kullanıcıların proje için ayırdığı zaman.</td></tr>
    <tr><th>Değişim yönetimi ve eğitim</th><td>Tek seferlik</td><td>Süreç tasarımı, eğitim, YZ şampiyonu ağı; en sık kesilen ve en pahalıya patlayan kalem.</td></tr>
    <tr><th>Bakım: izleme ve yeniden eğitim</th><td>Yıllık</td><td>Canlıdaki modelin MLOps maliyeti; modelin ömrü boyunca sürer.</td></tr>
  </tbody>
</table></div>
<h3>Fayda türleri</h3>
<div class="cards-3">
  <div><b>Maliyet ve kârlılık</b>Acil navlun, fire ve eskime, depolama, fazla mesai, kayıp satışın brüt kârı. Yıllık tekrar eden faydalardır.</div>
  <div><b>Nakit ve işletme sermayesi</b>Stok azalması bir kerelik nakit serbest bırakır. Yıllık "kâr" değildir; ama yüksek finansman maliyetli ortamda en değerli fayda olabilir.</div>
  <div><b>Gelir ve risk</b>Daha yüksek dolum oranıyla ek satış, yeni müşteri kazanımı; tedarik kesintisi, ceza ve itibar riskinin azalması. Ölçmesi zordur, olasılık ve senaryoyla tahmin edilir.</div>
</div>
<h3>Net bugünkü değer ve geri ödeme süresi</h3>
<p>Basit ROI oranı (fayda eksi maliyet, bölü maliyet) zamanlamayı görmez. Bugün harcanan 1 TL ile üç yıl sonra kazanılan 1 TL aynı değildir; özellikle finansman maliyetinin yüksek olduğu Türkiye'de bu fark büyüktür. <strong>Net bugünkü değer (NBD; Net Present Value, NPV)</strong>, gelecekteki nakit akışlarını bir iskonto oranıyla bugüne indirger ve ilk yatırımı düşer. NBD sıfırdan büyükse proje, sermayenin beklenen getirisinden fazlasını üretiyor demektir. <strong>Geri ödeme süresi (payback period)</strong> ise kümülatif nakit akışının artıya geçtiği süredir; risk ve likidite için kullanışlı ama tek başına yetersiz bir göstergedir.</p>
<p>İki teknik incelik vardır. Birincisi, tutarlılık: Nakit akışları sabit fiyatlarla (reel) yazılıyorsa reel iskonto oranı, enflasyonu içeren cari fiyatlarla (nominal) yazılıyorsa nominal oran kullanılır. İkisini karıştırmak, yüksek enflasyonda sonucu tamamen değiştirir. İkincisi, çift sayım: Stok taşıma maliyeti oranı genellikle sermaye maliyetini de içerir. NBD hesabında serbest kalan nakdi ayrıca nakit akışı olarak yazıyorsanız, taşıma maliyeti tasarrufuna yalnızca cepten çıkan kısmı (depolama, sigorta, fire ve eskime) koymalısınız; sermayenin zaman değeri zaten iskontoyla yakalanır.</p>
<h3>Çözümlü örnek (temsili rakamlar, sabit fiyatlarla TL)</h3>
<p>Bir dayanıklı tüketim üreticisi, bir ürün ailesinde YZ destekli talep ve stok planlamayı devreye alıyor. Varsayımlar: Ortalama stok 40 milyon TL'den %10 azalarak 36 milyon TL'ye iniyor; azalmanın yarısı birinci, yarısı ikinci yılda gerçekleşiyor. Taşıma maliyetinin cepten çıkan kısmı yıllık %12. Stoksuzluk kaynaklı 3 milyon TL'lik kayıp brüt kâr %30 azalıyor. Yıllık 800.000 TL'lik acil navlun %40 azalıyor. Birinci yıl operasyonel faydaların yarısı alınıyor. Reel iskonto oranı %12 (Finans ile belirlenmelidir).</p>
<ul>
  <li><strong>Tek seferlik yatırım (0. yıl):</strong> Entegrasyon ve danışmanlık 600.000 + iç ekip 300.000 + değişim yönetimi ve eğitim 250.000 = <strong>1.150.000 TL</strong>.</li>
  <li><strong>Yıllık tekrar eden maliyet:</strong> Lisans 600.000 + bulut 150.000 + izleme ve yeniden eğitim 250.000 = <strong>1.000.000 TL</strong>.</li>
  <li><strong>Tam yıllık operasyonel fayda:</strong> Taşıma maliyeti 4 M × %12 = 480.000 + kayıp satış 3 M × %30 = 900.000 + acil navlun 800.000 × %40 = 320.000 → <strong>1.700.000 TL</strong>.</li>
</ul>
<div class="tbl-wrap"><table>
  <thead><tr><th>Kalem (TL)</th><th>0. yıl</th><th>1. yıl</th><th>2. yıl</th><th>3. yıl</th></tr></thead>
  <tbody>
    <tr><th>Tek seferlik yatırım</th><td>−1.150.000</td><td>—</td><td>—</td><td>—</td></tr>
    <tr><th>Operasyonel fayda</th><td>—</td><td>850.000</td><td>1.700.000</td><td>1.700.000</td></tr>
    <tr><th>Tekrar eden maliyet</th><td>—</td><td>−1.000.000</td><td>−1.000.000</td><td>−1.000.000</td></tr>
    <tr><th>Serbest kalan işletme sermayesi</th><td>—</td><td>2.000.000</td><td>2.000.000</td><td>—</td></tr>
    <tr><th>Net nakit akışı</th><td><strong>−1.150.000</strong></td><td><strong>1.850.000</strong></td><td><strong>2.700.000</strong></td><td><strong>700.000</strong></td></tr>
    <tr><th>İskonto çarpanı (%12)</th><td>1,000</td><td>0,893</td><td>0,797</td><td>0,712</td></tr>
    <tr><th>Bugünkü değer</th><td>−1.150.000</td><td>≈ 1.652.000</td><td>≈ 2.152.000</td><td>≈ 498.000</td></tr>
  </tbody>
</table></div>
<ul>
  <li><strong>NBD:</strong> 1.652.000 + 2.152.000 + 498.000 − 1.150.000 ≈ <strong>3,15 milyon TL</strong>.</li>
  <li><strong>Geri ödeme süresi:</strong> Birinci yılın net akışı (1,85 M) ilk yatırımı (1,15 M) karşıladığı için, akışın yıl içinde düzgün dağıldığı varsayımıyla yaklaşık 1,15 / 1,85 × 12 ≈ <strong>7,5 ay</strong>.</li>
  <li><strong>Kritik okuma:</strong> İşletme sermayesi etkisini çıkarırsanız net akışlar −150.000, 700.000 ve 700.000 TL olur; NBD ≈ <strong>−0,23 milyon TL</strong> ve geri ödeme yaklaşık 34 ay. Yani bu projenin değeri büyük ölçüde stok azalmasının gerçekten gerçekleşmesine bağlıdır. Yönetim kurulu bunu bilmeli ve stok hedefini izlemelidir.</li>
  <li><strong>Duyarlılık:</strong> Stok azalması %10 yerine %5'te kalırsa (serbest kalan nakit 1 M + 1 M, taşıma tasarrufu 240.000 TL) NBD ≈ 0,99 milyon TL'ye düşer ama pozitif kalır.</li>
</ul>
<p class="muted">Türkiye notu: Lisans döviz bazlıysa ve nakit akışlarını nominal TL ile yazıyorsanız, lisans maliyetini beklenen kurla artırın ve nominal iskonto oranı kullanın. Planlamacı zamanının serbest kalması gibi "yumuşak" faydaları, gerçekten başka işe kaydırılmadıkça nakit akışına yazmayın.</p>
<h3>Dengeli puan kartı: dört perspektif</h3>
<p>Finansal hesap gereklidir ama yeterli değildir. Kaplan ve Norton'un 1990'ların başında geliştirdiği <strong>dengeli puan kartı (Balanced Scorecard)</strong>, başarıyı dört perspektifte birlikte ölçer: finansal, müşteri, iç süreçler, öğrenme ve gelişme. Bir YZ programı için örnek metrik seti:</p>
<div class="tbl-wrap"><table>
  <thead><tr><th>Perspektif</th><th>Örnek metrikler</th><th>Neden önemli?</th></tr></thead>
  <tbody>
    <tr><th>Finansal</th><td>NBD ve gerçekleşen tasarruf, serbest kalan işletme sermayesi, acil navlun tutarı, stok taşıma maliyeti</td><td>Yatırım kararının hesap verebilirliği</td></tr>
    <tr><th>Müşteri</th><td>OTIF, dolum oranı, sipariş teslim süresi, müşteri şikâyeti sayısı</td><td>Stok düşerken hizmetin bozulmadığını kanıtlar</td></tr>
    <tr><th>İç süreçler</th><td>Tahmin doğruluğu (MAPE) ve sapma, FVA, envanter devir hızı, plan değişikliği sayısı, öneri kabul oranı</td><td>Faydanın hangi süreç iyileşmesinden geldiğini gösterir</td></tr>
    <tr><th>Öğrenme ve gelişme</th><td>Veri karnesi puanı, eğitimli kullanıcı oranı, canlıdaki model sayısı ve izleme kapsamı, YZ şampiyonu sayısı</td><td>Bir sonraki projenin daha hızlı ve ucuz olmasını sağlayan kapasite</td></tr>
  </tbody>
</table></div>
<div class="callout"><h4>Sık yapılan hatalar</h4><ul>
  <li>Bir kerelik stok azalmasını her yıl tekrar eden kâr gibi göstermek.</li>
  <li>Serbest kalan nakdi ve taşıma maliyetinin sermaye bileşenini birlikte saymak (çift sayım).</li>
  <li>Değişim yönetimi ve bakım maliyetlerini iş planından çıkarmak.</li>
  <li>Yalnızca finansal metrik izlemek; stok düşerken OTIF'in bozulduğunu geç fark etmek.</li>
</ul></div>
<div class="callout ok"><h4>Akılda kalacaklar</h4><ul>
  <li>Maliyeti altı kalemde düşünün; değişim yönetimi ve bakım asla sıfır değildir.</li>
  <li>Faydayı türüne ayırın: tekrar eden maliyet tasarrufu, bir kerelik nakit, gelir ve risk.</li>
  <li>NBD'de reel-nominal tutarlılığına ve çift sayıma dikkat edin; geri ödemeyi tamamlayıcı olarak kullanın.</li>
  <li>Dört perspektifli puan kartı, finansal başarının hizmet ve kapasite pahasına gelmediğini gösterir.</li>
</ul></div>`
    },
    {
      "title": "90 Günlük Pilot Planı ve Yönetişim",
      "html": `
<p class="intro">İyi bir pilot "bakalım ne olacak" değil, başlamadan önce başarı ve durdurma ölçütleri yazılmış, sahibi ve karar takvimi belli bir deneydir. Bu bölüm, önceki bölümlerdeki tüm araçları tek bir uygulanabilir şablonda birleştirir.</p>
<h3>Tek sayfalık pilot tanımı</h3>
<p>Pilot başlamadan yönlendirme komitesinin imzalayacağı tek sayfa şunları içermelidir: çözülecek iş problemi ve etkilenen karar; kapsam (kategori, depo, SKU sayısı) ve kapsam dışı; başlangıç ölçümü (mevcut MAPE, OTIF, stok gün sayısı, acil navlun); başarı ölçütü ve durdurma ölçütü; ekip ve roller; bütçe ve bir sonraki kapının tarihi; ölçeklenirse sahibi ve tahmini bütçesi.</p>
<h3>90 günlük şablon</h3>
<div class="tbl-wrap"><table>
  <thead><tr><th>Dönem</th><th>Odak</th><th>Somut çıktılar</th><th>Kontrol noktası</th></tr></thead>
  <tbody>
    <tr><th>Gün 1–15: Hazırlık</th><td>Problem, kapsam, ölçütler, ekip</td><td>Tek sayfalık pilot tanımı; başlangıç ölçümü; veri erişim onayı; veri karnesinin ilk ölçümü; ürün sahibi, veri sorumluları ve son kullanıcılardan oluşan ekip; sprint takvimi.</td><td>Komite pilot tanımını imzalar.</td></tr>
    <tr><th>Gün 16–45: Geliştirme (sprint 1–2)</th><td>Asgari uygulanabilir model</td><td>Veri hazırlığı ve kritik veri düzeltmeleri; ilk model; geçmiş dönem testinde mevcut yöntemle karşılaştırma; segment bazında hata ve önyargı kontrolü; kullanıcı ekranı taslağı.</td><td>Sprint gözden geçirmelerinde çalışan çıktı; 45. gün ara rapor.</td></tr>
    <tr><th>Gün 46–75: Gölge çalıştırma (sprint 3–4)</th><td>Gerçek veriyle, kararları değiştirmeden paralel çalışma</td><td>Model önerisi ile planlamacı kararının haftalık karşılaştırması; gerekçe metinleri; neden kodlu müdahale kaydı; otomatik veri hattının kurulması; izleme panosunun ilk sürümü.</td><td>60. gün: Kriterlerden belirgin uzaklaşma varsa erken durdurma veya kapsam daraltma.</td></tr>
    <tr><th>Gün 76–90: Karar</th><td>Ölçekle / iyileştir / durdur</td><td>Başarı ölçütlerine karşı sonuç; benimseme metrikleri; güncellenmiş NBD; ölçeklenecekse yaygınlaştırma planı, izleme sorumluları, yeniden eğitim kuralı ve bütçe.</td><td>Komite kapı kararı.</td></tr>
  </tbody>
</table></div>
<div class="callout info"><h4>Başarı ve durdurma ölçütü örneği</h4><p>"Pilot kategoride 6 haftalık gölge çalıştırmada model, planlamacı tahminine göre MAPE'de en az 5 puan iyileşme sağlar, sapma ±%5 aralığında kalır ve hiçbir müşteri segmentinde hata ortalamanın 1,5 katını aşmazsa ölçeklendirilir. 60. günde iyileşme 2 puanın altındaysa kapsam gözden geçirilir; 90. günde kriterler karşılanmazsa pilot durdurulur." (Rakamlar örnektir.)</p></div>
<h3>Yönetişim yapısı</h3>
<p>Pilotun başarısı büyük ölçüde kararların zamanında ve doğru kişilerce verilmesine bağlıdır. Üç katmanlı bir yapı çoğu şirket için yeterlidir:</p>
<div class="cards-3">
  <div><b>Yönlendirme komitesi</b>Tedarik zinciri direktörü (başkan), Finans, BT, ilgili iş birimi yöneticisi. Ayda bir ve her aşama kapısında toplanır; bütçe, kapsam ve kapı kararlarını verir, engelleri kaldırır.</div>
  <div><b>Ürün ekibi</b>Ürün sahibi, veri bilimci, veri mühendisi, süreç analisti, YZ şampiyonu. İki haftalık sprintlerle çalışır; teknik ve süreç kararlarını verir.</div>
  <div><b>Kullanıcı ve veri ağı</b>Planlamacılar, depo şefleri, satın almacılar ve veri sorumluları. Sprint gözden geçirmelerine katılır, geri bildirim verir, veri karnesindeki hedeflerden sorumludur.</div>
</div>
<h3>RACI matrisi</h3>
<p><strong>RACI</strong>, her iş için kimin yaptığını (Responsible), kimin nihai hesap verdiğini (Accountable; her satırda tek kişi), kime danışıldığını (Consulted) ve kimin bilgilendirildiğini (Informed) gösterir. Aşağıdaki matris bir talep planlama pilotu için örnektir.</p>
<div class="tbl-wrap"><table>
  <thead><tr><th>İş</th><th>Yönlendirme komitesi</th><th>Ürün sahibi</th><th>Veri ekibi</th><th>Veri sorumluları</th><th>Planlamacılar</th><th>BT</th></tr></thead>
  <tbody>
    <tr><th>Pilot tanımı ve ölçütler</th><td>A</td><td>R</td><td>C</td><td>C</td><td>C</td><td>I</td></tr>
    <tr><th>Veri erişimi ve güvenliği</th><td>I</td><td>C</td><td>C</td><td>C</td><td>I</td><td>A/R</td></tr>
    <tr><th>Veri kalitesi düzeltmeleri</th><td>I</td><td>A</td><td>C</td><td>R</td><td>C</td><td>C</td></tr>
    <tr><th>Model geliştirme ve test</th><td>I</td><td>A</td><td>R</td><td>C</td><td>C</td><td>C</td></tr>
    <tr><th>Gölge çalıştırma ve geri bildirim</th><td>I</td><td>A</td><td>R</td><td>I</td><td>R</td><td>I</td></tr>
    <tr><th>Kapı kararı (ölçekle / durdur)</th><td>A/R</td><td>R</td><td>C</td><td>I</td><td>C</td><td>C</td></tr>
    <tr><th>Canlıda izleme ve yeniden eğitim</th><td>I</td><td>A</td><td>R</td><td>C</td><td>I</td><td>C</td></tr>
  </tbody>
</table></div>
<div class="callout"><h4>Sahadan örnek (temsili örnek)</h4><p>İzmir'de AB perakendecilerine kuru meyve ihraç eden bir şirket, 180 ihracat SKU'su için talep tahmini pilotu başlatıyor. Başlangıç ölçümü: ürün ailesi bazında MAPE %29, AB müşterilerine OTIF %88, yılda yaklaşık 1,4 milyon TL acil hava kargo. Başarı ölçütü: MAPE'de 6 puan iyileşme ve OTIF'te en az 3 puan artış. 45. gündeki ara raporda model, geçmiş dönem testinde MAPE'yi %22'ye indiriyor; ancak segment analizi, özel etiketli (private label) ürünlerde modelin hâlâ %38 hata yaptığını gösteriyor. Komite bu SKU'ları kapsam dışına alıp müşteri sipariş takvimine dayalı ayrı bir yöntemle yönetmeye karar veriyor. Gölge çalıştırmada kalan 140 SKU'da MAPE %21 oluyor; öneri kabul oranı %68. 90. günde kapı kararı: Ölçekle, ancak özel etiket ürünler için ayrı bir PoC aç. Ölçekleme sahibi olarak ihracat planlama müdürü atanıyor, izleme panosu S&amp;OP gündemine ekleniyor.</p></div>
<div class="callout"><h4>Sık yapılan hatalar</h4><ul>
  <li>Başarı ölçütünü pilot bittikten sonra belirlemek; bu durumda her sonuç "başarı" ilan edilebilir.</li>
  <li>Batık maliyet etkisiyle (sunk cost) ölçütleri karşılamayan bir pilotu yine de ölçeklemek.</li>
  <li>RACI'de bir satıra birden fazla "A" yazmak; hesap veren herkes olunca kimse hesap vermez.</li>
  <li>Canlıya alıp izleme sorumlusu atamamak; model sessizce kötüleşir ve güven kaybolur.</li>
</ul></div>
<div class="callout ok"><h4>Akılda kalacaklar</h4><ul>
  <li>Pilotu tek sayfalık, imzalı bir tanımla başlatın: problem, kapsam, başlangıç ölçümü, başarı ve durdurma ölçütü.</li>
  <li>90 gün dört döneme ayrılır: hazırlık, geliştirme, gölge çalıştırma, karar; 45. ve 60. günde ara kontrol yapın.</li>
  <li>Yönlendirme komitesi kapı kararlarını, ürün ekibi sprint kararlarını, veri sorumluları veri kalitesini sahiplenir.</li>
  <li>RACI'de her işin tek bir hesap vereni olmalıdır; ölçeklemenin sahibi pilot bitmeden atanmalıdır.</li>
</ul></div>`
    }
  ],
  "quiz": [
    {
      "s": 1,
      "q": "Bir perakende şirketinin yönetim kurulu, talep tahmini YZ projesi için 18 aylık plan ve tüm bütçenin tek seferde onaylanmasını istiyor. Tedarik zinciri direktörü olarak en doğru öneriniz hangisidir?",
      "options": [
        "Tüm bütçeyi onaylatıp kapsamı baştan sabitlemek; belirsizliği azaltmanın yolu ayrıntılı plandır.",
        "Programı keşif, PoC, pilot ve ölçekleme kapılarına bölmek; her kapıda önceden yazılmış ölçütlere göre bir sonraki bütçe dilimini açmak.",
        "Önce iki yıl boyunca tüm şirket verisini temizlemek, sonra projeye başlamak.",
        "Bütçe onayı beklemeden veri ekibinin kendi başına bir model geliştirmesine izin vermek."
      ],
      "answer": 1,
      "explain": "YZ projesi deneyseldir; uygulanabilirlik ve fayda ancak denenerek öğrenilir. Aşama kapıları bütçeyi koşullu açar ve erken öğrenmeyi ucuzlatır. Tek seferlik onay belirsizliği gizler; yıllarca veri temizliği değeri geciktirir; onaysız geliştirme ise iş sahipliğini ve ölçekleme şansını yok eder."
    },
    {
      "s": 2,
      "q": "Bir şirkette son iki yılda dokuz YZ pilotu 'başarılı' sonuçlarla tamamlandı, ancak hiçbiri ölçeklenmedi. Pilotları inovasyon ekibi yürüttü, öneriler ayrı bir panoda gösterildi ve veriler Excel ile elle beslendi. Bu tabloyu en iyi açıklayan ve çözen yaklaşım hangisidir?",
      "options": [
        "Daha gelişmiş algoritmalar seçmek; sorun modellerin doğruluğundadır.",
        "Pilot sayısını artırmak; daha fazla deneme, ölçeklenecek birini bulma şansını artırır.",
        "Pilotları BT departmanına devretmek ve iş birimlerini süreçten çıkarmak.",
        "Bu bir pilot cehennemidir; ölçeklemenin sahibini ve bütçesini pilot öncesinde iş biriminde belirlemek, öneriyi mevcut iş akışına entegre etmek, otomatik veri hattı kurmak ve portföyü 2–3 öncelikli pilota daraltmak gerekir."
      ],
      "answer": 3,
      "explain": "Belirtiler (sahipsiz ölçekleme, iş akışından kopuk pano, elle beslenen veri, çok sayıda eşzamanlı pilot) pilot cehenneminin tipik nedenleridir ve yönetimseldir. Daha iyi algoritma veya daha çok pilot sorunu derinleştirir; iş birimini süreçten çıkarmak ise benimsemeyi imkânsızlaştırır."
    },
    {
      "s": 3,
      "q": "Veri karnesine göre malzeme ana verisindeki lead time alanı SKU'ların %97'sinde dolu, ancak yalnızca %55'i son 12 ayın gerçekleşen değerine ±%20 yakın. Güvenlik stoğu modeli için bu bulgunun doğru yorumu hangisidir?",
      "options": [
        "Eksiksizlik yüksek ama doğruluk düşük; model yanlış lead time ile yanlış güvenlik stoğu hesaplayacağından, önce kritik SKU'larda değerler gerçekleşen veriyle güncellenmeli ve satın alma bu alanın veri sorumlusu olmalıdır.",
        "Alan %97 dolu olduğu için veri modele hazırdır.",
        "Sorun BT'nindir; ERP'de alan zorunlu yapılarak çözülür.",
        "Lead time güvenlik stoğunu etkilemediği için bulgu önemsizdir."
      ],
      "answer": 0,
      "explain": "Kalite boyutları birbirinin yerine geçmez: Dolu alan doğru alan değildir. Lead time doğrudan güvenlik stoğu ve sipariş zamanlamasını belirler. Alanı zorunlu yapmak eksiksizliği artırır ama doğruluğu artırmaz; sorumluluk ise verinin iş sahibi olan satın almadadır."
    },
    {
      "s": 4,
      "q": "Bir dağıtım şirketinin teslimat sıklığı modeli, kırsal bölgelerdeki müşterileri sürekli 'düşük öncelik' olarak sınıflandırıyor. Geçmişte bu bölgelere tek araç ayrıldığı ve stoksuzluk nedeniyle kaybedilen siparişlerin hiç kaydedilmediği biliniyor. En doğru yaklaşım hangisidir?",
      "options": [
        "Model veriye dayandığı için objektiftir; öneriyi uygulamak gerekir.",
        "Bölge değişkenini modelden çıkarmak yeterlidir.",
        "Tarihsel karar önyargısı ve sansürlenmiş talep olasılığı yüksektir; performansı segmentlere ayırıp kayıp talebi tahminle düzeltmek, vekil değişkenleri incelemek ve kapsamdan çıkarma kararlarını insan onayına bağlamak gerekir.",
        "Kırsal bölgeleri veri setinden tamamen çıkarıp modeli yeniden eğitmek gerekir."
      ],
      "answer": 2,
      "explain": "Düşük performans şirketin kendi geçmiş kaynak kararından ve görünmeyen talepten kaynaklanıyor olabilir. Hassas değişkeni çıkarmak yetmez, çünkü posta kodu veya rota mesafesi gibi vekiller aynı bilgiyi taşır. Bölgeleri veriden çıkarmak ise temsil önyargısını büyütür."
    },
    {
      "s": 5,
      "q": "Talep tahmin modeli canlıya alındıktan 8 ay sonra MAPE %14'ten %23'e çıktı. Bu dönemde büyük bir müşteri toptan kanaldan e-ticarete geçti ve sipariş büyüklükleri küçüldü. Doğru teşhis ve aksiyon hangisidir?",
      "options": [
        "Yazılım hatasıdır; model kalıcı olarak kapatılmalıdır.",
        "Model kaymasıdır (bu örnekte öncelikle veri kayması); önce veri hattını kontrol edip kök nedeni doğrulamak, değişikliği yansıtan güncel veriyle yeniden eğitmek ve yeni sürümü şampiyon-meydan okuyan testiyle devreye almak gerekir.",
        "Halüsinasyondur; modele RAG eklenmelidir.",
        "Planlamacılar modeli yanlış kullanıyordur; yalnızca eğitim verilmelidir."
      ],
      "answer": 1,
      "explain": "Girdi verisinin dağılımı (sipariş büyüklüğü, kanal karması) değiştiği için model daha önce görmediği koşullarda çalışıyor; bu model kaymasıdır. Çözüm modeli atmak değil, izleme, kök neden analizi ve kontrollü yeniden eğitimdir. Halüsinasyon üretken modellere özgü bir kavramdır; eğitim ise performans düşüşünü açıklamaz."
    },
    {
      "s": 6,
      "q": "Yenileme önerisi aracında planlamacılar önerilerin %65'ini değiştiriyor; neden kodlarının çoğu 'modele güvensizlik'. FVA analizi bu düzeltmelerin hatayı azaltmadığını gösteriyor. En etkili yönetim kararı hangisidir?",
      "options": [
        "Önerilere kısa gerekçe eklemek, düşük riskli SKU'ları otomatik yenilemeye almak, planlamacıları istisna yönetimine yönlendirmek ve düzeltmeleri neden kodu ve FVA ile izlemeye devam etmek.",
        "Planlamacıların öneriyi değiştirmesini tamamen yasaklamak.",
        "Modeli kapatıp eski yönteme dönmek; kullanıcılar istemiyorsa değer üretmez.",
        "Hiçbir şey yapmamak; güven zamanla kendiliğinden oluşur."
      ],
      "answer": 0,
      "explain": "Güven; anlaşılabilirlik ve kontrollü müdahale alanıyla artar. Karar yetkisi matrisi, planlamacının zamanını değer kattığı istisnalara yönlendirir. Yasak algoritma kaçınmasını derinleştirir ve değerli bilgiye dayalı düzeltmeleri de yok eder; modeli kapatmak FVA'nın gösterdiği model katkısını kaybettirir; beklemek ise sorunu kalıcılaştırır."
    },
    {
      "s": 7,
      "q": "Bir YZ projesinin iş planında ortalama stok 40 milyon TL'den 36 milyon TL'ye düşüyor. Plan hem 4 milyon TL'yi nakit akışına yazıyor hem de her yıl 4 M × %30 taşıma maliyeti oranı (sermaye maliyeti dâhil) kadar tasarruf gösteriyor. NBD hesabı için doğru düzeltme hangisidir?",
      "options": [
        "Düzeltme gerekmez; ikisi farklı faydalardır.",
        "4 milyon TL'yi her yıl tekrar eden kâr olarak yazmak gerekir.",
        "Serbest kalan nakit bir kerelik akış olarak kalmalı, yıllık tasarrufa ise taşıma maliyetinin yalnızca cepten çıkan kısmı (depolama, sigorta, fire ve eskime) yazılmalıdır; sermayenin zaman değeri iskontoyla zaten yakalanır.",
        "Stok azalmasını tamamen hesap dışı bırakmak gerekir, çünkü muhasebede gelir değildir."
      ],
      "answer": 2,
      "explain": "Serbest kalan nakdi nakit akışına yazıp aynı zamanda sermaye maliyetini de yıllık tasarruf saymak çift sayımdır ve NBD'yi şişirir. Stok azalması her yıl tekrar eden kâr değildir; ancak gerçek bir nakit etkisidir ve hesap dışı bırakılması da projeyi haksız yere zayıf gösterir."
    },
    {
      "s": 7,
      "type": "open",
      "q": "Kendi şirketinizde (veya bir vakada) düşündüğünüz bir YZ projesi için üç yıllık basit bir iş planı taslağı yazın: tek seferlik ve tekrar eden maliyet kalemlerini, fayda türlerini (tekrar eden tasarruf, bir kerelik nakit, gelir veya risk), kullanacağınız iskonto oranının türünü ve en kritik duyarlılık varsayımını belirtin.",
      "hint": "Altı maliyet kalemini (lisans, bulut, entegrasyon, iç ekip, değişim yönetimi, bakım) tek tek düşünün. Faydaları türlerine ayırın, birinci yıl için devreye alma rampası varsayın ve çift sayımdan kaçının. Projenin değerini en çok hangi varsayım belirliyor? Onu iki farklı değerle hesaplayın.",
      "model": "<p><strong>Örnek: Yedek parça deposunda yenileme önerisi (temsili).</strong></p><ul><li><strong>Tek seferlik (0. yıl):</strong> ERP ve WMS entegrasyonu 500.000 TL, iç ekip zamanı 250.000 TL, değişim yönetimi ve eğitim 200.000 TL; toplam 950.000 TL.</li><li><strong>Tekrar eden (yıllık):</strong> Lisans 450.000 TL (döviz bazlı, kur riski var), bulut 100.000 TL, izleme ve yeniden eğitim 200.000 TL; toplam 750.000 TL.</li><li><strong>Tekrar eden tasarruf:</strong> Acil navlunda 300.000 TL, fire ve eskimede 250.000 TL, kayıp satış brüt kârında 600.000 TL; tam yılda 1,15 M TL, birinci yıl %50.</li><li><strong>Bir kerelik nakit:</strong> Stokta 3 M TL azalma; 1,5 M TL birinci, 1,5 M TL ikinci yıl. Taşıma tasarrufuna yalnızca cepten çıkan kısmı yazıyorum (çift sayım yok).</li><li><strong>İskonto:</strong> Akışlar sabit fiyatla yazıldığı için reel oran; değeri Finans belirleyecek.</li><li><strong>Kritik varsayım:</strong> Stok azalmasının gerçekleşmesi. Projeyi stok azalması %100 ve %50 gerçekleşme ile iki kez hesaplarım; ayrıca nakit etkisi olmadan operasyonel faydaların tekrar eden maliyeti karşılayıp karşılamadığına bakarım.</li><li><strong>İzleme:</strong> Dengeli puan kartında OTIF ve dolum oranını da takip ederim; stok düşerken hizmet bozulmamalı.</li></ul>"
    },
    {
      "s": 8,
      "q": "90 günlük bir talep tahmini pilotunun 60. gününde gölge çalıştırma sonuçları, başarı ölçütü olan '5 puan MAPE iyileşmesi' yerine yalnızca 1 puan iyileşme gösteriyor; planlamacılar önerilerin %70'ini değiştiriyor. Önceden yazılmış kural, '60. günde iyileşme 2 puanın altındaysa kapsam gözden geçirilir' diyor. Yönlendirme komitesi ne yapmalıdır?",
      "options": [
        "Bu kadar emek harcandığı için pilotu tüm kategorilere yaymak.",
        "Başarı ölçütünü 1 puana düşürüp pilotu başarılı ilan etmek.",
        "Planlamacıların önerileri değiştirmesini yasaklayıp sonuçları yeniden ölçmek.",
        "Önceden yazılmış kurala uyarak kapsamı gözden geçirmek: kök nedeni (veri, model, güven) segment bazında incelemek, gerekirse kapsamı modelin iyi çalıştığı ürünlere daraltmak; 90. günde ölçüt karşılanmazsa durdurmak."
      ],
      "answer": 3,
      "explain": "Önceden yazılmış ölçüt ve ara kontrol noktası, batık maliyet etkisine karşı en iyi korumadır. Ölçütü sonradan değiştirmek her sonucu 'başarı' yapar; yasak koymak yüksek müdahale oranının nedenini (güven veya kalite) gizler; kanıtlanmamış bir modeli ölçeklemek ise kaybı büyütür."
    },
    {
      "s": 8,
      "type": "open",
      "q": "Kendi şirketiniz için bir YZ pilotunun tek sayfalık tanımını yazın: iş problemi ve etkilenen karar, kapsam, başlangıç ölçümü, başarı ve durdurma ölçütü, yönlendirme komitesi üyeleri ve en kritik üç iş için RACI'de 'A' (hesap veren) olacak kişiler.",
      "hint": "Kapsamı tek kategori, depo veya bölgeyle sınırlayın. Başarı ölçütünü hem model metriği (ör. MAPE) hem iş metriği (ör. OTIF, stok gün sayısı) hem de benimseme metriği (öneri kabul oranı) ile tanımlayın. Durdurma ölçütünü ve 45. veya 60. gün ara kontrolünü unutmayın. Her satırda tek bir 'A' olmalı.",
      "model": "<p><strong>Örnek: Gebze'deki bölge deposunda kişisel bakım kategorisi için haftalık sipariş önerisi (temsili).</strong></p><ul><li><strong>Problem ve karar:</strong> 650 SKU'da haftalık yenileme sipariş miktarı; mevcut durumda stoksuzluk ve fazla stok aynı anda yaşanıyor.</li><li><strong>Kapsam:</strong> Tek depo, tek kategori; yeni ürünler ve kampanyalı haftalar ilk 90 günde kapsam dışı.</li><li><strong>Başlangıç ölçümü:</strong> MAPE %31, dolum oranı %91, stok gün sayısı 48, aylık acil sevkiyat 180.000 TL.</li><li><strong>Başarı ölçütü:</strong> 6 haftalık gölge çalıştırmada MAPE'de en az 6 puan iyileşme; simülasyonda dolum oranı korunurken stok gün sayısında en az 5 gün azalma; öneri kabul oranı %60'ın üstünde.</li><li><strong>Durdurma ölçütü:</strong> 60. günde MAPE iyileşmesi 2 puanın altındaysa kapsam daraltılır; 90. günde ölçütler karşılanmazsa pilot durdurulur.</li><li><strong>Yönlendirme komitesi:</strong> Tedarik zinciri direktörü (başkan), finans kontrolörü, BT uygulama müdürü, kategori satış müdürü.</li><li><strong>RACI'de A:</strong> Pilot tanımı ve kapı kararı için tedarik zinciri direktörü; veri kalitesi düzeltmeleri için talep planlama müdürü (ürün sahibi); veri erişimi ve güvenliği için BT uygulama müdürü.</li><li><strong>Ölçekleme sahibi:</strong> Talep planlama müdürü; ölçekleme bütçesi pilot öncesinde ön onaylı.</li></ul>"
    }
  ],
  "terms": [
    {
      "term": "Ana Veri Yönetimi",
      "en": "Master Data Management",
      "def": "Malzeme, tedarikçi, müşteri ve lokasyon gibi temel verilerin tüm sistemlerde tek ve tutarlı tanımla tutulmasını sağlayan disiplin (örneğin Koli / Paket / Adet birimlerinin ve dönüşüm katsayılarının tekilleştirilmesi)."
    },
    {
      "term": "Aşama Kapısı",
      "en": "Stage-Gate",
      "def": "Projeyi aşamalara bölüp her aşamanın sonunda önceden yazılmış ölçütlere göre devam, düzeltme veya durdurma kararı veren yönetim yaklaşımı; YZ projelerinde tipik aşamalar keşif, kavram kanıtı (PoC), pilot ve ölçeklemedir."
    },
    {
      "term": "CRISP-DM",
      "en": "Cross-Industry Standard Process for Data Mining",
      "def": "Veri projeleri için altı aşamalı, döngüsel yaşam döngüsü çerçevesi: iş anlayışı, veri anlayışı, veri hazırlığı, modelleme, değerlendirme ve devreye alma."
    },
    {
      "term": "Dengeli Puan Kartı",
      "en": "Balanced Scorecard",
      "def": "Kaplan ve Norton'un geliştirdiği, başarıyı finansal, müşteri, iç süreçler ve öğrenme-gelişme olmak üzere dört perspektifte birlikte ölçen yönetim çerçevesi."
    },
    {
      "term": "Kavram Kayması",
      "en": "Concept Drift",
      "def": "Model girdileri ile sonuç arasındaki ilişkinin zamanla değişmesi (ör. yüksek enflasyonda aynı indirimin farklı talep etkisi yaratması); veri benzer görünse de modelin öğrendiği kurallar geçerliliğini yitirir."
    },
    {
      "term": "MLOps",
      "en": "Machine Learning Operations",
      "def": "Makine öğrenimi modellerinin canlıya alınması, izlenmesi, versiyonlanması, yeniden eğitilmesi ve gerektiğinde önceki sürüme dönülmesi için kullanılan süreç, araç ve sorumluluklar bütünü."
    },
    {
      "term": "Model Kayması",
      "en": "Model Drift",
      "def": "Modelin eğitildiği koşullar ile bugünkü koşullar arasındaki fark büyüdükçe canlıdaki performansın düşmesi; girdi dağılımının değişmesi (veri kayması) veya ilişkilerin değişmesi (kavram kayması) kaynaklı olabilir."
    },
    {
      "term": "MVP / MVM",
      "en": "Minimum Viable Product / Model",
      "def": "Tüm özelliklerin bitmesini beklemeden, temel iş problemini çözecek en sade haliyle sahaya sürülen ve kullanıcı geri bildirimiyle geliştirilen ilk çalışan ürün veya model."
    },
    {
      "term": "Net Bugünkü Değer (NBD)",
      "en": "Net Present Value (NPV)",
      "def": "Bir yatırımın gelecekteki nakit akışlarının bir iskonto oranıyla bugüne indirgenmiş toplamından ilk yatırımın düşülmesiyle bulunan değer; sıfırdan büyükse yatırım sermayenin beklenen getirisinden fazlasını üretir."
    },
    {
      "term": "OTIF",
      "en": "On-Time In-Full",
      "def": "Siparişlerin söz verilen tarihte (zamanında) ve talep edilen miktarda (eksiksiz) teslim edilme oranı."
    },
    {
      "term": "Pilot Cehennemi",
      "en": "Pilot Purgatory",
      "def": "Şirketin çok sayıda başarılı görünen YZ pilotu olduğu hâlde hiçbirini ölçekleyememesi durumu; genellikle sahipsiz ölçekleme, belirsiz başarı ölçütü ve iş akışından kopuk pilotlardan kaynaklanır."
    },
    {
      "term": "Veri Sorumlusu",
      "en": "Data Steward",
      "def": "Kendi iş birimindeki (ör. satın alma veya lojistik) verilerin doğruluğundan, standartlara uygunluğundan ve güncelliğinden sorumlu iş birimi uzmanı."
    }
  ]
};
