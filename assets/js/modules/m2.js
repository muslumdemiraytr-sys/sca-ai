/* Modül 2: Operasyonel Röntgen – Süreç ve Görev Madenciliği
   Şema: README "İçerik şeması" bölümüne bakın. */
window.COURSE.modules[1] = {
  id: 2,
  title: "Operasyonel Röntgen – Süreç ve Görev Madenciliği",
  short: "Süreç ve Görev Madenciliği",
  desc: "ERP, WMS ve TMS olay günlüklerinden gerçek süreç haritasını çıkarmak, sistem dışındaki manuel işleri görünür kılmak ve KVKK'ya uygun, ölçülebilir bir pilotu 8–12 haftada sonuçlandırmak.",
  sections: [
    /* ---------------------------------------------------------------- 1 */
    {
      title: "Haritadaki Süreç, Sahadaki Süreç: Süreç Madenciliğine Giriş",
      html: `
<div class="callout info"><h4>Bu modülde öğrenecekleriniz</h4><ul>
  <li>"Olması gereken" süreç haritalarının neden sistematik olarak yanılttığını ve süreç madenciliğinin bu boşluğu nasıl kapattığını açıklamak.</li>
  <li>Bir olay günlüğünün anatomisini, ERP'den veri çıkarmanın zorluklarını ve nesne merkezli süreç madenciliği yaklaşımını tanımak.</li>
  <li>Keşif, uygunluk kontrolü ve iyileştirme tekniklerini; varyant, yeniden işleme ve darboğaz analizlerini sayılarla yorumlamak.</li>
  <li>Satın almadan ödemeye (P2P), siparişten tahsilata (O2C), depo ve lojistik süreçlerindeki bulguları OTIF, nakit dönüşüm süresi ve iskonto gibi KPI'lara bağlamak.</li>
  <li>Görev madenciliği ile RPA adaylarını seçmek, KVKK ve çalışan güvenini yönetmek ve 8–12 haftalık bir pilotu planlamak.</li>
</ul></div>
<p class="intro">Yönetim kurulunda gösterilen süreç haritası ile depoda, satın alma masasında ve finans biriminde gerçekte yaşanan süreç nadiren aynıdır. Aradaki fark, kaçırılan teslim tarihleri, bağlanan işletme sermayesi ve fark edilmeyen iç kontrol açıkları olarak bilançoya yansır. Bu modül, o farkı tahminle değil veriyle görmenin yolunu anlatıyor.</p>

<h3>Neden "olması gereken" harita yanıltır?</h3>
<p>Geleneksel süreç analizi atölyelerle yürür: Süreç sahipleri bir odada toplanır, beyaz tahtaya kutular ve oklar çizilir, bir danışman bunları BPMN (Business Process Model and Notation) gösterimine aktarır. Bu yöntemin değeri vardır; ortak dil kurar, sorumlulukları netleştirir. Ancak üç yapısal zaafı vardır.</p>
<ul>
  <li><strong>Hafıza yanlılığı:</strong> İnsanlar süreci, en sık yaşadıkları ya da en çok hatırladıkları haliyle anlatır. Ayda bir yaşanan ama her seferinde üç gün kaybettiren istisna, atölyede genellikle hiç gündeme gelmez.</li>
  <li><strong>Sosyal arzu edilirlik:</strong> Müdürünün yanında oturan bir uzman "onayı genellikle sonradan alıyoruz" demez. Atölye haritası, çoğu zaman politikanın bir yansımasıdır.</li>
  <li><strong>Parça görüş:</strong> Satın alma kendi adımlarını, depo kendininkini, finans kendininkini bilir. Uçtan uca akışı, özellikle departmanlar arası el değiştirmelerdeki beklemeleri, kimse tek başına görmez.</li>
</ul>
<p>Sonuç: Atölyede çizilen yedi kutulu satın alma süreci, sistem kayıtlarına bakıldığında yüzlerce farklı yola (varyanta) dağılır. Bu yolların bir kısmı meşru esnekliktir, bir kısmı ise sessizce maliyet üreten sapmalardır.</p>

<h3>Süreç madenciliğinin doğuşu</h3>
<p>Süreç madenciliği (Process Mining), 1990'ların sonu ve 2000'lerin başında akademik bir disiplin olarak şekillendi. Alanın kurucusu kabul edilen Hollandalı bilgisayar bilimci <strong>Wil van der Aalst</strong>, Eindhoven Teknoloji Üniversitesi'nde yürüttüğü çalışmalarla, bilgi sistemlerinin kaydettiği olaylardan süreç modelini otomatik olarak çıkaran algoritmaların temelini attı. Bu çalışmaların açık kaynaklı araçlara dönüşmesi ve IEEE bünyesindeki süreç madenciliği çalışma grubunun 2011'de yayımladığı Süreç Madenciliği Manifestosu, alanın kurumsal dünyaya taşınmasını hızlandırdı. Olay günlükleri için IEEE tarafından standartlaştırılan XES formatı da bu dönemin ürünüdür.</p>
<p>2010'ların ortasından itibaren ticari platformlar yaygınlaştı; bugün Celonis, SAP Signavio, UiPath, Microsoft Power Automate gibi pek çok sağlayıcının süreç madenciliği ürünü bulunuyor. Araç seçimi bu modülün konusu değil; asıl mesele hangi soruyu sorduğunuz ve bulgularla ne yaptığınızdır.</p>

<h3>Temel fikir: Her işlem bir iz bırakır</h3>
<p>ERP (Enterprise Resource Planning), WMS (Warehouse Management System, depo yönetim sistemi) ve TMS (Transportation Management System, taşıma yönetim sistemi) üzerinde yapılan her işlem —satın alma talebinin açılması, siparişin onaylanması, mal kabulün kaydı, kolinin barkodunun okutulması, faturanın deftere işlenmesi— zaman damgalı bir kayıt bırakır. Bu kayıtların düzenlenmiş haline <strong>olay günlüğü (event log)</strong> denir. Süreç madenciliği yazılımı bu günlüğü okur, aynı iş öğesine (ör. bir satın alma siparişine) ait adımları sıraya dizer ve binlerce vakayı üst üste bindirerek gerçek süreç haritasını çizer. Haritadaki her ok, kaç vakanın o yoldan geçtiğini ve iki adım arasında ne kadar beklendiğini gösterir.</p>

<div class="compare">
  <div class="no"><b>Atölye tabanlı süreç analizi</b><ul>
    <li>Görüşlere ve hafızaya dayanır.</li>
    <li>Bir anlık fotoğraftır; haftalar sürer ve hızla eskir.</li>
    <li>"Mutlu yolu" (happy path) gösterir, istisnaları gizler.</li>
    <li>Süre ve sıklık bilgisi tahminidir.</li>
  </ul></div>
  <div class="yes"><b>Süreç madenciliği</b><ul>
    <li>Sistem kayıtlarına dayanır; tüm vakaları kapsar.</li>
    <li>Veri bağlantısı kurulduktan sonra sürekli güncellenebilir.</li>
    <li>Tüm varyantları sıklıklarıyla gösterir.</li>
    <li>Bekleme süreleri ve darboğazlar ölçülmüş değerlerdir.</li>
  </ul></div>
</div>
<p>Süreç madenciliği atölyeleri gereksiz kılmaz. En iyi sonuç, veriyle çizilen haritanın süreç sahipleriyle birlikte yorumlandığı oturumlardan çıkar: Veri "ne oldu"yu söyler, insanlar "neden oldu"yu açıklar.</p>

<h3>İş değeri nereden gelir?</h3>
<div class="cards-3">
  <div><b>Verimlilik ve hız</b><p>Bekleme sürelerinin ve yeniden işlemenin azaltılması; sipariş çevrim süresinin ve tedarik süresinin (lead time) kısalması.</p></div>
  <div><b>İşletme sermayesi</b><p>Faturaların zamanında ödenip erken ödeme iskontolarının yakalanması, tahsilatın hızlanması, nakit dönüşüm süresinin kısalması.</p></div>
  <div><b>Uyum ve kontrol</b><p>Atlanan onayların, sözleşme dışı alımların ve görevler ayrılığı ihlallerinin örneklemle değil, tüm vakalarda tespiti.</p></div>
</div>

<div class="callout"><h4>Sahadan örnek (temsili örnek)</h4>
<p>Bursa'da faaliyet gösteren, yıllık yaklaşık 1,2 milyar TL satın alma hacmine sahip bir otomotiv yan sanayi firması, satın alma sürecini iki hafta süren bir atölyeyle 7 adımlık bir akış olarak belgeliyor. Aynı yılın 14.600 satın alma siparişi süreç madenciliğine yüklendiğinde tablo değişiyor:</p>
<ul>
  <li>Siparişler <strong>212 farklı varyanta</strong> dağılıyor; atölyede çizilen 7 adımlı akış, siparişlerin yalnızca %38'ini temsil ediyor.</li>
  <li>Siparişlerin %14'ünde fiyat, onaydan sonra değiştirilmiş ve sipariş yeniden onaya gitmiş; bu siparişlerde talepten tedarikçiye iletime kadar geçen süre ortalama 4 günden 11 güne çıkıyor.</li>
  <li>Siparişlerin %9'unda fatura, sipariş oluşturulmadan önce sisteme girilmiş; yani sipariş, alım fiilen yapıldıktan sonra açılmış.</li>
</ul>
<p>Hiçbir bulgu atölyede konuşulmamış. Ekip, ilk ay yalnızca fiyat değişikliği döngüsüne odaklanıyor; kök neden, tedarikçi fiyat listelerinin ERP'de güncel tutulmaması çıkıyor.</p></div>

<div class="callout"><h4>Liderin soruları</h4><ul>
  <li>Elimizdeki süreç haritaları en son ne zaman, hangi veriyle doğrulandı?</li>
  <li>En kritik üç sürecimizin "mutlu yolu" vakaların yüzde kaçını temsil ediyor? Bunu biliyor muyuz, tahmin mi ediyoruz?</li>
  <li>Hangi kararımızı bugün sezgiyle veriyoruz ama olay günlüğüyle ölçebilirdik?</li>
</ul></div>

<div class="callout ok"><h4>Akılda kalacaklar</h4><ul>
  <li>Atölye haritaları politikayı gösterir; olay günlükleri gerçeği gösterir.</li>
  <li>Süreç madenciliği, Wil van der Aalst'ın öncülük ettiği akademik bir disiplinden doğmuş, bugün olgun bir kurumsal araç kategorisidir.</li>
  <li>Değer üç kaynaktan gelir: hız ve verimlilik, işletme sermayesi, uyum ve kontrol.</li>
  <li>Veri "ne oldu"yu, süreç sahipleri "neden oldu"yu söyler; ikisini birlikte kullanın.</li>
</ul></div>`
    },
    /* ---------------------------------------------------------------- 2 */
    {
      title: "Olay Günlüğünün Anatomisi ve ERP'den Veri Çıkarmak",
      html: `
<p class="intro">Süreç madenciliği projelerinin başarısı ya da başarısızlığı çoğu zaman algoritmada değil, olay günlüğünün kalitesinde belirlenir. Hangi alanlara ihtiyaç duyulduğunu ve bu alanların ERP'nin hangi köşesinde saklandığını bilen bir yönetici, BT ekibiyle doğru konuşmayı yapar ve pilotun haftalarca veri hazırlığında takılmasını önler.</p>

<h3>Beş alan: Asgari üçlü ve zenginleştiriciler</h3>
<div class="tbl-wrap"><table>
  <thead><tr><th>Alan</th><th>Anlamı</th><th>P2P örneği</th><th>O2C örneği</th></tr></thead>
  <tbody>
    <tr><th>Vaka kimliği (Case ID)</th><td>Takip edilen iş öğesinin benzersiz kimliği; tüm adımları birbirine bağlar.</td><td>Satın alma sipariş no (PO-45001)</td><td>Satış sipariş no (SO-88120)</td></tr>
    <tr><th>Aktivite (Activity)</th><td>Gerçekleşen adımın adı.</td><td>"Sipariş onaylandı", "Mal kabul"</td><td>"Kredi bloğu kaldırıldı", "Sevk edildi"</td></tr>
    <tr><th>Zaman damgası (Timestamp)</th><td>Adımın tarihi ve saati; süre analizinin temeli.</td><td>12.02 14:31:07</td><td>03.04 08:02:55</td></tr>
    <tr><th>Kaynak (Resource)</th><td>Adımı gerçekleştiren kullanıcı, rol veya sistem.</td><td>Satın alma uzmanı, "sistem"</td><td>Kredi analisti, depo vardiyası</td></tr>
    <tr><th>Ek nitelikler (Attributes)</th><td>Vakayı veya adımı tanımlayan bilgiler; kırılım ve kök neden analizini mümkün kılar.</td><td>Tedarikçi, tutar, malzeme grubu, fabrika</td><td>Müşteri, kanal, ülke, ürün grubu, sipariş tutarı</td></tr>
  </tbody>
</table></div>
<p>İlk üç alan zorunludur: Vaka kimliği olmadan adımlar birbirine bağlanamaz, aktivite olmadan akış çizilemez, zaman damgası olmadan süre ölçülemez. Kaynak ve ek nitelikler ise analizi "hangi tedarikçide, hangi fabrikada, hangi tutar aralığında?" sorularına cevap verebilir hale getirir. Pratikte en değerli içgörüler çoğu zaman bu zenginleştirici alanlardan gelir.</p>

<h3>Bir O2C vakasının olay günlüğü</h3>
<div class="tbl-wrap"><table>
  <thead><tr><th>Vaka kimliği</th><th>Aktivite</th><th>Kaynak</th><th>Zaman damgası</th><th>Müşteri / Kanal</th></tr></thead>
  <tbody>
    <tr><td>SO-88120</td><td>Satış siparişi oluşturuldu</td><td>EDI arayüzü</td><td>03.04 08:02:55</td><td>Zincir market / Modern kanal</td></tr>
    <tr><td>SO-88120</td><td>Kredi bloğuna takıldı</td><td>sistem</td><td>03.04 08:02:56</td><td>Zincir market / Modern kanal</td></tr>
    <tr><td>SO-88120</td><td>Kredi bloğu kaldırıldı</td><td>kredi.analist2</td><td>04.04 16:47:10</td><td>Zincir market / Modern kanal</td></tr>
    <tr><td>SO-88120</td><td>Teslimat belgesi oluşturuldu</td><td>sistem</td><td>04.04 17:05:12</td><td>Zincir market / Modern kanal</td></tr>
    <tr><td>SO-88120</td><td>Toplama tamamlandı (WMS)</td><td>depo.vardiya.B</td><td>05.04 11:20:40</td><td>Zincir market / Modern kanal</td></tr>
    <tr><td>SO-88120</td><td>Sevk edildi</td><td>depo.vardiya.B</td><td>05.04 15:58:03</td><td>Zincir market / Modern kanal</td></tr>
    <tr><td>SO-88120</td><td>Fatura kesildi</td><td>sistem</td><td>05.04 16:10:00</td><td>Zincir market / Modern kanal</td></tr>
  </tbody>
</table></div>
<p class="muted">Temsili örnek. Kredi bloğundaki yaklaşık 33 saatlik bekleme, siparişin istenen teslim tarihini kaçırmasına yol açtıysa bu tek satır, OTIF kaybının kök nedenidir. Tek vaka anekdottur; binlerce vakada aynı örüntü görüldüğünde bulgu olur.</p>

<h3>ERP'den veri çıkarmanın gerçek zorlukları</h3>
<p>ERP sistemleri süreç madenciliği için tasarlanmamıştır; işlemleri muhasebe ve operasyon mantığıyla, onlarca tabloya dağıtarak saklar. Örneğin SAP'de bir P2P süreci için tipik olarak satın alma talebi (EBAN), sipariş başlığı ve kalemleri (EKKO, EKPO), mal hareketleri (MKPF, MSEG), fatura belgeleri (RBKP, RSEG) ve değişiklik kayıtları (CDHDR, CDPOS) birleştirilir. O2C tarafında satış siparişi (VBAK, VBAP), teslimat (LIKP, LIPS) ve faturalama (VBRK, VBRP) tabloları devreye girer. Diğer ERP'lerde tablo adları farklıdır, sorun aynıdır.</p>
<ol>
  <li><strong>Çoklu tablo ve birleştirme mantığı:</strong> Bir aktivitenin "ne zaman" olduğu bazen belge tarihinde, bazen değişiklik kaydında saklanır. Hangi alanın gerçek olayı temsil ettiğine iş tarafıyla birlikte karar verilmelidir.</li>
  <li><strong>Eksik veya kaba zaman damgaları:</strong> Bazı adımlar yalnızca tarihle (saatsiz) kaydedilir. Aynı gün içinde gerçekleşen adımların sırası belirsizleşir.</li>
  <li><strong>Saat dilimi ve toplu işler:</strong> Gece çalışan toplu işler (batch) yüzlerce adımı aynı saniyeye yığar; yurt dışı tesislerin kayıtları farklı saat dilimindedir.</li>
  <li><strong>Sistemler arası kimlik eşleştirme:</strong> ERP'deki teslimat numarası WMS'te farklı bir dalga (wave) numarasıyla, TMS'te bir sevkiyat numarasıyla izlenir. Bu anahtarları eşleştiren bir köprü tablo gerekir.</li>
  <li><strong>Veri hacmi ve erişim yetkisi:</strong> Değişiklik tabloları çok büyüktür; canlı sistemi yormadan çıkarım yapmak ve kişisel veri içeren alanlara erişimi sınırlamak için BT ve bilgi güvenliğiyle plan yapılmalıdır.</li>
</ol>

<h3>Tek vaka kimliğinin sınırı: Nesne merkezli süreç madenciliği</h3>
<p>Klasik süreç madenciliği her olayı tek bir vaka kimliğine bağlar. Tedarik zincirinde ise ilişkiler çoğu zaman bire bir değildir: Bir satış siparişi üç teslimata bölünür, bir teslimat iki siparişi birleştirir, bir fatura beş teslimatı kapsar. Vaka kimliği olarak "sipariş"i seçerseniz birleştirilen teslimatların olayları her siparişte tekrar sayılır (yakınsama, convergence); "teslimat"ı seçerseniz bir siparişe ait olaylar parçalanır ve aynı sipariş içinde gerçekleşen tekrarlar ayrı ayrı görünür (ıraksama, divergence). İki durumda da süreler ve sıklıklar çarpık çıkar.</p>
<p><strong>Nesne merkezli süreç madenciliği (Object-Centric Process Mining, OCPM)</strong> bu sorunu, her olayın birden fazla iş nesnesiyle (sipariş, sipariş kalemi, teslimat, fatura, malzeme) ilişkilendirilebildiği bir veri modeliyle çözer. Bu yaklaşım da van der Aalst ve ekibinin akademik çalışmalarından doğmuştur; nesne merkezli olay günlükleri için OCEL adlı açık bir standart geliştirilmiştir ve önde gelen ticari platformların çoğu bu modele yönelmiştir. Yönetici açısından pratik sonuç şudur: Sipariş bölme ve birleştirmenin yoğun olduğu O2C ve depo süreçlerinde, aracın nesne merkezli modeli destekleyip desteklemediğini satın alma kararından önce sorun.</p>

<div class="callout"><h4>Sahadan örnek (temsili örnek)</h4>
<p>Manisa'daki bir beyaz eşya üreticisinin ihracat O2C sürecinde, AB'deki bayilere giden siparişlerin %40'ı birden fazla teslimata bölünüyor, konteyner doluluk oranını artırmak için de farklı siparişler tek sevkiyatta birleştiriliyor. Ekip ilk analizde vaka kimliği olarak satış siparişini seçiyor ve "sevkiyat" aktivitesinin sipariş başına ortalama 2,6 kez tekrarlandığını görüyor; ekip bunu yeniden işleme sanıyor. Gerçekte bu, bölünmüş teslimatların aynı siparişe ait olaylarının çoğalmasından kaynaklanan bir yanılsama. Nesne merkezli modele geçildiğinde gerçek yeniden işleme oranı %6'ya iniyor ve asıl darboğazın gümrük belgesi hazırlığı olduğu ortaya çıkıyor.</p></div>

<div class="callout"><h4>Sık yapılan hatalar</h4><ul>
  <li>Veri çıkarma ve doğrulamayı "bir haftalık BT işi" sanmak; çoğu pilotta en uzun adım budur.</li>
  <li>Vaka kimliğini teknik ekibe bırakmak; vaka kimliği seçimi, sorulan iş sorusunu belirleyen bir karardır.</li>
  <li>Günlüğü iş tarafının gözüyle doğrulamamak: 10–20 örnek vakayı sistemde tek tek açıp günlükle karşılaştırmak, hataları yakalamanın en ucuz yoludur.</li>
</ul></div>

<div class="callout ok"><h4>Akılda kalacaklar</h4><ul>
  <li>Asgari üçlü: vaka kimliği, aktivite, zaman damgası. Kaynak ve ek nitelikler içgörüyü getirir.</li>
  <li>ERP verisi onlarca tabloya dağılmıştır; birleştirme kuralları iş ve BT'nin ortak kararıdır.</li>
  <li>Bölünen ve birleşen siparişlerde tek vaka kimliği yanıltır; nesne merkezli model (OCPM) bunu çözer.</li>
  <li>Veri hazırlığı pilot süresinin en büyük kalemidir; planınızı buna göre yapın.</li>
</ul></div>`
    },
    /* ---------------------------------------------------------------- 3 */
    {
      title: "Üç Temel Teknik: Keşif, Uygunluk Kontrolü ve İyileştirme",
      html: `
<p class="intro">Bir süreç madenciliği aracını açtığınızda karşınıza çıkan renkli harita, işin yalnızca başlangıcıdır. Haritayı okumayı, varyantları ayıklamayı ve süreleri kök nedenlere bağlamayı bilen bir yönetici, "güzel görsel" ile "aksiyon listesi" arasındaki farkı yaratır.</p>

<h3>Keşif, uygunluk, iyileştirme</h3>
<p>Akademik literatürde süreç madenciliği üç temel tekniğe ayrılır. Her biri farklı bir yönetim sorusuna cevap verir.</p>
<div class="tbl-wrap"><table>
  <thead><tr><th>Teknik</th><th>Girdi</th><th>Çıktı</th><th>Cevapladığı yönetim sorusu</th></tr></thead>
  <tbody>
    <tr><th>Keşif (Process Discovery)</th><td>Olay günlüğü</td><td>Gerçek süreç modeli, varyantlar ve sıklıkları</td><td>"Süreç gerçekte nasıl işliyor?"</td></tr>
    <tr><th>Uygunluk kontrolü (Conformance Checking)</th><td>Olay günlüğü + referans model veya iş kuralları</td><td>Sapmalar, ihlal eden vakalar, uygunluk oranı</td><td>"Kurallarımıza ve politikalarımıza uyuyor muyuz?"</td></tr>
    <tr><th>İyileştirme (Enhancement)</th><td>Olay günlüğü + süreç modeli + nitelikler</td><td>Süre, maliyet, darboğaz ve kök neden katmanları; tahmin modelleri</td><td>"Nerede, neden zaman ve para kaybediyoruz; ne olacak?"</td></tr>
  </tbody>
</table></div>
<p>İyileştirme tekniği, Gartner'ın analitik olgunluk basamaklarıyla birlikte düşünülebilir: Keşif betimleyicidir (ne oldu?), kök neden analizi tanısaldır (neden oldu?), açık vakaların gecikme riskini tahmin eden modeller kestirimcidir (ne olacak?), gecikmesi muhtemel siparişler için otomatik aksiyon öneren kurallar ise kuralcıdır (ne yapmalıyız?).</p>

<h3>Varyantlar: Aynı işin farklı yolları</h3>
<p><strong>Süreç varyantı (process variant)</strong>, aktivitelerin belirli bir sırayla gerçekleştiği benzersiz yoldur. İki sipariş aynı adımlardan farklı sırayla geçiyorsa farklı varyanttır. Varyant sayısı tek başına iyi ya da kötü değildir: Binlerce SKU ve yüzlerce tedarikçiyle çalışan bir şirkette bir miktar çeşitlilik doğaldır. Kritik soru, varyantların <em>değer yaratan esneklik</em> mi, yoksa <em>hatadan doğan gürültü</em> mü olduğudur.</p>
<p>Tipik bir dağılım "uzun kuyruk" şeklindedir: Birkaç varyant vakaların büyük kısmını taşır, geri kalan yüzlerce varyantın her biri birkaç vaka içerir. Uzun kuyruk, genellikle veri hatalarını, eğitim eksiklerini veya ana veri sorunlarını barındırır.</p>

<h3>Yeniden işleme döngüleri ve darboğazlar</h3>
<p><strong>Yeniden işleme (rework)</strong>, bir aktivitenin aynı vakada birden fazla kez tekrarlanmasıdır: siparişin yeniden onaya gitmesi, faturanın iptal edilip yeniden girilmesi, siparişin depoda tekrar toplanması. Haritada geri dönen oklar olarak görünür. Her döngü hem işçilik hem süre maliyeti taşır.</p>
<p><strong>Darboğaz analizi</strong> ise iki adım arasındaki bekleme süresine odaklanır. Burada önemli bir ayrım vardır: <em>İşlem süresi</em> (bir işin fiilen yapıldığı süre) ile <em>bekleme süresi</em> (işin bir kuyrukta beklediği süre) farklıdır. Olay günlükleri genellikle yalnızca adımların tamamlanma anını kaydettiği için, iki adım arası süre çoğu zaman beklemeyi de içerir. Pratikte tedarik zinciri süreçlerindeki gecikmelerin büyük kısmı işlemden değil beklemeden kaynaklanır: onay kuyrukları, departmanlar arası el değiştirmeler, belge eksikliği.</p>
<p>Ortalama yerine medyan ve yüzdelikleri (ör. 90. yüzdelik) kullanın. Birkaç aşırı uzun vaka ortalamayı şişirir; medyan "tipik" vakayı, 90. yüzdelik ise müşterinin ya da tedarikçinin hissettiği kötü deneyimi gösterir.</p>

<div class="callout"><h4>Sahadan örnek: 10.000 satın alma siparişinin varyant analizi (temsili örnek)</h4>
<p>Kocaeli'deki bir kimya şirketinin bir yıllık 10.000 satın alma siparişi analiz ediliyor. Çevrim süresi, satın alma talebinden tedarikçiye ödemeye kadar geçen süredir.</p>
<div class="tbl-wrap"><table>
  <thead><tr><th>Varyant</th><th>Vaka sayısı</th><th>Pay</th><th>Medyan çevrim süresi</th></tr></thead>
  <tbody>
    <tr><th>V1: Talep → Sipariş → Onay → Mal kabul → Fatura → Ödeme ("mutlu yol")</th><td>4.200</td><td>%42</td><td>18 gün</td></tr>
    <tr><th>V2: Onay sonrası fiyat değişikliği → yeniden onay</th><td>1.600</td><td>%16</td><td>27 gün</td></tr>
    <tr><th>V3: Fatura sipariş oluşturulmadan önce girildi (sonradan sipariş)</th><td>1.100</td><td>%11</td><td>31 gün</td></tr>
    <tr><th>V4: Kısmi teslimat, birden fazla mal kabul</th><td>900</td><td>%9</td><td>24 gün</td></tr>
    <tr><th>V5: Fatura bloğu (fiyat veya miktar uyuşmazlığı)</th><td>700</td><td>%7</td><td>44 gün</td></tr>
    <tr><th>Diğer 380 varyant</th><td>1.500</td><td>%15</td><td>38 gün</td></tr>
    <tr><th>Toplam</th><td>10.000</td><td>%100</td><td>—</td></tr>
  </tbody>
</table></div>
<p><strong>Yorum:</strong></p>
<ul>
  <li>Mutlu yol vakaların yalnızca %42'si. İlk beş varyant %85'i açıklıyor; geri kalan %15, 380 varyanta dağılmış bir uzun kuyruk.</li>
  <li>V2'deki yeniden onay döngüsü vaka başına yaklaşık 9 gün ekliyor: 1.600 × 9 = 14.400 sipariş-günü gecikme. Kök neden analizi, döngülerin %70'inin fiyat listesi ERP'de güncellenmemiş 25 tedarikçide yoğunlaştığını gösteriyor.</li>
  <li>V5, en az vakaya sahip ama en uzun süren ana varyant. Uyuşmazlık çözülene kadar fatura ödenemiyor; bu, hem tedarikçi ilişkisini hem erken ödeme iskontosunu etkiliyor (Bölüm 4).</li>
  <li>V3 bir verimlilik sorunundan çok bir uyum sorunu: Alım, onay mekanizması dışında yapılmış. Bu vakalar uygunluk kontrolünün konusu.</li>
</ul>
<p>Öncelik sırası net: Önce 25 tedarikçinin fiyat ana verisini düzeltmek (düşük maliyet, yüksek etki), ardından V5'teki uyuşmazlık nedenlerini sınıflandırmak.</p></div>

<h3>Uygunluk kontrolünü kurgulamak</h3>
<p>Uygunluk kontrolü iki şekilde yapılır: Bir referans süreç modeliyle karşılaştırarak ya da tek tek iş kuralları tanımlayarak. Yönetici açısından ikincisi daha pratiktir. Örnek kurallar: "Tutarı 250.000 TL'yi aşan siparişler finans onayından geçmelidir", "Siparişi oluşturan kişi aynı siparişi onaylayamaz" (görevler ayrılığı), "Fatura, mal kabulden önce ödenemez." Her kural için ihlal eden vaka sayısı ve tutar raporlanır. Bu, iç denetimin örnekleme yerine tüm popülasyonu taramasını mümkün kılar.</p>

<h3>Süreç madenciliği ne zaman işe yaramaz?</h3>
<p>Her süreç bu yönteme uygun değildir. Kararların büyük kısmı sistem dışında, toplantılarda veya telefonda verilen süreçlerde (ör. stratejik tedarikçi müzakeresi, S&OP konsensüs toplantısı) olay günlüğü yalnızca başı ve sonu gösterir. Yılda birkaç yüz vakadan az hacimli süreçlerde istatistiksel örüntü oluşmaz. Kayıtların toplu olarak, gerçek olaydan günler sonra girildiği süreçlerde (ör. mal kabulün hafta sonunda topluca kaydedilmesi) zaman damgaları gerçeği değil kayıt alışkanlığını yansıtır. Bu durumlarda önce kayıt disiplinini düzeltmek, analizden daha değerlidir.</p>

<div class="callout"><h4>Sık yapılan hatalar</h4><ul>
  <li>Tüm varyantları tek haritada göstermek: Ortaya çıkan "spagetti" diyagram kimseye bir şey söylemez. Önce ilk 5–10 varyanta odaklanın, sonra filtreleyin.</li>
  <li>Her sapmayı sorun saymak: Bazı varyantlar meşru iş gereksinimidir (ör. acil yedek parça alımı). Sapmayı iş kuralına bağlamadan "uyumsuzluk" etiketi koymayın.</li>
  <li>Ortalamaya bakmak: Medyan ve 90. yüzdelik olmadan darboğaz yorumu yanıltır.</li>
</ul></div>

<div class="callout ok"><h4>Akılda kalacaklar</h4><ul>
  <li>Keşif "ne oluyor", uygunluk "kurala uyuyor muyuz", iyileştirme "neden ve ne olacak" sorusunu cevaplar.</li>
  <li>Varyant dağılımı genellikle uzun kuyrukludur; ilk beş varyant çoğu zaman vakaların büyük kısmını açıklar.</li>
  <li>Yeniden işleme döngülerini sipariş-günü ve tutar olarak ifade edin; yönetim dili budur.</li>
  <li>Gecikmenin çoğu işlemden değil beklemeden doğar; medyan ve yüzdeliklerle ölçün.</li>
</ul></div>`
    },
    /* ---------------------------------------------------------------- 4 */
    {
      title: "Tedarik Zincirinde Kullanım Alanları ve KPI Bağlantısı",
      html: `
<p class="intro">Süreç madenciliği bir BT projesi olarak değil, bir KPI'yı hareket ettirme aracı olarak konumlandırıldığında yönetim desteği bulur. Bu bölüm, tedarik zincirinin dört ana alanında hangi bulguların arandığını ve bunların OTIF, nakit dönüşüm süresi ve iskonto kaçırma gibi metriklere nasıl bağlandığını gösteriyor.</p>

<p>SCOR modelinin klasik sürümündeki Kaynak sağlama (Source) ve Teslimat (Deliver) süreçleri, süreç madenciliğinin en olgun kullanım alanlarıdır. Bunun basit bir nedeni var: Bu süreçler ERP'de belgeler arası net izler bırakır.</p>

<h3>1. Satın almadan ödemeye (P2P)</h3>
<ul>
  <li><strong>Sözleşme dışı harcama (maverick buying):</strong> Çerçeve sözleşme veya onaylı tedarikçi listesi varken başka tedarikçiden, farklı fiyatla ya da katalog dışı alım yapılması. Süreç madenciliği, sipariş kalemlerini sözleşme ana verisiyle karşılaştırarak bu alımları ve kaçırılan sözleşme fiyat avantajını ölçer.</li>
  <li><strong>Sonradan onaylanan siparişler (after-the-fact PO):</strong> Mal veya hizmet alındıktan, hatta fatura geldikten sonra sisteme girilen siparişler. Bütçe kontrolünü ve onay mekanizmasını işlevsiz kılar.</li>
  <li><strong>İkili ve üçlü eşleşme:</strong> <em>İkili eşleşme (two-way match)</em> fatura ile siparişi (fiyat ve miktar) karşılaştırır. <em>Üçlü eşleşme (three-way match)</em> buna mal kabul kaydını ekler: Fatura ancak sipariş ve fiilen teslim alınan miktarla uyuştuğunda ödenir. Hizmet alımları ve düşük tutarlı kalemlerde ikili eşleşme yaygındır; malzeme alımlarında üçlü eşleşme standart kontroldür. Madencilik, eşleşme bloğuna düşen faturaların oranını, nedenini ve bekleme süresini gösterir.</li>
  <li><strong>Erken ödeme iskontosu kaçırma:</strong> Tedarikçi "2/10 net 30" (10 gün içinde öderseniz %2 iskonto, aksi halde 30 günde net ödeme) gibi bir koşul sunuyorsa, onay veya eşleşme gecikmesi iskontoyu kaçırtır. 20 gün erken ödeme için %2 iskonto, yıllıklandırıldığında yaklaşık %37'lik bir getiriye denk gelir (2/98 × 365/20); yüksek finansman maliyeti ortamında bile çoğu zaman cazip bir getiridir.</li>
</ul>

<h3>2. Siparişten tahsilata (O2C)</h3>
<ul>
  <li><strong>Kredi bloğu:</strong> Müşteri kredi limitini aşan siparişler otomatik bloke edilir. Bloğun kaldırılmasına kadar geçen süre, depoya düşen siparişin gecikmesi demektir. Analiz, blokların kaçının sonunda zaten kaldırıldığını gösterir; bu oran yüksekse limit kuralları gereğinden sıkıdır.</li>
  <li><strong>Teslimat gecikmesi:</strong> Sipariş girişinden sevkiyata kadar her adımın süresi, istenen teslim tarihiyle karşılaştırılır. Hangi adımın, hangi kanal veya müşteri grubunda OTIF kaybı yarattığı görünür.</li>
  <li><strong>Sipariş değişiklikleri:</strong> Miktar veya tarih değişiklikleri, planlamayı bozan ve kamçı etkisini büyüten sinyallerdir (Modül 3).</li>
  <li><strong>Fatura ve tahsilat:</strong> Sevkiyat ile fatura arasındaki gecikme ve iade/itiraz döngüleri, tahsilat süresini (DSO) uzatır.</li>
</ul>

<h3>3. Depo (WMS) ve 4. Lojistik (TMS)</h3>
<p>Depoda olay günlüğü; mal kabul, yerleştirme (put-away), ikmal, toplama, paketleme ve sevk adımlarını kapsar. Tipik bulgular: tekrar toplanan siparişler, yerleştirmesi geciken ve bu yüzden "sistemde var, rafta yok" sorunu yaratan paletler, dalga (wave) planlamasında kuyrukta bekleyen siparişler. TMS tarafında ise sevkiyat planı, taşıyıcıya ihale, araç ataması, yükleme, teslim ve teslim kanıtı (POD) adımları izlenir. Taşıyıcı reddiyle tekrar ihaleye çıkan yükler, rampada bekleme süreleri ve POD'nin geç gelmesi nedeniyle geciken navlun faturası kontrolü öne çıkar.</p>

<h3>Bulgudan KPI'ya</h3>
<div class="tbl-wrap"><table>
  <thead><tr><th>Süreç bulgusu</th><th>Etkilenen KPI</th><th>Etki mekanizması</th></tr></thead>
  <tbody>
    <tr><th>Kredi bloğunda uzun bekleme</th><td>OTIF, dolum oranı</td><td>Sipariş depoya geç düşer, sevkiyat istenen tarihi kaçırır.</td></tr>
    <tr><th>Fatura eşleşme bloğu</th><td>İskonto yakalama oranı, DPO</td><td>Fatura vadesinde ödenemez; iskonto kaçar, tedarikçi ilişkisi zedelenir.</td></tr>
    <tr><th>Sevk–fatura gecikmesi</th><td>DSO, nakit dönüşüm süresi</td><td>Tahsilat vadesi geç başlar.</td></tr>
    <tr><th>Sonradan onaylanan siparişler</th><td>Bütçe uyumu, sözleşme uyum oranı</td><td>Harcama, onay ve fiyat kontrolü dışında gerçekleşir.</td></tr>
    <tr><th>Geciken yerleştirme</th><td>Envanter doğruluğu, envanter devir hızı</td><td>Stok sistemde görünür ama kullanılamaz; güvenlik stoğu ihtiyacı yapay olarak artar.</td></tr>
  </tbody>
</table></div>
<p><strong>Nakit dönüşüm süresi (cash conversion cycle)</strong>, stokta kalma süresi (DIO) + tahsilat süresi (DSO) − borç ödeme süresi (DPO) formülüyle hesaplanır ve bir liranın tedarikçiye ödenmesinden müşteriden geri dönmesine kadar kaç gün bağlı kaldığını gösterir. Süreç madenciliği bu üç bileşenin her birini süreç adımlarına indirger: DSO'yu uzatan şey "müşterinin geç ödemesi" mi, yoksa "faturanın sevkiyattan iki gün sonra kesilmesi" mi?</p>

<div class="callout"><h4>Sahadan örnek (temsili örnek)</h4>
<p>İstanbul merkezli bir FMCG şirketi ayda yaklaşık 25.000 satış siparişi işliyor. Analiz şunu gösteriyor: Siparişlerin %12'si (3.000 sipariş) kredi bloğuna düşüyor, blok medyan 1,8 gün sürüyor ve blokların %92'si sonunda herhangi bir aksiyon alınmadan kaldırılıyor. Bloğa düşen siparişlerde OTIF %71, diğerlerinde %94. Kredi riski düşük ve ödeme geçmişi düzenli 140 müşteri için otomatik onay eşiği tanımlandığında bloğa düşen sipariş sayısı ayda 1.100'e iniyor; genel OTIF yaklaşık 2 puan artıyor.</p>
<p>Aynı şirketin P2P tarafında yıllık 600 milyon TL harcamanın 180 milyon TL'lik kısmı erken ödeme iskontosu sunan tedarikçilere ait (%2, 10 gün). Şirket bu tutarın yalnızca %35'inde iskontoyu yakalayabiliyor. Kaçırılan iskonto: 180 milyon × %65 × %2 = yaklaşık <strong>2,34 milyon TL/yıl</strong>. Kök neden: Faturaların %40'ı mal kabul kaydı gecikmesi yüzünden eşleşme bloğuna düşüyor; depo, mal kabulü fiziksel teslimden ortalama 3 gün sonra sisteme giriyor.</p></div>

<p>Hangi kullanım alanından başlamalı? Pratik bir kural: Bulgunun TL karşılığını en hızlı hesaplayabildiğiniz ve aksiyon yetkisinin tek bir yöneticide toplandığı alanı seçin. P2P'de iskonto ve sözleşme dışı harcama finansla kolayca doğrulanır; O2C'de OTIF etkisi müşteri hizmet seviyesiyle doğrudan konuşulur. Depo ve lojistik süreçleri genellikle ikinci dalgada, birden fazla sistemin (ERP, WMS, TMS) birleştirilmesi gerektiği için ele alınır.</p>

<div class="callout"><h4>Liderin soruları</h4><ul>
  <li>Bloğa düşen siparişlerin yüzde kaçı sonunda aksiyonsuz kaldırılıyor? Kontrolümüz risk mi yönetiyor, yoksa sadece bekletiyor mu?</li>
  <li>Kaçırdığımız erken ödeme iskontosunun yıllık TL karşılığını biliyor muyuz?</li>
  <li>OTIF kaybımızın ne kadarı depoda, ne kadarı depoya gelmeden önceki idari adımlarda oluşuyor?</li>
</ul></div>

<div class="callout ok"><h4>Akılda kalacaklar</h4><ul>
  <li>P2P ve O2C, ERP'de net iz bıraktıkları için süreç madenciliğinin en olgun alanlarıdır.</li>
  <li>Sözleşme dışı harcama, sonradan sipariş ve eşleşme blokları P2P'nin klasik bulgularıdır.</li>
  <li>Her bulguyu bir KPI'ya ve TL karşılığına bağlayın: OTIF, DSO/DPO, nakit dönüşüm süresi, iskonto.</li>
  <li>Bir kontrolün değeri, yakaladığı gerçek risk ile yarattığı gecikmenin karşılaştırılmasıyla ölçülür.</li>
</ul></div>`
    },
    /* ---------------------------------------------------------------- 5 */
    {
      title: "Kör Noktayı Aydınlatmak: Görev Madenciliği ve RPA Adayları",
      html: `
<p class="intro">Süreç madenciliği, iki sistem kaydı arasındaki boşluğun ne kadar sürdüğünü söyler ama o boşlukta ne yapıldığını göremez. Tedarik zincirinde bu boşluklar Excel tablolarıyla, e-postalarla ve portallar arasında kopyala-yapıştırla doludur. Görev madenciliği, bu görünmeyen işi ölçülebilir ve otomasyona hazır hale getirir.</p>

<h3>Görev madenciliği neyi kaydeder?</h3>
<p><strong>Görev madenciliği (task mining)</strong>, çalışanın bilgisayarına kurulan bir yazılım ajanıyla kullanıcı etkileşimlerini kaydeder: hangi uygulamanın açıldığı, pencere geçişleri, tıklamalar, klavye kısayolları, kopyala-yapıştır işlemleri ve araca bağlı olarak ekran görüntüleri veya metin tanıma (OCR) ile çıkarılan alan değerleri. Yazılım bu ham etkileşimleri "Excel'de dosya açıldı → ERP'de işlem kodu çalıştırıldı → değer kopyalandı → e-posta gönderildi" gibi adımlara gruplar ve tekrarlayan örüntüleri bulur.</p>
<div class="tbl-wrap"><table>
  <thead><tr><th>Karşılaştırma</th><th>Süreç madenciliği</th><th>Görev madenciliği</th></tr></thead>
  <tbody>
    <tr><th>Veri kaynağı</th><td>ERP, WMS, TMS olay günlükleri</td><td>Masaüstü etkileşimleri, uygulama ve ekran verisi</td></tr>
    <tr><th>Bakış açısı</th><td>Uçtan uca, departmanlar arası akış</td><td>Bireysel kullanıcının mikro görevleri</td></tr>
    <tr><th>Tipik çıktı</th><td>Darboğaz, sapma, varyant</td><td>Tekrarlayan manuel iş, otomasyon adayı, iş talimatı dokümantasyonu</td></tr>
    <tr><th>Kapsam</th><td>Tüm vakalar, geriye dönük</td><td>Seçilmiş kullanıcılar, belirli bir kayıt dönemi (ör. 2–4 hafta)</td></tr>
    <tr><th>Mahremiyet hassasiyeti</th><td>Orta (kullanıcı adları)</td><td>Yüksek (ekran içerikleri, kişisel veri, ticari sır)</td></tr>
  </tbody>
</table></div>
<p>İkisi birbirini tamamlar: Süreç madenciliği <em>nerede</em> zaman kaybedildiğini, görev madenciliği o boşlukta <em>ne</em> yapıldığını gösterir. Doğru sıra da budur: Önce süreç madenciliğiyle boşluğu bulun, sonra görev madenciliğini yalnızca o boşluğu dolduran ekipte, sınırlı süreyle kullanın.</p>

<p>Kayıt tasarımında iki karar sonuçları belirler. Birincisi süre: İki ila dört haftalık bir dönem, ay sonu kapanışı gibi dönemsel yoğunlukları da yakalayacak şekilde seçilmelidir. İkincisi kullanıcı çeşitliliği: Aynı işi yapan en az birkaç kişiyi kapsayın. Kullanıcılar arasındaki farklar başlı başına bir bulgudur; aynı sevkiyat planını bir uzman 40 dakikada, diğeri 2 saatte hazırlıyorsa, en iyi uygulama zaten ekibin içindedir ve otomasyondan önce standart haline getirilebilir.</p>

<h3>RPA adayı nasıl seçilir?</h3>
<p>RPA (Robotic Process Automation), insanın ekranda yaptığı kural tabanlı işleri bir yazılım robotunun aynı arayüzler üzerinden yapmasıdır. Her tekrarlayan iş iyi bir RPA adayı değildir. Aşağıdaki kriterleri 1–5 arası puanlayın:</p>
<div class="tbl-wrap"><table>
  <thead><tr><th>Kriter</th><th>Ne sorulur?</th><th>Güçlü aday işareti</th></tr></thead>
  <tbody>
    <tr><th>Hacim ve sıklık</th><td>İş ne sıklıkla, kaç kez, toplam kaç saat yapılıyor?</td><td>Günlük, yılda yüzlerce saat</td></tr>
    <tr><th>Kural tabanlılık</th><td>Kararlar açık "eğer–ise" kurallarıyla tarif edilebiliyor mu?</td><td>Yargı gerektirmeyen, yazılı kurallara dökülebilen adımlar</td></tr>
    <tr><th>İstisna oranı</th><td>Vakaların yüzde kaçı standart akıştan sapıyor?</td><td>Düşük (kabaca %10–15'in altı)</td></tr>
    <tr><th>Sistem kararlılığı</th><td>Kullanılan ekranlar, dosya şablonları sık değişiyor mu?</td><td>Arayüz ve şablon yıllardır aynı; yakın zamanda ERP geçişi planlanmıyor</td></tr>
    <tr><th>Girdi yapısı</th><td>Girdiler dijital ve yapılandırılmış mı?</td><td>Sabit kolonlu Excel, ERP alanları; el yazısı veya serbest metin değil</td></tr>
    <tr><th>Süreç olgunluğu</th><td>İşi herkes aynı şekilde mi yapıyor?</td><td>Görev madenciliğinde kullanıcılar arası varyasyon düşük</td></tr>
  </tbody>
</table></div>
<p>Sistem kararlılığı genellikle hafife alınır. Ekranlar değiştiğinde robotlar kırılır; ERP yükseltmesi altı ay sonra planlanıyorsa, bugün eski ekranlar üzerine robot kurmak çoğu zaman boşa yatırımdır. Bu durumda doğru cevap otomasyon değil, yeni sistemin tasarımına gereksinim olarak girmektir.</p>

<h3>RPA ile akıllı otomasyon arasındaki fark</h3>
<div class="compare">
  <div class="no"><b>Klasik RPA</b><ul>
    <li>Kurala dayalı, deterministik; aynı girdiyle hep aynı adımları izler.</li>
    <li>Yapılandırılmış girdi ister.</li>
    <li>İstisnayı tanımaz; durur veya hatalı devam eder.</li>
    <li>Ekran değişikliklerine karşı kırılgandır.</li>
  </ul></div>
  <div class="yes"><b>Akıllı otomasyon (Intelligent Automation)</b><ul>
    <li>RPA'yı makine öğrenimi, belge işleme (OCR ve akıllı belge işleme), büyük dil modelleri ve ajan tabanlı yapay zeka ile birleştirir (Modül 1).</li>
    <li>Yarı yapılandırılmış girdileri okuyabilir: PDF fatura, serbest metinli e-posta, taşıyıcı teklifi.</li>
    <li>İstisnayı sınıflandırır, güven skoru düşükse insana yönlendirir (döngüdeki insan).</li>
    <li>Daha yüksek değer, ama daha fazla yönetişim ve test ihtiyacı.</li>
  </ul></div>
</div>

<div class="callout"><h4>Sahadan örnek: Excel sevkiyat planı (temsili örnek)</h4>
<p>Gebze'deki bir dağıtım merkezinde 6 kişilik planlama ekibi her sabah günlük sevkiyat planını hazırlıyor. Süreç madenciliği, ERP'de siparişin serbest bırakılması ile WMS'te dalganın oluşturulması arasında medyan 5 saatlik bir boşluk gösteriyor. Üç haftalık görev madenciliği, boşlukta şunların yapıldığını ortaya koyuyor:</p>
<ol>
  <li>ERP'den açık sipariş raporu Excel'e indiriliyor.</li>
  <li>Ayrı bir Excel'deki stok listesiyle DÜŞEYARA (VLOOKUP) ile karşılaştırılıyor.</li>
  <li>TMS portalından araç kapasiteleri tek tek kopyalanıyor.</li>
  <li>Müşteri bazlı özel kurallar (ör. "bu zincirin bölge deposu salı günü mal kabul etmiyor") planlamacının hafızasından uygulanıyor.</li>
  <li>Taşıyıcılara e-postayla araç talebi gönderiliyor, plan WMS'e elle yükleniyor.</li>
</ol>
<p>Ölçüm: Planlamacı başına günde ortalama 90 dakika, yılda 6 × 1,5 saat × 250 gün = <strong>2.250 saat</strong>. Adımların %70'i kural tabanlı (1, 2, 3 ve 5), istisna oranı %18 ve kaynağı çoğunlukla 4. adımdaki yazılı olmayan müşteri kuralları.</p>
<p><strong>Karar:</strong> Önce 4. adımdaki müşteri kuralları yazılı hale getirilip ana veriye taşınıyor; bu tek başına istisna oranını %8'e indiriyor. Ardından 1, 2, 3 ve 5. adımlar RPA'ya devrediliyor. Tahmini kazanç yaklaşık 1.250 saat/yıl; saatlik tam maliyet 450 TL varsayımıyla yaklaşık 560.000 TL. Asıl değer ise plan tamamlanma saatinin 10:30'dan 08:00'e çekilmesiyle depoda toplama dalgalarının erken başlaması ve öğleden sonraki araç kuyruğunun azalması.</p></div>

<div class="callout"><h4>Sık yapılan hatalar</h4><ul>
  <li>Kötü bir süreci olduğu gibi otomatikleştirmek: Önce sadeleştirin ve standartlaştırın, sonra robota verin.</li>
  <li>Yalnızca saat tasarrufuna bakmak: Hız, hata azalması ve çalışan deneyimi çoğu zaman daha büyük kazançtır.</li>
  <li>Robotların bakım maliyetini bütçelememek: Her ekran ve şablon değişikliği bir bakım işidir.</li>
</ul></div>

<div class="callout ok"><h4>Akılda kalacaklar</h4><ul>
  <li>Süreç madenciliği boşluğu bulur, görev madenciliği boşluğun içini gösterir.</li>
  <li>RPA adayını hacim, kural tabanlılık, istisna oranı ve sistem kararlılığıyla puanlayın.</li>
  <li>Yarı yapılandırılmış girdi ve yargı gerektiren işler için akıllı otomasyonu düşünün; insan denetimini tasarıma koyun.</li>
  <li>Otomasyondan önce standartlaştırma: Yazılı olmayan kurallar istisnaların ana kaynağıdır.</li>
</ul></div>`
    },
    /* ---------------------------------------------------------------- 6 */
    {
      title: "Veri Gizliliği, KVKK ve Çalışan Güveni",
      html: `
<p class="intro">Görev madenciliği, çalışanların ekranına bir yazılım ajanı yerleştirmek demektir. Bu adım yanlış atılırsa ortaya hem hukuki risk hem de kolay onarılmayan bir güven kaybı çıkar. Güven olmadan veri olmaz; çalışanlar kayıt dönemlerinde davranışlarını değiştirir ve elde ettiğiniz harita yine gerçeği göstermez.</p>

<div class="callout"><h4>Önemli not</h4><p>Bu bölüm genel bir çerçeve sunar, hukuki görüş değildir. Uygulamaya geçmeden önce şirketinizin hukuk birimine ve KVKK sorumlusuna danışın; mevzuatın, ikincil düzenlemelerin ve Kişisel Verileri Koruma Kurumu'nun rehberlerinin güncel halini Kurum'un resmi kaynaklarından kontrol edin.</p></div>

<h3>Hangi veri kişisel veridir?</h3>
<p>6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK), kimliği belirli veya belirlenebilir gerçek kişiye ilişkin her bilgiyi kişisel veri sayar. Süreç madenciliğinde olay günlüğündeki kullanıcı adları, görev madenciliğinde ise ekran görüntüleri, e-posta içerikleri, uygulama kullanım süreleri ve klavye etkinliği bu kapsamdadır. Ekranlarda ayrıca müşterilerin, tedarikçi temsilcilerinin ve şoförlerin kişisel verileri (ad, telefon, T.C. kimlik numarası, IBAN, plaka) bulunabilir. Yani görev madenciliğinde yalnızca çalışanın değil, üçüncü kişilerin verisi de işlenir.</p>

<h3>Beş temel ilke, pratik karşılıkları</h3>
<div class="tbl-wrap"><table>
  <thead><tr><th>İlke</th><th>Görev madenciliğinde pratik karşılığı</th></tr></thead>
  <tbody>
    <tr><th>Aydınlatma</th><td>Çalışanlara kayıt başlamadan önce; amacı, kaydedilen veri türlerini, kayıt dönemini, saklama süresini, verilere kimin erişeceğini ve haklarını anlatan yazılı bir aydınlatma metni sunun. KVKK'da aydınlatma yükümlülüğü ayrı bir madde olarak düzenlenmiştir.</td></tr>
    <tr><th>Amaçla sınırlılık ve ölçülülük</th><td>Yalnızca hedef süreçte kullanılan uygulamaları kaydedin (beyaz liste). E-posta istemcisinin gövde metni, kişisel tarama ve mesajlaşma uygulamaları kapsam dışı olsun. Kayıt dönemini sorunun gerektirdiği kadar tutun.</td></tr>
    <tr><th>Maskeleme ve anonimleştirme</th><td>Ekrandaki isim, T.C. kimlik no, IBAN, telefon gibi alanları kayıt anında maskeleyin. Raporlarda kullanıcı adları yerine takma ad kullanın; mümkünse bulguları ekip düzeyinde toplulaştırın.</td></tr>
    <tr><th>Saklama süresi ve imha</th><td>Ham kayıtları analiz tamamlanınca silin; yalnızca toplulaştırılmış bulguları saklayın. Silme ve imha adımlarını kişisel veri saklama ve imha politikanıza bağlayın.</td></tr>
    <tr><th>Veri güvenliği ve erişim</th><td>Ham veriye erişimi proje ekibinin birkaç kişisiyle sınırlayın; yöneticilerin bireysel kayıtlara erişmesini teknik olarak engelleyin. Bulut tabanlı araçlarda verinin nerede saklandığını ve yurt dışı aktarım koşullarını hukukla birlikte değerlendirin.</td></tr>
  </tbody>
</table></div>
<p><strong>Anonimleştirme ile takma adlandırma aynı şey değildir.</strong> Kullanıcı adını "Kullanıcı 07" ile değiştirmek takma adlandırmadır; ek bilgilerle (ör. vardiya ve rol) kişi yeniden tanınabiliyorsa veri hâlâ kişisel veridir. Gerçek anonimleştirme, kişinin makul yöntemlerle yeniden tanınamamasını gerektirir. Üç kişilik bir ekipte "ekip ortalaması" bile kişiyi açık edebilir; küçük gruplarda raporlama eşiği belirleyin.</p>

<p>Süreç madenciliği tarafında da benzer bir denge kurulmalıdır. Görevler ayrılığı ihlallerini (aynı kişinin siparişi hem oluşturup hem onaylaması) tespit etmek için kullanıcı kimliği gerçekten gereklidir; bu analizde kimlik bilgisi iç kontrol amacıyla, sınırlı bir ekip tarafından görülür. Darboğaz ve varyant analizinde ise kullanıcı adına çoğu zaman ihtiyaç yoktur; rol veya departman bilgisi yeterlidir. Her analiz için "bu soruyu cevaplamak için kişiyi bilmem gerekiyor mu?" diye sorun.</p>

<h3>Hukuki dayanak: Açık rıza her zaman çözüm değildir</h3>
<p>KVKK, kişisel verinin işlenmesini açık rızaya veya Kanun'da sayılan diğer şartlardan birine (ör. veri sorumlusunun meşru menfaati) bağlar. İş ilişkisindeki güç dengesizliği nedeniyle çalışandan alınan "açık rıza"nın gerçekten özgür iradeye dayanıp dayanmadığı tartışmalıdır; "imzalamazsan projeye katılamazsın" baskısı altında alınan rıza sorunludur. Hangi dayanağın uygun olduğu, nasıl bir menfaat dengesi testi yapılacağı ve VERBİS kayıtlarının güncellenip güncellenmeyeceği hukuk biriminizin kararıdır. AB'de faaliyetiniz varsa GDPR de devreye girer; örneğin Almanya'da iş konseyinin (Betriebsrat) çalışanları izlemeye elverişli teknolojilerin kullanımı üzerinde ortak karar hakkı vardır.</p>

<h3>Çalışan temsilcileriyle iletişim</h3>
<p>Türkiye'de Alman tipi zorunlu iş konseyi yapısı yaygın değildir; ancak sendikalı işyerlerinde sendika temsilcileri, diğer işyerlerinde çalışan temsilcileri veya iç iletişim kanalları aynı işlevi görür. Kural basittir: Çalışanlar projeyi söylentiden değil, sizden duymalıdır.</p>
<ol>
  <li><strong>Önce temsilcilerle konuşun:</strong> Kayıt başlamadan en az iki hafta önce amacı, kapsamı ve güvenceleri temsilcilerle paylaşın, sorularını yazılı cevaplayın.</li>
  <li><strong>Ekiple açık toplantı yapın:</strong> Aracı ekranda gösterin; neyin kaydedildiğini, neyin kaydedilmediğini ve kaydın nasıl duraklatılacağını canlı olarak anlatın.</li>
  <li><strong>Yazılı güvence verin:</strong> "Sonuçlar kişi bazında raporlanmayacak, performans değerlendirmesinde veya disiplin süreçlerinde kullanılmayacak."</li>
  <li><strong>İş güvencesi sorusunu cevaplayın:</strong> Çalışanların asıl korkusu çoğu zaman gözetim değil, işini kaybetmektir. Açılan zamanın nereye gideceğini (istisna yönetimi, tedarikçi ilişkileri, analiz) somut olarak anlatın.</li>
  <li><strong>Bulguları önce ekiple paylaşın:</strong> Otomasyona aday işleri, işi yapanlarla birlikte doğrulayın; onlar sürecin en iyi uzmanlarıdır.</li>
</ol>

<div class="callout"><h4>Sahadan örnek (temsili örnek)</h4>
<p>İzmir'deki bir üçüncü taraf lojistik (3PL) şirketi, 40 kişilik müşteri hizmetleri ve planlama ekibinde görev madenciliği başlatmak istiyor. İlk planda tüm uygulamalar dört hafta kaydedilecek. Hukuk ve KVKK sorumlusuyla yapılan gözden geçirmeden sonra kapsam daraltılıyor: Yalnızca ERP, WMS ve Excel kaydediliyor; e-posta gövdeleri ve tarayıcı dışarıda bırakılıyor; ekranlardaki şoför T.C. kimlik ve telefon alanları maskeleniyor; kayıt dönemi iki haftaya iniyor; ham veri 60 gün sonra siliniyor. Sendika temsilcisiyle yapılan ön görüşmede bireysel raporlama yapılmayacağı yazılı olarak taahhüt ediliyor. Katılım gönüllü tutuluyor; 40 kişiden 31'i katılıyor. Daraltılmış kapsam, otomasyona aday 5 işin bulunması için yeterli oluyor.</p></div>

<div class="callout"><h4>Sık yapılan hatalar</h4><ul>
  <li>"Davranış değişmesin" diye çalışanlara haber vermeden kayıt almak: Hem hukuki hem kültürel olarak en ağır hata.</li>
  <li>Bulguları bireysel performans tartışmasına taşımak; bir kez olursa ekip bir daha gerçek veriyi paylaşmaz.</li>
  <li>Takma adlandırmayı anonimleştirme sanmak ve küçük ekiplerde kişiyi açık eden raporlar üretmek.</li>
</ul></div>

<div class="callout ok"><h4>Akılda kalacaklar</h4><ul>
  <li>Görev madenciliği verileri, çalışanlar ve üçüncü kişiler açısından kişisel veridir.</li>
  <li>Aydınlatma, ölçülülük, maskeleme, kısa saklama süresi ve sınırlı erişim tasarımın parçası olmalıdır.</li>
  <li>Hukuki dayanağı ve açık rızanın uygunluğunu hukuk biriminizle netleştirin.</li>
  <li>Çalışan temsilcilerini önce bilgilendirin; "işleri ölçüyoruz, kişileri değil" taahhüdünü yazılı verin ve tutun.</li>
</ul></div>`
    },
    /* ---------------------------------------------------------------- 7 */
    {
      title: "Pilot Planı: 12 Haftada Bulgudan Ölçülebilir Sonuca",
      html: `
<p class="intro">Süreç madenciliğinde en sık görülen başarısızlık türü, teknik olarak kusursuz ama hiçbir KPI'yı hareket ettirmeyen bir pilottur. İyi bir pilot tek bir iş sorusuyla başlar, 8–12 hafta içinde ölçülebilir bir iyileştirmeyle biter ve ölçeklemenin iş gerekçesini kendi verisiyle üretir.</p>

<h3>1. Kapsamı seçin: Süreç, soru, metrik</h3>
<p>Pilot süreci seçerken Modül 5'teki değer–karmaşıklık mantığını kullanın. İyi bir pilot süreci şu özellikleri taşır:</p>
<ul>
  <li><strong>Veri erişilebilir:</strong> Süreç büyük ölçüde tek bir ERP'de iz bırakıyor; P2P ve O2C bu yüzden en sık seçilen pilotlardır.</li>
  <li><strong>Hacim yeterli:</strong> İstatistiksel örüntü görmek için yılda birkaç bin vaka.</li>
  <li><strong>Sahibi var:</strong> Bulgularla aksiyon alma yetkisine ve isteğine sahip bir süreç sahibi.</li>
  <li><strong>Para karşılığı açık:</strong> İskonto, OTIF, DSO gibi TL'ye çevrilebilen bir metrik.</li>
</ul>
<p>"Satın alma sürecini analiz edelim" bir kapsam değildir. "Faturalarımızın neden %40'ı eşleşme bloğuna düşüyor ve bu bize yılda kaç TL iskonto kaybettiriyor?" bir kapsamdır.</p>

<h3>2. Ekip ve roller</h3>
<div class="tbl-wrap"><table>
  <thead><tr><th>Rol</th><th>Sorumluluk</th><th>Zaman ayırma</th></tr></thead>
  <tbody>
    <tr><th>Sponsor (ör. tedarik zinciri veya finans direktörü)</th><td>Soruyu onaylar, engelleri kaldırır, aksiyonlara kaynak verir.</td><td>Haftada 1 saat; iki haftada bir yönlendirme toplantısı</td></tr>
    <tr><th>Süreç sahibi</th><td>Bulguları yorumlar, kök nedenleri doğrular, aksiyonların sahibi olur.</td><td>Haftada %10–20</td></tr>
    <tr><th>Veri mühendisi</th><td>ERP'den veri çıkarır, tabloları birleştirir, olay günlüğünü kurar ve günceller.</td><td>İlk 5 hafta yoğun, sonra kısmi</td></tr>
    <tr><th>Süreç analisti</th><td>Aracı kullanır, varyant ve darboğaz analizlerini yapar, bulguları iş diline çevirir.</td><td>Tam zamanlı</td></tr>
    <tr><th>Hukuk / KVKK sorumlusu, bilgi güvenliği</th><td>Veri erişimi, maskeleme ve aydınlatma kararlarını onaylar.</td><td>Başlangıçta ve görev madenciliği öncesinde</td></tr>
  </tbody>
</table></div>
<p>Sorumlulukları netleştirmek için bir RACI matrisi (Sorumlu, Hesap veren, Danışılan, Bilgilendirilen) hazırlayın. Kritik nokta: Aksiyonlardan "hesap veren" süreç sahibidir, analist değil.</p>

<h3>3. 12 haftalık plan</h3>
<div class="tbl-wrap"><table>
  <thead><tr><th>Hafta</th><th>Faaliyet</th><th>Çıktı</th></tr></thead>
  <tbody>
    <tr><th>1–2</th><td>Soru ve metriğin netleştirilmesi; başlangıç değerinin ölçülmesi; veri erişimi ve KVKK onayları</td><td>Tek sayfalık pilot tüzüğü, başlangıç KPI değeri</td></tr>
    <tr><th>3–5</th><td>Veri çıkarma, tablo birleştirme, olay günlüğünün kurulması; 10–20 vakanın iş tarafıyla tek tek doğrulanması</td><td>Doğrulanmış olay günlüğü, veri kalitesi notu</td></tr>
    <tr><th>6–7</th><td>Keşif, varyant ve darboğaz analizi; uygunluk kurallarının tanımlanması; süreç sahipleriyle yorum atölyeleri</td><td>Önceliklendirilmiş 5–10 bulgu, TL karşılıklarıyla</td></tr>
    <tr><th>8–10</th><td>En fazla 2–3 "hızlı kazanım" aksiyonunun uygulanması (ana veri düzeltmesi, onay eşiği, hatırlatma kuralı); gerekirse hedefli görev madenciliği</td><td>Uygulanmış aksiyonlar, sahipleri ve tarihleri</td></tr>
    <tr><th>11–12</th><td>Aynı metriğin yeniden ölçülmesi; ölçekleme iş gerekçesinin hazırlanması</td><td>Önce–sonra karşılaştırması, ölçekleme önerisi</td></tr>
  </tbody>
</table></div>
<p>Bu akış, CRISP-DM'in iş anlayışı → veri anlayışı → veri hazırlığı → modelleme → değerlendirme → yaygınlaştırma döngüsüyle örtüşür. Dikkat edin: Analize ancak 6. haftada geçiliyor. Veri hazırlığına ayrılan süre kısaltılırsa, sonraki tüm bulgular sorgulanır hale gelir.</p>

<h3>4. Başarı ölçütleri</h3>
<p>Başarıyı üç düzeyde tanımlayın ve pilot başlamadan yazılı hale getirin:</p>
<ul>
  <li><strong>İş sonucu:</strong> Hedef KPI'da ölçülebilir iyileşme (ör. iskonto yakalama oranı %35'ten %55'e).</li>
  <li><strong>Süreç sonucu:</strong> Hedeflenen varyantta veya darboğazda azalma (ör. eşleşme bloğuna düşen fatura oranı %40'tan %25'e; blok medyan süresi 6 günden 3 güne).</li>
  <li><strong>Yetkinlik sonucu:</strong> Olay günlüğünün otomatik güncellenmesi, süreç sahibinin panoyu kendi başına kullanabilmesi.</li>
</ul>
<p>Pilot süresi içinde ölçülemeyecek kadar uzun vadeli hedefler koymayın. Değişim etkisi 12 haftada görünmüyorsa, öncü göstergeyi (blok oranı, bekleme süresi) hedefleyin; nihai finansal etkiyi ölçekleme aşamasında izleyin.</p>

<div class="callout"><h4>Sahadan örnek (temsili örnek)</h4>
<p>Kocaeli'deki kimya şirketi (Bölüm 3) P2P pilotunu 12 haftada tamamlıyor. Başlangıçta iskonto yakalama oranı %35, eşleşme bloğu oranı %40. Aksiyonlar: 25 tedarikçinin fiyat ana verisinin düzeltilmesi, mal kabulün aynı gün sisteme girilmesi için depo prosedürü ve el terminali ekranının sadeleştirilmesi, iskonto vadesi yaklaşan faturalar için günlük öncelik listesi. 12. haftada eşleşme bloğu oranı %26'ya, iskonto yakalama oranı %52'ye çıkıyor. Yıllıklandırılmış etki: 180 milyon TL iskontolu harcama × (%52 − %35) × %2 ≈ <strong>610.000 TL/yıl</strong> ek iskonto. Bu sonuç, O2C sürecine ve ikinci fabrikaya ölçekleme bütçesinin onaylanmasında kullanılıyor.</p></div>

<p>Teknik planın yanında bir değişim planı da yapın. Prosci'nin ADKAR modeli (Farkındalık, İstek, Bilgi, Yetenek, Pekiştirme) burada kullanışlı bir kontrol listesidir: Süreç sahipleri ve ekipler neden değişmeleri gerektiğini biliyor mu, bunu istiyorlar mı, yeni prosedürü uygulayacak bilgi ve araçlara sahipler mi ve yeni davranış pekiştiriliyor mu? Örneğin aynı gün mal kabul kuralı, depo vardiya amirinin haftalık göstergelerine eklenmezse birkaç hafta içinde eski alışkanlığa dönülür.</p>

<h3>5. Pilottan sonra: Ölçekleme</h3>
<ul>
  <li><strong>Süreç bazında genişleyin:</strong> P2P'den O2C'ye, sonra depo ve lojistiğe. Her yeni süreç, yeni bir veri bağlantısı ve yeni bir süreç sahibi demektir.</li>
  <li><strong>Mükemmeliyet merkezi (CoE) kurun:</strong> Küçük bir merkezi ekip veri modellerini, KPI tanımlarını ve en iyi uygulamaları standartlaştırır; iş birimleri analizleri kendisi yapar.</li>
  <li><strong>Tek seferlik analizden sürekli izlemeye geçin:</strong> Olay günlüğünü günlük güncelleyin, kritik kurallar için uyarılar kurun ve bulguları kontrol kulesi (Modül 3) veya S&OP gündemine bağlayın.</li>
  <li><strong>Değeri raporlamayı sürdürün:</strong> Gerçekleşen TL etkisini finansla birlikte doğrulayın; ROI'nin nasıl ölçüleceği Modül 6'da ayrıntılı ele alınıyor.</li>
</ul>

<div class="callout"><h4>Sık yapılan hatalar</h4><ul>
  <li>Soruyu netleştirmeden "tüm süreçleri" taramak ve renkli ama aksiyonsuz haritalarla kalmak.</li>
  <li>Aracı satın almayı projenin kendisi sanmak; değer, bulguları aksiyona çeviren süreç sahibinden gelir.</li>
  <li>Başlangıç değerini ölçmemek: Önce–sonra karşılaştırması yoksa başarı iddiası tartışmaya açıktır.</li>
  <li>Bulguları kişileri suçlamak için kullanmak: Sistemi düzeltin, insanları değil.</li>
</ul></div>

<div class="callout ok"><h4>Akılda kalacaklar</h4><ul>
  <li>Tek bir soru, tek bir süreç, tek bir para karşılıklı metrikle başlayın.</li>
  <li>12 haftanın yaklaşık yarısı veri hazırlığı ve doğrulamaya gider; bunu plana baştan yazın.</li>
  <li>Aksiyonların sahibi süreç sahibidir; analist bulguyu üretir, süreç sahibi sonucu.</li>
  <li>Ölçekleme, pilotun kendi verisiyle ürettiği iş gerekçesiyle ve sürekli izleme hedefiyle yapılır.</li>
</ul></div>`
    }
  ],
  quiz: [
    {
      s: 1,
      q: "Bir dayanıklı tüketim şirketinde satın alma direktörü, iki hafta süren atölyeyle hazırlanmış 7 adımlık süreç haritasının \"yeterince doğru\" olduğunu savunuyor. Süreç madenciliğinin bu haritaya kıyasla temel üstünlüğü nedir?",
      options: [
        "Atölyelere hiç ihtiyaç bırakmaz; süreç sahiplerinin görüşü artık gereksizdir.",
        "Sistem kayıtlarına dayandığı için tüm vakaları, varyantları sıklıklarıyla ve ölçülmüş bekleme süreleriyle gösterir.",
        "Süreci olması gerektiği gibi tasarlar ve BPMN modelini otomatik olarak onaylar.",
        "Yalnızca istisnai vakaları gösterir, mutlu yolu dışarıda bırakır."
      ],
      answer: 1,
      explain: "Süreç madenciliği olay günlüklerine dayanır; hafıza ve sosyal arzu edilirlik yanlılığı taşımaz, tüm vakaları kapsar ve süreleri ölçer. Atölyeleri gereksiz kılmaz; veri 'ne oldu'yu, süreç sahipleri 'neden oldu'yu açıklar (A yanlış). Süreç tasarlamaz, gerçeği gösterir (C yanlış). Mutlu yol da dahil tüm varyantları gösterir (D yanlış)."
    },
    {
      s: 2,
      q: "Bir beyaz eşya ihracatçısında satış siparişlerinin önemli kısmı birden fazla teslimata bölünüyor, farklı siparişler de tek konteynerde birleştiriliyor. Vaka kimliği olarak satış siparişi seçilince 'sevkiyat' aktivitesi sipariş başına 2,6 kez tekrarlanıyor görünüyor. En doğru yorum hangisidir?",
      options: [
        "Depoda ciddi bir yeniden işleme sorunu var; sevkiyat ekibi eğitilmelidir.",
        "Veri çıkarımı hatalıdır; zaman damgaları silinip yeniden yüklenmelidir.",
        "Sipariş yerine vaka kimliği olarak müşteri seçilirse sorun tamamen ortadan kalkar.",
        "Bu büyük olasılıkla bölünme ve birleşmeden doğan bir yanılsamadır; nesne merkezli süreç madenciliği (OCPM) ile sipariş, teslimat ve sevkiyat nesneleri birlikte modellenmelidir."
      ],
      answer: 3,
      explain: "Bire çok ve çoka çok ilişkilerde tek vaka kimliği olayları çoğaltır veya parçalar; bu, gerçek yeniden işlemeyi abartır. OCPM her olayı birden fazla nesneyle ilişkilendirerek sorunu çözer. A, yanılsamayı gerçek sorun sanır; B, veri hatası olmayan bir modelleme sorununu yanlış teşhis eder; C, başka bir tek vaka kimliği seçmek aynı sorunu farklı biçimde üretir."
    },
    {
      s: 3,
      q: "10.000 satın alma siparişinin analizinde mutlu yol vakaların %42'sini, onay sonrası fiyat değişikliği ve yeniden onay varyantı %16'sını oluşturuyor ve vaka başına yaklaşık 9 gün ekliyor. Döngülerin %70'i, fiyat listesi ERP'de güncellenmemiş 25 tedarikçide yoğunlaşıyor. İlk aksiyon ne olmalıdır?",
      options: [
        "Bu 25 tedarikçinin fiyat ana verisini düzeltmek ve fiyat güncelleme sorumluluğunu netleştirmek.",
        "Yeniden onay adımını tamamen kaldırarak tüm fiyat değişikliklerini otomatik onaylamak.",
        "380 varyantlık uzun kuyruğun tamamını tek tek incelemeye başlamak.",
        "Tüm satın alma uzmanlarının aylık sipariş sayısını kişi bazında raporlamak."
      ],
      answer: 0,
      explain: "Kök neden belirli ve düşük maliyetle düzeltilebilir: ana veri. Bu, en yüksek etki–çaba oranına sahip aksiyondur. B, kontrolü ortadan kaldırarak uyum riski yaratır; C, vakaların küçük bir kısmına orantısız emek harcatır; D, sistem sorununu kişilere yükler ve güveni zedeler."
    },
    {
      s: 4,
      q: "Bir FMCG şirketinde siparişlerin %12'si kredi bloğuna düşüyor, blok medyan 1,8 gün sürüyor ve blokların %92'si herhangi bir aksiyon alınmadan kaldırılıyor. Bloğa düşen siparişlerde OTIF %71, diğerlerinde %94. Hangi değerlendirme en doğrudur?",
      options: [
        "Kredi bloğu kontrolü çok etkilidir, çünkü blokların neredeyse tamamı çözülüyor.",
        "OTIF farkı depodan kaynaklanır; kredi süreciyle ilgisi yoktur.",
        "Kontrol, risk yönetmekten çok sipariş bekletiyor; düşük riskli müşteriler için otomatik onay eşiği tanımlanmalı ve kural yeniden kalibre edilmelidir.",
        "Kredi limitleri tüm müşteriler için kaldırılmalıdır."
      ],
      answer: 2,
      explain: "Blokların %92'sinin aksiyonsuz kaldırılması, kontrolün gereğinden sıkı olduğunu ve gerçek risk yakalamadan gecikme ürettiğini gösterir. Doğru yanıt, riski koruyarak kuralı kalibre etmektir. A, sonucu yanlış yorumlar; B, iki grup arasındaki OTIF farkını görmezden gelir; D, gerçek kredi riskini de yok sayar."
    },
    {
      s: 4,
      q: "Bir tedarikçi \"2/10 net 30\" koşulu sunuyor. Şirketinizde faturaların önemli kısmı mal kabul kaydı geç girildiği için üçlü eşleşme bloğuna düşüyor ve 10 günlük iskonto süresi kaçıyor. Bu sorunu en doğru tanımlayan ifade hangisidir?",
      options: [
        "Üçlü eşleşme, fatura ile siparişin yanı sıra mal kabul kaydını da karşılaştırdığı için mal kabulün gecikmesi ödemeyi bloke eder; çözüm mal kabulün zamanında kaydedilmesidir, kontrolün kaldırılması değil.",
        "Sorun ikili eşleşmeden kaynaklanır; mal kabul kaydı eşleşmede kullanılmaz.",
        "%2 iskonto önemsizdir; yıllıklandırıldığında getirisi %2'dir.",
        "Çözüm, üçlü eşleşmeyi tüm malzeme alımlarında kaldırmaktır."
      ],
      answer: 0,
      explain: "Üçlü eşleşme fatura, sipariş ve mal kabulü karşılaştırır; mal kabul geç girilirse fatura bloğa düşer. Kontrol değerlidir, sorun süreçtir. B, eşleşme türlerini karıştırır. C yanlıştır: 20 gün erken ödeme için %2, yıllıklandırıldığında yaklaşık %37 getiri demektir. D, fazla ödeme ve hileye karşı temel bir kontrolü ortadan kaldırır."
    },
    {
      s: 5,
      q: "Görev madenciliği, bir lojistik şirketinde dört manuel işi ortaya çıkardı. Hangisi klasik RPA için en güçlü adaydır?",
      options: [
        "Taşıyıcılardan gelen serbest metinli e-posta tekliflerinin değerlendirilmesi; her teklif farklı biçimde.",
        "Altı ay sonra yeni sisteme taşınacak eski bir TMS ekranında yapılan günlük veri girişi.",
        "Müşteri şikayetlerinde, duruma göre tazminat kararının verilmesi.",
        "Her gün aynı şablonla ERP'den indirilen açık sipariş raporunun stok listesiyle karşılaştırılıp WMS'e yüklenmesi; istisna oranı düşük, ekranlar yıllardır değişmemiş."
      ],
      answer: 3,
      explain: "D, yüksek hacim, kural tabanlılık, düşük istisna, sistem kararlılığı ve yapılandırılmış girdi kriterlerinin hepsini karşılar. A, yarı yapılandırılmış girdi nedeniyle akıllı otomasyon adayıdır; B, sistem kararlılığı kriterini karşılamaz, robot kısa sürede kırılır; C, yargı gerektirir ve insan kararı olarak kalmalıdır."
    },
    {
      s: 6,
      q: "Bir 3PL şirketinde müşteri hizmetleri ekibinde görev madenciliği başlatılacak. Bir yönetici, kullanıcı adlarını 'Kullanıcı 01, 02...' diye değiştirmenin verileri anonim hale getirdiğini ve bu yüzden aydınlatmaya gerek olmadığını söylüyor. Ne cevap verirsiniz?",
      options: [
        "Doğru; takma ad kullanıldığında KVKK kapsamı dışına çıkılır.",
        "Bu takma adlandırmadır, anonimleştirme değildir; vardiya ve rol gibi bilgilerle kişi yeniden tanınabilir. Aydınlatma, ölçülülük ve maskeleme yine gereklidir; hukuki dayanağı hukuk birimiyle netleştirin.",
        "Doğru, ancak yalnızca e-posta içerikleri için ayrıca açık rıza alınmalıdır.",
        "Aydınlatma gerekmez, çünkü veriler yalnızca şirket içinde kullanılacak."
      ],
      answer: 1,
      explain: "Takma adlandırma, kişinin ek bilgilerle yeniden tanınabildiği sürece kişisel veri işlemeye devam eder; küçük ekiplerde bu risk yüksektir. Aydınlatma ve ölçülülük ilkeleri geçerlidir. A ve C, takma adlandırmayı anonimleştirme sanar; D, şirket içi kullanımın aydınlatma yükümlülüğünü ortadan kaldırdığını yanlış varsayar."
    },
    {
      s: 7,
      q: "Bir süreç madenciliği pilotunun 12 haftalık planında BT ekibi veri hazırlığını bir haftaya indirmeyi ve analize 2. haftada başlamayı öneriyor. Sponsor olarak tepkiniz ne olmalıdır?",
      options: [
        "Kabul etmek; analiz ne kadar erken başlarsa o kadar çok bulgu üretilir.",
        "Veri hazırlığını tamamen BT'ye bırakıp iş tarafının doğrulamasını atlamak.",
        "Reddetmek; veri çıkarma, birleştirme ve 10–20 vakanın iş tarafıyla doğrulanması için yaklaşık 3 hafta ayırmak, aksi halde sonraki bulguların güvenilirliği sorgulanır.",
        "Pilotu iptal edip önce tüm süreçler için kurumsal veri ambarı kurmak."
      ],
      answer: 2,
      explain: "Veri hazırlığı pilotun en uzun ve en kritik adımıdır; doğrulanmamış bir olay günlüğü üzerine kurulan bulgular süreç sahiplerince reddedilir. A, hızı kaliteye tercih eder; B, en ucuz hata yakalama yöntemini atlar; D, pilotun amacına aykırı biçimde kapsamı büyütür ve değer üretimini aylarca erteler."
    },
    {
      s: 5,
      type: "open",
      q: "Kendi şirketinizde (veya tanıdığınız bir tedarik zinciri ekibinde) her hafta tekrarlanan, Excel ve e-posta yoğun bir manuel işi seçin. Bu işi hacim, kural tabanlılık, istisna oranı ve sistem kararlılığı kriterlerine göre 1–5 puanlayın, yıllık saat yükünü hesaplayın ve klasik RPA mı, akıllı otomasyon mu, yoksa önce standartlaştırma mı gerektiğine karar verin.",
      hint: "Yıllık saat = kişi sayısı × iş başına süre × yıllık tekrar. İstisnaların kaynağını sorun: yazılı olmayan kurallar mı, yarı yapılandırılmış girdi mi? Ekranların veya şablonların önümüzdeki 12 ayda değişip değişmeyeceğini kontrol edin.",
      model: "<p><strong>Örnek iş:</strong> Haftalık tedarikçi teslimat performansı raporu. 3 satın alma uzmanı her pazartesi ERP'den mal kabul listesini indiriyor, sipariş tarihleriyle karşılaştırıyor, tedarikçi bazında OTIF hesaplıyor ve geciken tedarikçilere e-posta atıyor.</p><ul><li><strong>Yıllık yük:</strong> 3 kişi × 2,5 saat × 50 hafta = 375 saat.</li><li><strong>Hacim:</strong> 3/5 (haftalık, orta hacim).</li><li><strong>Kural tabanlılık:</strong> 5/5 (OTIF tanımı yazılı).</li><li><strong>İstisna oranı:</strong> 3/5 (yaklaşık %20; kısmi teslimatlarda ve tarih değişikliklerinde uzmanlar farklı yorum yapıyor).</li><li><strong>Sistem kararlılığı:</strong> 4/5 (ERP yükseltmesi 18 ay sonra).</li></ul><p><strong>Karar:</strong> Önce standartlaştırma: Kısmi teslimat ve tarih değişikliği için tek bir OTIF hesaplama kuralı yazılır. Ardından hesaplama ve rapor RPA'ya veya doğrudan bir raporlama aracına devredilir. Tedarikçiye giden e-postanın taslağı otomatik hazırlanır, gönderim kararı uzmanda kalır. Beklenen kazanç saatten çok tutarlılıktır: Tüm tedarikçiler aynı kuralla ölçülür.</p>"
    },
    {
      s: 7,
      type: "open",
      q: "Şirketinizin CFO'su ve tedarik zinciri direktörü için tek sayfalık bir süreç madenciliği pilot tüzüğü taslağı yazın: Hangi süreç ve hangi tek soru, başlangıç metriği ve hedef, ekip ve roller, 12 haftalık ana kilometre taşları, başarı ölçütleri ve KVKK açısından alınacak önlemler.",
      hint: "Soruyu TL'ye çevrilebilir bir KPI'ya bağlayın (iskonto, OTIF, DSO). Veri hazırlığına en az 3 hafta ayırın. Aksiyonlardan hesap verecek süreç sahibini adıyla belirtin. Başarıyı iş, süreç ve yetkinlik düzeyinde tanımlayın.",
      model: "<p><strong>Süreç ve soru:</strong> P2P. \"Faturalarımızın neden %35'i eşleşme bloğuna düşüyor ve bu yılda kaç TL erken ödeme iskontosu kaybettiriyor?\"</p><p><strong>Başlangıç ve hedef:</strong> Eşleşme bloğu oranı %35 → %22; iskonto yakalama oranı %40 → %55 (12. hafta sonunda, yıllıklandırılmış).</p><p><strong>Ekip:</strong> Sponsor: CFO. Süreç sahibi ve aksiyonlardan hesap veren: Satın alma operasyonları müdürü. Veri mühendisi (BT), süreç analisti (tam zamanlı), hukuk/KVKK sorumlusu.</p><ul><li><strong>Hafta 1–2:</strong> Pilot tüzüğü onayı, başlangıç değerinin ölçümü, veri erişimi ve KVKK değerlendirmesi.</li><li><strong>Hafta 3–5:</strong> Sipariş, mal kabul ve fatura tablolarından olay günlüğü; 15 vakanın iş tarafıyla doğrulanması.</li><li><strong>Hafta 6–7:</strong> Varyant ve darboğaz analizi; bloğun nedenlerine göre sınıflandırılması (fiyat, miktar, geç mal kabul).</li><li><strong>Hafta 8–10:</strong> En fazla üç aksiyon: fiyat ana verisi düzeltmesi, aynı gün mal kabul kuralı, iskonto vadesi yaklaşan faturalar için günlük öncelik listesi.</li><li><strong>Hafta 11–12:</strong> Yeniden ölçüm, finansla TL etkisinin doğrulanması, O2C'ye ölçekleme önerisi.</li></ul><p><strong>Başarı ölçütleri:</strong> İş (iskonto oranı), süreç (blok oranı ve medyan blok süresi), yetkinlik (olay günlüğünün haftalık otomatik güncellenmesi, süreç sahibinin panoyu kendi kullanması).</p><p><strong>KVKK:</strong> Kullanıcı adları takma adla analiz edilir, raporlama rol ve ekip düzeyinde yapılır, ham veri erişimi iki kişiyle sınırlanır, saklama süresi belirlenir. Pilotta görev madenciliği yapılmaz; gerekirse ayrı bir aydınlatma ve hukuk değerlendirmesiyle sonraki aşamada planlanır.</p>"
    }
  ],
  terms: [
    { term: "Süreç Madenciliği", en: "Process Mining", def: "ERP, WMS, TMS gibi sistemlerin olay günlüklerini okuyarak süreçlerin gerçekte nasıl işlediğini, varyantları, darboğazları ve sapmaları ortaya çıkaran teknik." },
    { term: "Olay Günlüğü", en: "Event Log", def: "Kurumsal yazılımlarda gerçekleşen işlemlerin en az vaka kimliği, aktivite ve zaman damgasıyla tutulan kaydı; süreç madenciliğinin ham maddesidir." },
    { term: "Vaka Kimliği", en: "Case ID", def: "Olay günlüğünde takip edilen tek bir iş öğesini (ör. sipariş numarası) tanımlayan ve tüm adımları birbirine bağlayan alan." },
    { term: "Nesne Merkezli Süreç Madenciliği", en: "Object-Centric Process Mining (OCPM)", def: "Her olayın tek bir vaka yerine birden fazla iş nesnesiyle (sipariş, teslimat, fatura) ilişkilendirildiği yaklaşım; bölünen ve birleşen siparişlerde tek vaka kimliğinin yarattığı çarpıklığı önler." },
    { term: "Süreç Varyantı", en: "Process Variant", def: "Aktivitelerin belirli bir sırayla gerçekleştiği benzersiz yol; aynı işin farklı biçimlerde yapılmasını gösterir." },
    { term: "Yeniden İşleme", en: "Rework", def: "Bir aktivitenin aynı vakada birden fazla kez tekrarlanması (ör. siparişin yeniden onaya gitmesi); süre ve işçilik kaybının yaygın kaynağıdır." },
    { term: "Uygunluk Kontrolü", en: "Conformance Checking", def: "Gerçekleşen akışın referans süreç modeli veya iş kurallarıyla karşılaştırılması; atlanan onaylar, yanlış sıralı adımlar gibi sapmaların tüm vakalarda tespiti." },
    { term: "Sözleşme Dışı Harcama", en: "Maverick Buying", def: "Çerçeve sözleşme veya onaylı tedarikçi listesi dışında, belirlenen satın alma sürecini atlayarak yapılan alım; fiyat avantajı ve kontrol kaybına yol açar." },
    { term: "Üçlü Eşleşme", en: "Three-Way Match", def: "Faturanın ödenmeden önce satın alma siparişi ve mal kabul kaydıyla fiyat ve miktar açısından karşılaştırılması kontrolü." },
    { term: "Nakit Dönüşüm Süresi", en: "Cash Conversion Cycle", def: "Stokta kalma süresi (DIO) + tahsilat süresi (DSO) − borç ödeme süresi (DPO); işletme sermayesinin kaç gün bağlı kaldığını gösterir." },
    { term: "Görev Madenciliği", en: "Task Mining", def: "Kullanıcının masaüstündeki tıklama, kopyala-yapıştır, uygulama geçişi gibi etkileşimlerini analiz ederek sistem dışındaki manuel işleri haritalandırma tekniği." },
    { term: "RPA", en: "Robotic Process Automation", def: "Ekran başında yapılan kural tabanlı, tekrarlayan işlerin yazılım robotlarıyla aynı arayüzler üzerinden otomatikleştirilmesi." }
  ]
};
