/* Modül 7: Kalıcı Dönüşümün Sırrı – Dijital Zihniyet ve İnovasyon
   Şema: README "İçerik şeması" bölümüne bakın.
   Not: html alanları şablon dizgidir; metin içinde ters tırnak ve dolar-süslü parantez kullanmayın. */
window.COURSE.modules[6] = {
  id: 7,
  title: "Kalıcı Dönüşümün Sırrı – Dijital Zihniyet ve İnovasyon",
  short: "Dijital Zihniyet ve İnovasyon",
  desc: "Dijital dönüşümü kalıcı kılan insan tarafı: %30 Kuralı, rol bazlı öğrenme, ADKAR ve Kotter ile değişim yönetimi, YZ organizasyon modeli, inovasyon etkinlikleri, psikolojik güvenlik ve 30-60-90 günlük kişisel plan.",
  sections: [
    /* ---------------------------------------------------------------- 1 */
    {
      title: "Kültür Neden Teknolojiden Zordur?",
      html: `
<div class="callout info"><h4>Bu modülde öğrenecekleriniz</h4><ul>
  <li>Dijital dönüşüm projelerinin neden çoğunlukla insan tarafında tıkandığını teşhis etmek ve tedarik zinciri ekiplerine özgü dirençleri yönetmek.</li>
  <li>%30 Kuralı ile kendiniz ve ekibiniz için somut bir dijital yetkinlik hedefi koymak; rol bazlı öğrenme patikaları tasarlamak ve etkisini ölçmek.</li>
  <li>ADKAR ve Kotter'ın 8 adımını bir YZ projesine uyarlamak; paydaş haritası ve iletişim planı hazırlamak.</li>
  <li>YZ mükemmeliyet merkezi modelini seçmek, rolleri ve RACI matrisini yazmak.</li>
  <li>Tasarım sprinti, hackathon ve fikir hunisiyle inovasyonu takvime bağlamak; psikolojik güvenliği ve deney kültürünü liderlik davranışlarıyla inşa etmek.</li>
  <li>Kendi 30-60-90 günlük eylem planınızı yazıp Bitirme Projesine hazırlanmak.</li>
</ul></div>
<p class="intro">Bir talep tahmin yazılımını üç ayda satın alıp kurabilirsiniz; planlamacılarınızın o yazılıma güvenmesi ise bir yılı bulabilir. Teknoloji satın alınabilir ve kopyalanabilir, ancak şirket kültürü kopyalanamaz. Bu modül, önceki altı modülde kurduğunuz her şeyin kalıcı olup olmayacağını belirleyen insan tarafını ele alıyor.</p>

<h3>Değer denklemi: Doğruluk tek başına yetmez</h3>
<p>Dönüşüm programlarında sık yapılan hata, başarıyı modelin teknik doğruluğuyla ölçmektir. Oysa iş değeri üç çarpanın ürünüdür:</p>
<div class="quote">İş değeri = Teknik kalite × Benimsenme × Sürece gömülme</div>
<p>Çarpım olduğu için herhangi bir çarpan sıfıra yaklaşırsa sonuç da sıfıra yaklaşır. MAPE'yi %30'dan %20'ye indiren bir model, planlamacıların %70'i tahmini her hafta elle eziyorsa değer üretmez. Aynı şekilde herkesin beğendiği ama S&amp;OP toplantısına, satın alma siparişine veya depo iş emrine bağlanmamış bir pano da "güzel ama kullanılmayan" bir araç olarak kalır.</p>
<p>Dönüşüm programlarının büyük kısmının hedefine ulaşamadığı yönetim literatüründe sık tekrarlanan bir tespittir. Bu konuda dolaşan kesin yüzdelerin (ör. "%70'i başarısız olur") metodolojik dayanağı tartışmalıdır; bu yüzden bir yönetim kurulu sunumunda bu rakamı kaynak göstermeden kullanmayın. Kesin olan şudur: başarısızlık analizlerinde teknik sorunlardan çok liderlik, benimsenme, süreç ve beceri sorunları öne çıkar.</p>

<h3>Tedarik zinciri ekiplerine özgü üç direnç</h3>
<p>Her fonksiyonun kendine özgü bir direnç profili vardır. Tedarik zincirinde üç direnç neredeyse her şirkette karşınıza çıkar:</p>
<ol>
  <li><strong>Deneyime dayalı karar alışkanlığı.</strong> "Ben bu bölgeyi on beş yıldır biliyorum, bayram öncesi Ege'de ne satılacağını model bana öğretemez." Bu cümlede küçümsenmemesi gereken gerçek bir bilgi vardır: promosyon takvimi, rakip hamlesi, bayi ilişkisi gibi modelin görmediği sinyaller. Sorun deneyim değil, deneyimin ölçülmemesidir.</li>
  <li><strong>Excel bağımlılığı.</strong> Excel'in gücü kontrol hissidir: formülü kendiniz yazar, satırı kendiniz değiştirirsiniz. YZ aracı bu kontrolü elinden alıyor gibi hissettirir. Sonuç, resmi sistemin yanında yaşayan "gölge tablolar"dır (shadow spreadsheets): planlamacı sistemden tahmini indirir, kendi dosyasında düzeltir, siparişi oradan verir.</li>
  <li><strong>İş güvencesi kaygısı.</strong> "Model planı yapıyorsa bana ne gerek var?" sorusu çoğu zaman yüksek sesle sorulmaz; toplantıda sessizlik, pasif itiraz veya veri paylaşmama olarak görünür. Modül 2'de gördüğünüz gibi çalışanın asıl korkusu çoğu zaman gözetim değil, işini kaybetmektir.</li>
</ol>
<p>Bu üçüne iki yapısal neden eklenir: <strong>ödül sistemi uyumsuzluğu</strong> (performans primleri yangın söndürmeyi ödüllendiriyorsa kimse yangını önleyen araca yatırım yapmaz) ve <strong>fonksiyonel silolar</strong> (satış, planlama ve satın alma farklı "doğru rakamlarla" çalışır).</p>

<div class="tbl-wrap"><table>
  <thead><tr><th>Direnç</th><th>Görünür belirti</th><th>Altta yatan neden</th><th>Liderin müdahalesi</th></tr></thead>
  <tbody>
    <tr><th>Deneyime dayalı karar</th><td>Yüksek elle düzeltme (override) oranı</td><td>Uzmanlığın değersizleşeceği hissi</td><td>Düzeltmeleri ölçün; katma değer yaratan düzeltmeyi görünür kılın ve ödüllendirin</td></tr>
    <tr><th>Excel bağımlılığı</th><td>Gölge tablolar, sistem dışı sipariş</td><td>Kontrol ve esneklik ihtiyacı</td><td>Araca düzeltme ve gerekçe alanı ekleyin; Excel'i yasaklamak yerine gereksiz kılın</td></tr>
    <tr><th>İş güvencesi kaygısı</th><td>Sessizlik, veri paylaşmama</td><td>Belirsizlik, iletişim eksikliği</td><td>Açılan zamanın nereye gideceğini somut anlatın; rol değişimini yazılı planlayın</td></tr>
    <tr><th>Ödül uyumsuzluğu</th><td>Kahramanlık kültürü, acil sevkiyat övgüsü</td><td>KPI'lar sonucu değil telaşı ölçüyor</td><td>Prim ve hedefleri OTIF, envanter devir hızı ve tahmin katma değerine bağlayın</td></tr>
  </tbody>
</table></div>

<h3>Deneyimi ölçmenin aracı: Tahmin Katma Değeri</h3>
<p>Deneyime dayalı direnci kırmanın en etkili yolu tartışmayı veriyle yapmaktır. <strong>Tahmin Katma Değeri</strong> (Forecast Value Added, FVA), tahmin sürecindeki her adımın (istatistiksel model, planlamacı düzeltmesi, satış ekibinin katkısı) hatayı azaltıp azaltmadığını ölçer. Amaç kimseyi suçlamak değil, emeğin değer yarattığı yere yönlendirilmesidir.</p>

<div class="callout ok"><h4>Sahadan örnek (temsili örnek)</h4>
<p>Gaziantep merkezli bir gıda üreticisinde 1.200 SKU için haftalık tahmin yapılıyor. YZ tabanlı model devreye alındıktan üç ay sonra planlamacıların tahminlerin %62'sini elle değiştirdiği görülüyor. FVA analizi şu tabloyu çıkarıyor:</p>
<ul>
  <li>Modelin tek başına MAPE'si %24; planlamacı düzeltmeleri sonrası %27. Yani düzeltmeler ortalamada hatayı <strong>3 puan artırıyor</strong>.</li>
  <li>Ancak promosyonlu 140 SKU'da düzeltmeler hatayı %38'den %31'e <strong>indiriyor</strong>: planlamacılar promosyon takviminin modele geç girdiğini biliyor.</li>
</ul>
<p>Karar: Düzeltme yalnızca gerekçe koduyla (promosyon, kayıp müşteri, kapasite vb.) yapılabilir; promosyon verisi modele iki hafta önce girilecek. Üç ay sonra düzeltme oranı %62'den %21'e iniyor, toplam MAPE %22'ye geriliyor ve güvenlik stoğu ortalama 4 gün azalıyor. Yıllık satılan malın maliyeti 1,8 milyar TL ise günlük maliyet yaklaşık 4,9 milyon TL'dir; 4 günlük azalma yaklaşık <strong>19,7 milyon TL</strong> işletme sermayesi serbest bırakır. Planlamacılar ise "modeli ezen" değil, "modelin göremediğini bilen" uzman olarak konumlanır.</p></div>

<div class="callout"><h4>Sık yapılan hatalar</h4><ul>
  <li>Direnci "değişime kapalı personel" diye etiketlemek; direnç çoğu zaman meşru bir kaygının veya kötü tasarlanmış bir iş akışının işaretidir.</li>
  <li>Excel'i bir genelgeyle yasaklamak; dosyalar yalnızca görünmez olur.</li>
  <li>Başarıyı yalnızca teknik metrikle raporlamak; benimsenme metriklerini (kullanım, düzeltme oranı, öneri kabul oranı) hiç ölçmemek.</li>
  <li>İş güvencesi sorusunu cevapsız bırakmak; boşluğu söylenti doldurur.</li>
</ul></div>

<div class="callout ok"><h4>Akılda kalacaklar</h4><ul>
  <li>İş değeri, teknik kalite, benimsenme ve sürece gömülmenin çarpımıdır; birinin sıfır olması hepsini sıfırlar.</li>
  <li>Tedarik zincirinde üç tipik direnç vardır: deneyime dayalı karar, Excel bağımlılığı ve iş güvencesi kaygısı.</li>
  <li>Deneyimi küçümsemeyin, ölçün: Tahmin Katma Değeri, değer yaratan insan katkısını görünür kılar.</li>
  <li>Ödül sistemi davranışı modelden daha çok belirler; KPI'ları dönüşümle hizalayın.</li>
</ul></div>
`
    },

    /* ---------------------------------------------------------------- 2 */
    {
      title: "%30 Kuralı ve Dijital Zihniyet",
      html: `
<p class="intro">Ekibinizin veri bilimci olmasına gerek yok, ama veri bilimciyle aynı masada oturup doğru soruyu sorabilmesi gerekiyor. %30 Kuralı, "ne kadar teknik bilgi yeterli?" sorusuna ölçülebilir bir cevap verir ve teknoloji korkusunu öğrenme hedefine dönüştürür.</p>

<h3>%30 Kuralı nedir?</h3>
<p>Paul Leonardi ve Tsedal Neeley, <em>The Digital Mindset</em> (Harvard Business Review Press, 2022) kitabında dijital yetkinliği bir yabancı dil öğrenme benzetmesiyle anlatır:</p>
<div class="quote">Bir dilde ana dili düzeyinde ustalık için yaklaşık 12.000 kelime bilmek gerekir. Ancak o dilde iş yapmak, toplantı yönetmek ve derdinizi akıcı şekilde anlatmak için bu kelimelerin yaklaşık %30'unu (3.500 civarı) bilmek yeterlidir.</div>
<p>Dijital dünyada da durum aynıdır. Tedarik zinciri profesyonelinin Python kodu yazmasına gerek yoktur. Verinin nereden doğduğunu, nasıl temizlendiğini, algoritmanın ne tür bir mantıkla tahmin ürettiğini, çıktının ne kadar güvenilir olduğunu ve bu çıktının hangi iş kararında kullanılacağını <strong>%30 derinlikte</strong> anlamak, teknik ekiplerle verimli iş birliği için yeterlidir. Buradaki %30 bir ölçüm birimi değil, bir eşik metaforudur: "akıcı konuşabilme" düzeyi.</p>

<h3>Dijital zihniyetin üç boyutu</h3>
<p>Leonardi ve Neeley dijital zihniyeti (digital mindset) üç yaklaşım üzerinden tanımlar: iş birliği, hesaplama ve değişim. Tedarik zinciri için anlamları şöyledir:</p>
<div class="tbl-wrap"><table>
  <thead><tr><th>Boyut</th><th>Özü</th><th>Tedarik zincirinde ne anlama gelir?</th><th>Eksikliğinin belirtisi</th></tr></thead>
  <tbody>
    <tr><th>İş birliği (collaboration)</th><td>Makinelerle ve dijital kanallarla birlikte çalışmak; dağınık ekiplerde dijital varlık</td><td>YZ önerisini bir "ekip arkadaşı" girdisi gibi değerlendirmek; tedarikçi portalı, kontrol kulesi ve sohbet botuyla iş akışı kurmak</td><td>"Sistem ne derse desin, ben bildiğimi yaparım" ya da tam tersi körü körüne kabul</td></tr>
    <tr><th>Hesaplama (computation)</th><td>Veri, istatistik ve algoritmaların mantığını kavramak</td><td>Tahmin hatasını, tahmin aralığını, örneklem ve korelasyon sınırlarını anlamak; panodaki sayının nereden geldiğini sorgulamak</td><td>"%95 doğruluk" iddiasını hangi düzeyde ölçüldüğünü sormadan kabul etmek</td></tr>
    <tr><th>Değişim (change)</th><td>Sürekli deney, yineleme ve dönüşümü olağan saymak</td><td>Küçük pilotlarla öğrenmek, başarısız deneyi bilgi olarak görmek, süreçleri çevik biçimde yeniden tasarlamak</td><td>Her yeni aracı "bir kerelik proje" sanmak; ilk aksaklıkta eskiye dönmek</td></tr>
  </tbody>
</table></div>

<h3>Tedarik zinciri profesyoneli için "%30 düzeyinde" ne bilinmeli?</h3>
<p>Aşağıdaki liste, bir planlama, satın alma veya lojistik yöneticisinin teknik ekiple akıcı konuşabilmesi için gereken asgari "kelime dağarcığıdır":</p>
<ol>
  <li><strong>Verinin doğduğu yer:</strong> ERP, WMS, TMS, EDI ve tedarikçi portalı verisinin hangi işlemde, kim tarafından üretildiği; ana veri ile işlem verisi farkı.</li>
  <li><strong>Veri kalitesi boyutları:</strong> eksiksizlik, doğruluk, güncellik, tutarlılık. Örneğin tedarik süresi alanının ERP'de en son ne zaman güncellendiği.</li>
  <li><strong>Temel istatistik:</strong> ortalama ile medyan farkı, standart sapma, dağılım, aykırı değer; korelasyonun nedensellik olmadığı.</li>
  <li><strong>Tahmin hatası ölçüleri:</strong> MAPE, ağırlıklı MAPE (WMAPE) ve sapma (bias); hangi toplulaştırma düzeyinde (SKU-depo-hafta mı, kategori-ay mı) ölçüldüğü.</li>
  <li><strong>Tahmin aralığı:</strong> tek bir rakam yerine olasılık aralığı ile çalışmak ve bunu güvenlik stoğu kararına bağlamak.</li>
  <li><strong>Problem türleri:</strong> sınıflandırma (tedarikçi gecikecek mi?), regresyon (kaç adet satılacak?), optimizasyon (rota, yükleme planı) ve üretken YZ (metin, özet) arasındaki fark.</li>
  <li><strong>Eğitim ve test ayrımı:</strong> modelin görmediği veriyle sınanması; aşırı öğrenme (overfitting) riski.</li>
  <li><strong>Model kayması:</strong> pazar koşulları değiştiğinde modelin neden bozulduğu ve izleme ihtiyacı (Modül 6).</li>
  <li><strong>Maliyet asimetrisi:</strong> stoksuz kalmanın maliyeti ile fazla stoğun maliyetinin farklı olduğu; modelin hangi hatayı daha çok cezalandıracak şekilde kurulduğu.</li>
  <li><strong>Deney tasarımı:</strong> kontrol grubu, A/B testi, önce-sonra karşılaştırmasının tuzakları (mevsimsellik).</li>
  <li><strong>Üretken YZ sınırları:</strong> halüsinasyon, RAG ve veri gizliliği (Modül 4).</li>
  <li><strong>Entegrasyon mantığı:</strong> API'nin ne olduğu, gerçek zamanlı ve toplu (batch) veri akışı farkı.</li>
</ol>
<p><strong>Bilmeniz gerekmeyenler:</strong> kod yazmak, model mimarisi seçmek, hiperparametre ayarlamak. Bunlar uzmanın işidir; sizin işiniz doğru soruyu sorup cevabı iş kararına çevirmektir.</p>

<h3>Kendi seviyenizi değerlendirin</h3>
<div class="tbl-wrap"><table>
  <thead><tr><th>Seviye</th><th>Tanım</th><th>Örnek davranış</th></tr></thead>
  <tbody>
    <tr><th>1 – Farkında</th><td>Kavramı duymuş, tanımını biliyor</td><td>"MAPE bir hata ölçüsüdür" diyebilir</td></tr>
    <tr><th>2 – Konuşabilir</th><td>Kavramı iş bağlamında yorumlayabiliyor</td><td>"MAPE düşük ama sapma pozitif; sistematik fazla tahmin var, stok şişer" diyebilir</td></tr>
    <tr><th>3 – Yönlendirebilir</th><td>Kavramı karar ve hedefe çevirebiliyor</td><td>"A sınıfı SKU'larda WMAPE hedefimiz %15, sapma ±%3; bunu aşan haftalarda kök neden toplantısı yapacağız" diyebilir</td></tr>
  </tbody>
</table></div>
<p>%30 hedefi, yukarıdaki listede çoğu maddede 2. seviyeye, kendi alanınızdaki maddelerde 3. seviyeye ulaşmaktır.</p>

<div class="callout ok"><h4>Sahadan örnek (temsili örnek)</h4>
<p>İzmir'de beyaz eşya yedek parçası ihraç eden bir şirkette bir sağlayıcı "tahmin doğruluğumuz %95" diyor. %30 düzeyinde bilgi sahibi tedarik zinciri direktörü üç soru soruyor: Hangi düzeyde? Hangi dönemde? Hangi ölçüyle? Cevaplar şöyle çıkıyor: %95, <strong>toplam şirket – aylık</strong> düzeyde ve 1 − MAPE olarak hesaplanmış. Şirketin karar verdiği <strong>SKU – depo – hafta</strong> düzeyinde aynı modelin doğruluğu %68. Toplulaştırma hataları birbirini götürdüğü için üst düzeyde doğruluk her zaman daha yüksek görünür. Direktör, sözleşmeye SKU-depo-hafta düzeyinde WMAPE ve sapma hedefi yazdırıyor; 4.000 aktif parçanın yalnızca 600'ünün cironun %80'ini oluşturduğunu bildiği için hedefi A sınıfı parçalarda daha sıkı koyuyor.</p></div>

<div class="callout"><h4>Liderin soruları</h4><ul>
  <li>Ekibimde "panodaki bu sayı nereden geliyor?" sorusunu cevaplayabilen kaç kişi var?</li>
  <li>Bir sağlayıcının doğruluk iddiasını hangi düzey ve ölçüyle sorguladık?</li>
  <li>Toplantılarımızda tahmin tek rakam olarak mı, aralık olarak mı konuşuluyor?</li>
  <li>Ben kendi seviyemi yukarıdaki tabloya göre dürüstçe değerlendirdim mi?</li>
</ul></div>

<div class="callout ok"><h4>Akılda kalacaklar</h4><ul>
  <li>%30 Kuralı: teknik ekiple akıcı iş birliği için uzman derinliği değil, kavramsal akıcılık yeterlidir.</li>
  <li>Dijital zihniyetin üç boyutu iş birliği, hesaplama ve değişimdir; üçü birlikte gelişmelidir.</li>
  <li>Somut bir "kelime listesi" ve 3 seviyeli bir ölçek, belirsiz "dijitalleşelim" çağrısını ölçülebilir hedefe çevirir.</li>
  <li>En hızlı kazanılan yetkinlik doğru soruyu sormaktır: hangi düzey, hangi dönem, hangi ölçü?</li>
</ul></div>
`
    },

    /* ---------------------------------------------------------------- 3 */
    {
      title: "Yetkinlik Haritası ve Rol Bazlı Öğrenme Patikaları",
      html: `
<p class="intro">"Herkes bu YZ kursunu alsın" yaklaşımı genellikle bütçeyi tüketir ama davranışı değiştirmez. Depo şefinin ihtiyacı ile S&amp;OP direktörünün ihtiyacı farklıdır. Öğrenmeyi role, işe ve ölçülebilir uygulamaya bağladığınızda eğitim maliyet kalemi olmaktan çıkıp yatırıma dönüşür.</p>

<h3>Adım 1: Yetkinlik haritası</h3>
<p>Yetkinlik haritası, satırlarda rolleri, sütunlarda yetkinlikleri ve hücrelerde hedef seviyeyi (önceki bölümdeki 1–3 ölçeği) gösteren bir tablodur. Haritanın değeri, mevcut seviye ile hedef seviye arasındaki açığı görünür kılmasıdır.</p>
<div class="tbl-wrap"><table>
  <thead><tr><th>Yetkinlik</th><th>Planlamacı</th><th>Satın almacı</th><th>Depo yöneticisi</th><th>Direktör</th></tr></thead>
  <tbody>
    <tr><th>Veri kalitesi ve ana veri</th><td>3</td><td>3</td><td>3</td><td>2</td></tr>
    <tr><th>Tahmin hatası ve belirsizlik</th><td>3</td><td>2</td><td>1</td><td>2</td></tr>
    <tr><th>Üretken YZ ile verimli çalışma</th><td>2</td><td>3</td><td>2</td><td>2</td></tr>
    <tr><th>Optimizasyon mantığı (rota, yerleşim, yükleme)</th><td>1</td><td>1</td><td>3</td><td>1</td></tr>
    <tr><th>Deney tasarımı ve pilot ölçümü</th><td>2</td><td>2</td><td>2</td><td>3</td></tr>
    <tr><th>YZ yatırım kararı ve yönetişim</th><td>1</td><td>2</td><td>1</td><td>3</td></tr>
  </tbody>
</table></div>
<p class="muted">Hedef seviyeler temsilidir; kendi süreçlerinize ve YZ portföyünüze göre uyarlayın.</p>

<h3>Adım 2: Rol bazlı öğrenme patikaları</h3>
<p>Öğrenme patikası (learning path), bir rol için seçilmiş içeriklerin, uygulama görevlerinin ve ölçüm noktalarının sıralı bir dizisidir. İnternetteki binlerce rastgele kurs içinde çalışanı boğmak yerine, kendi süreçlerinize hitap eden kürate edilmiş bir liste sunar.</p>
<div class="tbl-wrap"><table>
  <thead><tr><th>Rol</th><th>Odak</th><th>Uygulama görevi (kendi verisiyle)</th><th>Süre</th></tr></thead>
  <tbody>
    <tr><th>Talep planlamacı</th><td>Tahmin hatası, FVA, tahmin aralığı, model kayması</td><td>Son iki çeyreğin tahmin hatalarını SKU sınıfına göre analiz edip üç kök neden sunmak</td><td>6 hafta, haftada 3 saat</td></tr>
    <tr><th>Satın almacı</th><td>Üretken YZ ile sözleşme ve teklif analizi, tedarikçi risk sinyalleri, harcama sınıflandırma</td><td>Bir kategori için teklif karşılaştırmasını kurumsal GenAI aracıyla hazırlayıp sonucu elle doğrulamak</td><td>4 hafta, haftada 3 saat</td></tr>
    <tr><th>Depo yöneticisi</th><td>Yerleşim (slotting) ve toplama rotası optimizasyonu, görüntü işleme, iş gücü planlama</td><td>ABC/XYZ analiziyle hızlı dönen 200 ürünün yerleşimini yeniden önermek ve toplama mesafesi kazancını hesaplamak</td><td>5 hafta, haftada 3 saat</td></tr>
    <tr><th>Direktör</th><td>Portföy önceliklendirme, ROI ve dengeli puan kartı, yönetişim, değişim liderliği</td><td>Bir YZ fikrini değer-karmaşıklık matrisinde konumlayıp yönetim kuruluna tek sayfalık karar notu yazmak</td><td>4 hafta, haftada 2 saat</td></tr>
  </tbody>
</table></div>

<h3>Adım 3: Öğrenme şampiyonları ve öğrenme maratonları</h3>
<p><strong>Öğrenme şampiyonları</strong>, her ekipten seçilen meraklı ve güvenilir çalışanlardır. Görevleri içerik listesini güncel tutmak, meslektaşlarının sorularını toplamak, haftalık kısa paylaşım oturumları yapmak ve öğrenmeyi gerçek işe bağlamaktır. Seçimde unvana değil, ekip içindeki itibara bakın. Şampiyonun çalışma zamanının yaklaşık %10–20'sini bu role açın; aksi halde rol "ek yük"e dönüşür ve tükenme yaşanır.</p>
<p><strong>Öğrenme maratonları</strong>, 2–4 haftalık odaklanmış öğrenme kampanyalarıdır. İyi tasarlanmış bir maratonun bileşenleri:</p>
<ul>
  <li>Günde 30–45 dakikalık kısa içerik ve haftalık bir canlı uygulama oturumu.</li>
  <li>Ekip olarak çözülen ve kendi verinize dayanan bir görev (ör. "tahmin hatası en yüksek 20 SKU'nun kök nedenini bulun").</li>
  <li>Kapanışta kısa sunumlar ve tanınırlık: yöneticinin teşekkürü, sertifika sponsorluğu, eğitim bütçesi.</li>
  <li>Bireysel puan sıralamasında dikkat: sıralama rekabeti artırır ama düşük başlayanları caydırabilir; gelişimi ve uygulamayı ödüllendirin.</li>
</ul>

<h3>Adım 4: Ölçme – eğitimin işe yansıdığını nasıl bilirsiniz?</h3>
<p>Eğitim etkisini ölçmek için yaygın kullanılan çerçeve <strong>Kirkpatrick'in dört seviyeli modelidir</strong>: tepki, öğrenme, davranış ve sonuç. Çoğu şirket yalnızca ilk seviyeyi ("eğitim nasıldı?" anketi) ölçer. Tedarik zinciri için önerilen ölçüm seti:</p>
<div class="tbl-wrap"><table>
  <thead><tr><th>Seviye</th><th>Ne ölçülür?</th><th>Nasıl ve ne zaman?</th></tr></thead>
  <tbody>
    <tr><th>1. Tepki</th><td>İçeriğin işe uygunluğu</td><td>Oturum sonu 3 soruluk anket</td></tr>
    <tr><th>2. Öğrenme</th><td>Bilgi artışı</td><td>Aynı vaka tabanlı ön test ve son test</td></tr>
    <tr><th>3. Davranış (uygulamaya geçiş)</th><td>Öğrenilenin işte kullanılması</td><td>30/60/90. günlerde araç kullanım verisi, gerekçeli düzeltme oranı, üretilen analiz sayısı, yönetici gözlemi</td></tr>
    <tr><th>4. Sonuç</th><td>İş metriklerine etki</td><td>Tahmin hatası, OTIF, envanter devir hızı, iş saati kazancı; mümkünse eğitim almayan bir kontrol grubuyla karşılaştırma</td></tr>
  </tbody>
</table></div>

<div class="callout ok"><h4>Sahadan örnek (temsili örnek)</h4>
<p>Kocaeli'deki bir kimyasal distribütörü 40 kişilik tedarik zinciri ekibi için rol bazlı patikalar kuruyor. Vaka tabanlı ön test ortalaması 100 üzerinden 42, son test ortalaması 71. Asıl ölçüm 60. günde yapılıyor: 18 planlamacının 14'ü haftalık tahmin incelemesini yeni araçta yapıyor ve Excel'de konsolidasyon için harcanan süre kişi başı haftada ortalama 3 saat azalıyor.</p>
<p>Hesap: 18 kişi × 3 saat × 46 çalışma haftası = 2.484 saat. Tam yüklü saatlik maliyet 650 TL ise yıllık kazanç yaklaşık <strong>1,6 milyon TL</strong>. Programın içerik, şampiyon zamanı ve dış eğitmen dahil maliyeti 600 bin TL. Üstelik açılan zaman, istisna yönetimine ve tedarikçi görüşmelerine yönlendiriliyor; bu etkinin OTIF'e yansıması bir sonraki çeyrekte ölçülecek.</p></div>

<div class="callout"><h4>Sık yapılan hatalar</h4><ul>
  <li>Herkese aynı içeriği vermek; depo ekibi tahmin istatistiğinde, planlamacı yerleşim optimizasyonunda kaybolur.</li>
  <li>Başarıyı katılım sayısı ve memnuniyet anketiyle ölçmek; davranış ve sonuç seviyesini hiç ölçmemek.</li>
  <li>Eğitimi gerçek veriden kopuk, genel örneklerle yapmak.</li>
  <li>Patikayı bir kez tasarlayıp güncellememek; araçlar ve ihtiyaçlar her çeyrek değişir.</li>
</ul></div>

<div class="callout ok"><h4>Akılda kalacaklar</h4><ul>
  <li>Yetkinlik haritası rol, yetkinlik ve hedef seviyeyi tek tabloda gösterir ve açığı görünür kılar.</li>
  <li>Öğrenme patikaları role özel, kürate edilmiş ve kendi verinizle yapılan bir uygulama göreviyle biter.</li>
  <li>Şampiyonlara zaman açın; maratonlarda gelişimi ve uygulamayı ödüllendirin.</li>
  <li>Ölçümü Kirkpatrick'in davranış ve sonuç seviyelerine kadar götürün: ön test, son test ve 30/60/90. gün kontrolü.</li>
</ul></div>
`
    },

    /* ---------------------------------------------------------------- 4 */
    {
      title: "Değişim Yönetimi: ADKAR ve Kotter'ın 8 Adımı",
      html: `
<p class="intro">YZ dönüşümünü bir BT projesi olarak değil, bir değişim yönetimi programı olarak ele alın. Teknoloji kurulduktan sonra asıl iş başlar: insanların çalışma biçiminin değişmesi. İki yerleşik çerçeve bu işi sistematik hale getirir: bireyin değişimini anlatan ADKAR ve kurumun değişimini anlatan Kotter'ın 8 adımı.</p>

<h3>ADKAR: Bireysel değişimin beş basamağı</h3>
<p>Prosci'nin kurucusu Jeff Hiatt tarafından geliştirilen <strong>ADKAR</strong> modeli, bir kişinin değişimi benimsemesi için sırayla geçmesi gereken beş basamağı tanımlar. Temel fikir şudur: değişim kurumsal düzeyde ilan edilir ama birey birey gerçekleşir. Bir basamak eksikse sonrakine yatırım boşa gider.</p>
<div class="tbl-wrap"><table>
  <thead><tr><th>Basamak</th><th>Anlamı</th><th>YZ tahmin projesinde planlamacı için soru</th><th>Tipik müdahale</th></tr></thead>
  <tbody>
    <tr><th>Farkındalık (Awareness)</th><td>Değişimin neden gerektiğini anlamak</td><td>"Mevcut yöntemle tahmin hatamız ve stok maliyetimiz ne?"</td><td>Sponsorun veriye dayalı "neden şimdi" konuşması</td></tr>
    <tr><th>İstek (Desire)</th><td>Değişime katılmayı istemek</td><td>"Bu benim işimi nasıl kolaylaştırır, primimi nasıl etkiler?"</td><td>"Benim için ne var?" cevabı, ödül ve hedeflerin uyumu, yöneticinin birebir görüşmesi</td></tr>
    <tr><th>Bilgi (Knowledge)</th><td>Nasıl değişileceğini bilmek</td><td>"Aracı nasıl kullanırım, ne zaman düzeltme yaparım?"</td><td>Rol bazlı eğitim, kısa videolar, şampiyon desteği</td></tr>
    <tr><th>Yetenek (Ability)</th><td>Bilgiyi işte uygulayabilmek</td><td>"Gerçek haftalık döngüde, baskı altında yapabiliyor muyum?"</td><td>Gölge çalışma (eski ve yeni süreci paralel yürütme), birebir koçluk, zaman tanıma</td></tr>
    <tr><th>Pekiştirme (Reinforcement)</th><td>Değişimi kalıcı kılmak</td><td>"Eskiye dönmemem için ne beni destekliyor?"</td><td>Başarıyı görünür kılma, KPI ve primlere bağlama, eski dosyaları emekliye ayırma</td></tr>
  </tbody>
</table></div>
<p>ADKAR'ın pratik gücü teşhistir: Ekipten her basamak için 1–5 arası puan toplarsınız. Puanı 3'ün altında kalan <strong>ilk</strong> basamak "engel noktası"dır (barrier point); müdahaleyi oraya yoğunlaştırırsınız. İstek düşükken eğitim (Bilgi) vermek, kapalı bir kapıya anahtar çoğaltmaktır.</p>

<h3>Kotter'ın 8 adımı: Kurumsal değişimin yol haritası</h3>
<p>John Kotter'ın <em>Leading Change</em> (1996) kitabında tanımladığı 8 adım, kurum ölçeğinde değişimin sırasını verir. Kotter sonraki çalışmalarında bu adımları daha eşzamanlı ve sürekli bir yapıya uyarlamıştır; aşağıdaki sıralama klasik versiyondur.</p>
<div class="tbl-wrap"><table>
  <thead><tr><th>Adım</th><th>YZ destekli planlama programına uyarlama</th></tr></thead>
  <tbody>
    <tr><th>1. Aciliyet duygusu yaratın</th><td>Hareketsizlik maliyetini (Modül 5) TL olarak gösterin: fazla stok, kayıp satış, acil navlun.</td></tr>
    <tr><th>2. Yönlendirici koalisyon kurun</th><td>Tedarik zinciri, satış, finans ve BT'den karar yetkisi olan 5–7 kişilik bir yürütme grubu.</td></tr>
    <tr><th>3. Vizyon ve strateji geliştirin</th><td>Tek cümlelik vizyon: "Planlamacılar veri toplamaya değil, istisna yönetmeye ve karar vermeye zaman ayıracak."</td></tr>
    <tr><th>4. Vizyonu iletin</th><td>Her kademeye kendi diliyle: yönetim kuruluna işletme sermayesi, planlamacıya Excel yükü, depoya daha öngörülebilir dalga planı.</td></tr>
    <tr><th>5. Engelleri kaldırın, geniş katılımı güçlendirin</th><td>Veri erişimi, çelişkili KPI'lar, eski onay akışları; şampiyonlara karar yetkisi.</td></tr>
    <tr><th>6. Kısa vadeli kazanımlar yaratın</th><td>90 gün içinde ölçülebilir bir sonuç: tek kategoride hata ve stok düşüşü.</td></tr>
    <tr><th>7. Kazanımları pekiştirip değişimi sürdürün</th><td>İlk başarıdan sonra kapsamı genişletin; zafer ilanını erken yapmayın.</td></tr>
    <tr><th>8. Değişimi kültüre yerleştirin</th><td>İşe alım, terfi ve performans ölçütlerine veriye dayalı karar davranışını ekleyin.</td></tr>
  </tbody>
</table></div>
<p><strong>İkisini birlikte kullanın:</strong> Kotter'ın adımları programın takvimini, ADKAR ise her paydaş grubunun nerede takıldığını gösterir. Örneğin Kotter'ın 4. adımında iletişim yaparken ADKAR'ın Farkındalık ve İstek basamaklarını hedeflersiniz.</p>

<h3>Paydaş haritası ve iletişim planı</h3>
<p>Paydaş haritası, her grubu <strong>etki</strong> (projeyi etkileme gücü) ve <strong>etkilenme</strong> (değişimin onun işini ne kadar değiştirdiği) eksenlerinde konumlar. Yüksek etki ve yüksek etkilenme grubu (ör. kıdemli planlamacılar, depo vardiya şefleri) yakından yönetilmeli, tasarıma dahil edilmelidir.</p>
<div class="tbl-wrap"><table>
  <thead><tr><th>Kitle</th><th>Ana mesaj</th><th>Kanal</th><th>Sıklık</th><th>Sorumlu</th></tr></thead>
  <tbody>
    <tr><th>Yönetim kurulu / CFO</th><td>İşletme sermayesi ve hizmet seviyesi etkisi</td><td>Dengeli puan kartı özeti</td><td>Aylık</td><td>Sponsor</td></tr>
    <tr><th>Planlamacılar</th><td>Ne değişiyor, ne değişmiyor, rolünüz nasıl gelişiyor</td><td>Ekip toplantısı, birebir görüşme, demo</td><td>Haftalık</td><td>Ürün sahibi ve şampiyon</td></tr>
    <tr><th>Satış ekibi</th><td>Promosyon ve müşteri bilgisinin modele nasıl gireceği</td><td>S&amp;OP toplantısı</td><td>Aylık</td><td>Talep planlama müdürü</td></tr>
    <tr><th>Depo ve saha çalışanları</th><td>İş akışı, güvenlik, prim ve vardiya etkisi</td><td>Vardiya başı brifingi, pano</td><td>Değişiklik öncesi ve sonrası</td><td>Depo müdürü</td></tr>
    <tr><th>Çalışan temsilcileri</th><td>Kapsam, veri kullanımı, iş tanımı etkisi</td><td>Resmi bilgilendirme toplantısı</td><td>Proje başında ve kilometre taşlarında</td><td>İK ve sponsor</td></tr>
  </tbody>
</table></div>

<h3>Çalışan temsilcisi ve sendika boyutu</h3>
<p>Sendikalı işyerlerinde veya çalışan temsilcisi bulunan yapılarda, iş tanımını, vardiya düzenini, performans ölçümünü ya da prim sistemini etkileyen YZ uygulamalarını erken aşamada paylaşmak hem güven hem hukuki uyum açısından önemlidir. Toplu iş sözleşmesi hükümleri, iş hukuku ve çalışan verisinin işlenmesine ilişkin KVKK yükümlülükleri bu kararları etkileyebilir. Bu yüzden İK ve hukuk birimiyle birlikte hareket edin ve güncel mevzuatı resmi kaynaklardan teyit edin. İlke basittir: çalışanlar değişimi basından ya da söylentiden değil, sizden öğrenmelidir.</p>

<div class="callout ok"><h4>Sahadan örnek (temsili örnek)</h4>
<p>Manisa'daki bir dağıtım merkezinde YZ destekli yerleşim ve toplama rotası sistemi devreye alınıyor. Pilot sonrası 60 toplayıcıya ADKAR anketi uygulanıyor; ortalamalar: Farkındalık 4,1 – İstek 2,3 – Bilgi 3,0 – Yetenek 2,8 – Pekiştirme 2,0. Engel noktası İstek. Görüşmeler nedeni ortaya çıkarıyor: prim sistemi toplanan satır sayısına bağlı ve yeni rotalar ilk haftalarda tempoyu düşürüyor. Yönetim, geçiş döneminde 6 hafta boyunca primi önceki 3 ayın ortalamasıyla güvence altına alıyor ve prim formülünü satır başı yürüme mesafesi ile hata oranını da içerecek şekilde yeniden tasarlıyor. Sekiz hafta sonra İstek puanı 3,7'ye çıkıyor; toplama mesafesi %18, hatalı toplama %35 azalıyor.</p></div>

<div class="callout"><h4>Liderin soruları</h4><ul>
  <li>Ekibimin ADKAR engel noktası nerede ve müdahalemiz oraya mı odaklanıyor?</li>
  <li>Prim ve KPI sistemimiz yeni davranışı mı, eskisini mi ödüllendiriyor?</li>
  <li>Çalışan temsilcileri değişimi bizden mi, koridordan mı duydu?</li>
  <li>İlk kısa vadeli kazanımı kimin dilinde ve hangi rakamla anlatacağız?</li>
</ul></div>

<div class="callout ok"><h4>Akılda kalacaklar</h4><ul>
  <li>ADKAR bireyin, Kotter kurumun değişimini anlatır; ikisini birlikte kullanın.</li>
  <li>ADKAR'da ilk zayıf basamak engel noktasıdır; müdahaleyi oraya yoğunlaştırın.</li>
  <li>Paydaş haritası ve kitleye özel iletişim planı, tek tip duyurudan çok daha etkilidir.</li>
  <li>Çalışan temsilcilerini erken dahil edin; İK ve hukukla birlikte hareket edin.</li>
</ul></div>
`
    },

    /* ---------------------------------------------------------------- 5 */
    {
      title: "Organizasyon Modeli: YZ Mükemmeliyet Merkezi ve Roller",
      html: `
<p class="intro">Pilotlar bireysel kahramanlarla başarılır; ölçeklenme ise organizasyon tasarımı ister. Kimin standart koyduğu, kimin önceliklendirdiği ve kimin sonuçtan sorumlu olduğu yazılı değilse, ikinci ve üçüncü YZ projesi ilkinin hatalarını tekrar eder.</p>

<h3>YZ mükemmeliyet merkezi (CoE) ne yapar?</h3>
<p><strong>YZ mükemmeliyet merkezi</strong> (AI Center of Excellence, CoE), şirket genelinde YZ çalışmaları için standartları, platformu, yetenek havuzunu ve yönetişimi sağlayan küçük, uzman bir ekiptir. Beş temel işlevi vardır:</p>
<ol>
  <li><strong>Portföy yönetimi:</strong> fikirlerin değer-karmaşıklık matrisiyle puanlanması (Modül 5) ve yatırım önceliği.</li>
  <li><strong>Standartlar ve yönetişim:</strong> model geliştirme, test, izleme, sorumlu YZ ve veri gizliliği kuralları.</li>
  <li><strong>Ortak platform:</strong> veri altyapısı, araç seçimi, tekrar kullanılabilir bileşenler.</li>
  <li><strong>Yetenek:</strong> veri bilimci ve mühendislik kapasitesi, iş birimlerine eğitim ve öğrenme patikaları.</li>
  <li><strong>Bilgi paylaşımı:</strong> başarılı ve başarısız projelerden öğrenilenlerin yayılması.</li>
</ol>

<h3>Üç organizasyon modeli</h3>
<div class="tbl-wrap"><table>
  <thead><tr><th>Model</th><th>Yapı</th><th>Güçlü yönü</th><th>Riski</th><th>Ne zaman uygun?</th></tr></thead>
  <tbody>
    <tr><th>Merkezi</th><td>Tüm YZ uzmanları tek ekipte; iş birimleri talep eder</td><td>Standart, kalite, kıt yeteneğin verimli kullanımı</td><td>Darboğaz; iş bilgisinden kopukluk; "fildişi kule"</td><td>YZ yolculuğunun başında, az sayıda uzmanla</td></tr>
    <tr><th>Merkeziyetsiz (dağıtık)</th><td>Her iş biriminin kendi ekibi</td><td>Hız, iş yakınlığı</td><td>Mükerrer yatırım, tutarsız standartlar, veri siloları</td><td>Çok farklı iş kollarına sahip holdinglerde, olgun birimlerde</td></tr>
    <tr><th>Federe (hub-and-spoke)</th><td>Merkezde küçük CoE (göbek), iş birimlerinde gömülü uzmanlar ve çevirmenler (kollar)</td><td>Standart ile hız dengesi; iş bilgisi ve teknik derinlik birlikte</td><td>Çift raporlama karmaşası; rol tanımı belirsizse çatışma</td><td>Birden fazla başarılı pilottan sonra ölçeklenme aşamasında</td></tr>
  </tbody>
</table></div>
<p>Tipik evrim, merkezi bir modelle başlayıp ölçeklenme aşamasında federe modele geçmektir. Model seçimi kalıcı değildir; YZ olgunluğunuz arttıkça yeniden değerlendirin.</p>

<h3>Dönüşümü taşıyan roller</h3>
<div class="tbl-wrap"><table>
  <thead><tr><th>Rol</th><th>Sorumluluğu</th><th>Tipik olarak nereden gelir?</th></tr></thead>
  <tbody>
    <tr><th>Üst yönetim sponsoru</th><td>Bütçe, öncelik, engel kaldırma; programı yönetim kurulunda savunma</td><td>COO, tedarik zinciri başkan yardımcısı</td></tr>
    <tr><th>Ürün sahibi (product owner)</th><td>İş tarafında önceliklendirme, kabul kriterleri, "bu çıktı işimize yarıyor mu?" kararı; sonuç sorumluluğu</td><td>Süreci bilen orta-üst kademe yönetici (ör. talep planlama müdürü)</td></tr>
    <tr><th>Analitik çevirmen (analytics translator)</th><td>İş problemini analitik probleme, model çıktısını iş kararına çevirme; kullanım senaryosunu tanımlama</td><td>%30 Kuralı'nın üst seviyesine ulaşmış iş uzmanı</td></tr>
    <tr><th>YZ şampiyonu (AI champion)</th><td>Meslektaşlarına aracı gösterme, soru ve geri bildirim toplama, benimsenmeyi hızlandırma; yetkisi değil güvenilirliği vardır</td><td>Ekip içinden gönüllü, itibarlı çalışan</td></tr>
    <tr><th>Veri sorumlusu (data steward)</th><td>Kendi alanındaki verinin tanımı, kalitesi ve güncelliği (Modül 6)</td><td>İş birimi uzmanı (ör. satın almada tedarikçi ana verisi)</td></tr>
    <tr><th>Veri bilimci / ML mühendisi</th><td>Model geliştirme, devreye alma ve izleme</td><td>CoE veya dış iş ortağı</td></tr>
  </tbody>
</table></div>
<p><strong>Analitik çevirmen</strong> rolü, McKinsey'in yayınlarıyla yaygınlaşmış bir kavramdır ve çoğu şirkette ayrı bir unvan değil, bir yetkinlik setidir. Küçük şirketlerde ürün sahibi ve çevirmen aynı kişi olabilir. Önemli olan sorumlulukların isim isim yazılmasıdır.</p>

<h3>RACI ile sorumlulukları netleştirmek</h3>
<p><strong>RACI matrisi</strong>, her faaliyet için kimin işi yaptığını (Responsible – Sorumlu), kimin nihai hesap verdiğini (Accountable – Onaylayan), kime danışıldığını (Consulted – Danışılan) ve kimin bilgilendirildiğini (Informed – Bilgilendirilen) gösterir. Altın kural: her satırda yalnızca bir A olur.</p>
<div class="tbl-wrap"><table>
  <thead><tr><th>Faaliyet</th><th>Sponsor</th><th>Ürün sahibi</th><th>Analitik çevirmen</th><th>Veri sorumlusu</th><th>Veri bilimci</th><th>YZ şampiyonu</th></tr></thead>
  <tbody>
    <tr><th>Kullanım senaryosu ve başarı kriterleri</th><td>C</td><td>A</td><td>R</td><td>C</td><td>C</td><td>C</td></tr>
    <tr><th>Veri hazırlığı ve kalite</th><td>I</td><td>C</td><td>C</td><td>A</td><td>R</td><td>I</td></tr>
    <tr><th>Model geliştirme ve test</th><td>I</td><td>C</td><td>C</td><td>C</td><td>A/R</td><td>I</td></tr>
    <tr><th>Kullanıcı kabul testi</th><td>I</td><td>A</td><td>R</td><td>C</td><td>C</td><td>R</td></tr>
    <tr><th>Ekip eğitimi ve benimsenme</th><td>I</td><td>A</td><td>C</td><td>I</td><td>I</td><td>R</td></tr>
    <tr><th>Ölçeklendirme yatırım kararı</th><td>A</td><td>R</td><td>C</td><td>I</td><td>C</td><td>I</td></tr>
  </tbody>
</table></div>

<div class="callout ok"><h4>Sahadan örnek (temsili örnek)</h4>
<p>Denizli'de yaklaşık 2.500 çalışanlı, AB pazarına ev tekstili ihraç eden bir şirket iki başarılı pilottan (talep tahmini ve navlun fatura denetimi) sonra ölçeklenme kararı alıyor. Merkezde 6 kişilik bir CoE kuruluyor: CoE lideri, iki veri bilimci, bir veri mühendisi, bir MLOps uzmanı ve bir sorumlu YZ/uyum uzmanı. Planlama, satın alma ve lojistikte birer analitik çevirmen atanıyor; her biri zamanının yarısını bu role ayırıyor. CoE'nin yıllık maliyeti yaklaşık 18 milyon TL olarak bütçeleniyor. Portföydeki beş projenin dengeli puan kartında öngörülen yıllık etkisi 55 milyon TL; yönetim kurulu CoE'yi bu etkinin her çeyrek ölçülmesi şartıyla onaylıyor. İlk yılda iki proje durduruluyor; bu da CoE'nin başarısı sayılıyor, çünkü kaynak daha değerli projelere aktarılıyor.</p></div>

<div class="callout"><h4>Sık yapılan hatalar</h4><ul>
  <li>Dönüşümü tamamen BT'ye veya bir danışmanlık firmasına devretmek; iş tarafında sahiplik oluşmaz.</li>
  <li>Bir satırda birden fazla "A" yazmak; ilk sorunda herkes topu başkasına atar.</li>
  <li>Şampiyon ve çevirmen rollerini iş yükü azaltılmadan "ek görev" olarak vermek.</li>
  <li>CoE'yi bir maliyet merkezi olarak kurup değerini ölçmemek; ilk bütçe kesintisinde ilk kapanan birim olur.</li>
</ul></div>

<div class="callout ok"><h4>Akılda kalacaklar</h4><ul>
  <li>CoE portföy, standart, platform, yetenek ve bilgi paylaşımından sorumludur.</li>
  <li>Merkezi modelle başlamak, ölçeklenmede federe (hub-and-spoke) modele geçmek yaygın bir evrimdir.</li>
  <li>Analitik çevirmen, iş problemini analitik probleme ve çıktıyı karara çeviren kritik köprüdür.</li>
  <li>RACI'de her faaliyetin tek bir onaylayanı (A) olmalıdır; roller yazılı değilse yoktur.</li>
</ul></div>
`
    },

    /* ---------------------------------------------------------------- 6 */
    {
      title: "İnovasyonu Kurumsallaştırmak: Tasarım Sprinti, Hackathon ve Fikir Hunisi",
      html: `
<p class="intro">İnovasyon bir kerelik ilham değil, takvime yazılmış bir alışkanlıktır. Fikir üretmek kolaydır; zor olan, fikirleri hızlıca sınamak, çoğunu ucuza elemek ve kalanları sahibi, bütçesi ve başarı kriteri olan pilotlara taşımaktır.</p>

<h3>1. YZ tasarım sprinti</h3>
<p>Tasarım sprinti (Design Sprint), Google Ventures'ta Jake Knapp ve ekibinin geliştirdiği ve <em>Sprint</em> (2016) kitabıyla yaygınlaşan beş günlük bir yöntemdir. 5–7 kişilik, fonksiyonlar arası bir ekip normal işlerinden ayrılır ve tek bir kritik soruya odaklanır. Ekipte bir <strong>Karar Verici</strong> (Decider) ve bir <strong>Kolaylaştırıcı</strong> (Facilitator) bulunur. YZ projelerine uyarlarken bir "0. gün" eklemenizi öneririz: veri envanteri ve erişim kontrolü. Veri yoksa Perşembe günü gerçekçi bir prototip de olmaz.</p>
<div class="tbl-wrap"><table>
  <thead><tr><th>Gün</th><th>Klasik sprint adımı</th><th>YZ ve tedarik zinciri uyarlaması</th></tr></thead>
  <tbody>
    <tr><th>0. gün (hazırlık)</th><td>Ekip, mekân ve Karar Verici belirlenir</td><td>İlgili verinin (ör. 24 aylık sipariş, tedarik süresi, stok) çıkarılması, anonimleştirilmesi ve veri sözlüğünün hazırlanması</td></tr>
    <tr><th>Pazartesi – Haritala</th><td>Uzun vadeli hedef, sprint soruları, süreç haritası, uzman görüşmeleri, "Nasıl yapabiliriz?" (How Might We) notları, hedef noktanın seçimi</td><td>Uçtan uca süreç haritası (ör. sipariş girişinden sevkiyata); planlamacı, satın almacı ve depo şefiyle kısa görüşmeler; "Nasıl yapabiliriz de tedarikçi gecikmesini 10 gün önceden görebiliriz?"</td></tr>
    <tr><th>Salı – Eskizle</th><td>Yıldırım demoları (lightning demos), dört adımlı eskiz, Crazy 8s</td><td>Rakip ve diğer sektörlerden örnekler; her katılımcı kendi çözümünü bireysel olarak çizer: ekran, uyarı mesajı, karar akışı</td></tr>
    <tr><th>Çarşamba – Karar ver</th><td>Isı haritası oylaması, hızlı tartışma, Karar Verici'nin "süper oyu", hikâye panosu (storyboard)</td><td>Seçimde yapılabilirlik filtresi: veri var mı, karar döngüsü buna uygun mu? Kullanıcının bir haftalık iş akışının 10–15 karelik hikâye panosu</td></tr>
    <tr><th>Perşembe – Prototiple</th><td>Gerçekçi görünen "cephe" prototip</td><td>Gerçek veriyle basit bir model veya elle hazırlanmış çıktı ("Oz Büyücüsü" yaklaşımı: arka planda insan hesaplar, kullanıcı sistem çıktısı görür); tıklanabilir pano taslağı</td></tr>
    <tr><th>Cuma – Test et</th><td>Beş gerçek kullanıcıyla birebir görüşme; örüntülerin çıkarılması</td><td>Beş planlamacı veya depo şefiyle test: "Bu uyarıyı görseniz ne yapardınız?" Gün sonunda Karar Verici üç seçenekten birini seçer: pilota al, yeniden tasarla, durdur</td></tr>
  </tbody>
</table></div>
<p>Kısaltılmış (2–4 günlük) sürümler de kullanılır; ancak test gününü asla atlamayın. Sprintin çıktısı bir model değil, <strong>doğrulanmış ya da çürütülmüş bir varsayımdır</strong>.</p>

<h3>2. Tedarik zinciri hackathon'u</h3>
<p>Hackathon, 24 saat ile bir hafta arasında süren yoğun bir maratondur; farklı takımlar gerçek bir problem için dostça rekabet ederek çok sayıda fikir ve prototip üretir. Sprintten farkı: sprint tek bir probleme derinlemesine odaklanır, hackathon genişlik ve enerji yaratır. İyi bir hackathon dört tasarım kararına dayanır:</p>
<ol>
  <li><strong>Problem seçimi:</strong> Gerçek, ölçülebilir ve sponsoru olan 3–5 problem belirleyin (ör. "acil navlun harcamasını azaltmak", "iade nedenlerini sınıflandırmak"). Her problem için mevcut değer ve hedef metrik yazılı olsun.</li>
  <li><strong>Veri hazırlığı:</strong> Etkinlikten en az iki hafta önce anonimleştirilmiş veri setlerini, veri sözlüğünü ve güvenli bir çalışma ortamını (sandbox) hazırlayın. Kişisel veri içeren alanları KVKK açısından hukuk birimiyle gözden geçirin.</li>
  <li><strong>Takım yapısı:</strong> Her takımda en az bir iş uzmanı, bir veri/teknik kişi ve mümkünse bir son kullanıcı bulunsun.</li>
  <li><strong>Jüri ve pilot yolu:</strong> Jüride sponsor, finans temsilcisi ve en az bir son kullanıcı olsun; kazananların pilot yolu etkinlikten <em>önce</em> ilan edilsin.</li>
</ol>
<div class="tbl-wrap"><table>
  <thead><tr><th>Jüri ölçütü</th><th>Ağırlık</th><th>Sorulacak soru</th></tr></thead>
  <tbody>
    <tr><th>İş etkisi</th><td>%35</td><td>Hangi metriği, ne kadar, kaç TL değiştirir?</td></tr>
    <tr><th>Yapılabilirlik</th><td>%25</td><td>Veri ve sistemler gerçekte bunu destekliyor mu?</td></tr>
    <tr><th>Kullanıcı değeri</th><td>%20</td><td>Son kullanıcı bunu yarın kullanmak ister mi?</td></tr>
    <tr><th>Ölçeklenebilirlik</th><td>%10</td><td>Başka depo, kategori veya ülkeye taşınabilir mi?</td></tr>
    <tr><th>Risk ve uyum</th><td>%10</td><td>Veri gizliliği, güvenlik, açıklanabilirlik sorunu var mı?</td></tr>
  </tbody>
</table></div>
<p><strong>Kazanan fikirlerin pilot yoluna aktarımı:</strong> Her kazanan fikre bir sponsor, bir ürün sahibi, sınırlı bir bütçe ve başarı kriterleri yazılmış 90 günlük bir pilot takvimi atanır (Modül 6). Takım üyelerine pilot süresince zamanlarının bir kısmı resmi olarak ayrılır. Ödül töreni sonun değil, başlangıcın işaretidir.</p>

<h3>3. Fikir hunisi</h3>
<p>Fikir hunisi (innovation funnel), fikirlerin aşamalı kapılardan geçerek elendiği bir portföy disiplinidir. Her kapıda yatırım biraz artar, belirsizlik biraz azalır.</p>
<div class="tbl-wrap"><table>
  <thead><tr><th>Aşama</th><th>Temsili adet</th><th>Kapı ölçütü</th><th>Tipik yatırım</th></tr></thead>
  <tbody>
    <tr><th>Fikir toplama</th><td>120</td><td>Problem ve sahibi tanımlı mı?</td><td>Yok denecek kadar az</td></tr>
    <tr><th>Ön değerlendirme</th><td>30</td><td>Değer-karmaşıklık puanı eşiği geçiyor mu?</td><td>Birkaç saatlik analiz</td></tr>
    <tr><th>Hızlı deney / sprint</th><td>8</td><td>Varsayım kullanıcı ve veriyle doğrulandı mı?</td><td>1–2 hafta</td></tr>
    <tr><th>Pilot</th><td>3</td><td>90 günde başarı kriteri tuttu mu?</td><td>Sınırlı bütçe ve ekip</td></tr>
    <tr><th>Ölçekleme</th><td>1–2</td><td>Dengeli puan kartında yatırım getirisi kanıtlandı mı?</td><td>Tam yatırım</td></tr>
  </tbody>
</table></div>

<div class="callout ok"><h4>Sahadan örnek (temsili örnek)</h4>
<p>Konya'daki bir gıda şirketi 48 saatlik bir hackathon düzenliyor; 7 takım, 4 problem, 23 fikir. Kazanan fikir, navlun faturalarını taşıma sözleşmesi ve sevkiyat kayıtlarıyla otomatik karşılaştıran bir denetim aracı. 90 günlük pilotta faturaların %1,1'inde fazla faturalama tespit ediliyor (yanlış desi, mükerrer ek ücret, uygulanmayan iskonto). Yıllık 85 milyon TL navlun harcamasında bu, yaklaşık <strong>935 bin TL</strong> geri kazanım anlamına geliyor. Etkinliğin ve pilotun toplam maliyeti yaklaşık 400 bin TL. Daha önemlisi, ikinci yılın hackathon'una katılım başvurusu iki katına çıkıyor; çünkü çalışanlar fikirlerin gerçekten hayata geçtiğini görüyor.</p></div>

<div class="callout"><h4>Sık yapılan hatalar</h4><ul>
  <li>Etkinliği ödül töreniyle bitirip fikirleri sahipsiz bırakmak; ekip bir dahakine katılmaz.</li>
  <li>Gerçek veri sağlamadan hackathon düzenlemek; ortaya gerçekte çalışmayacak gösterişli sunumlar çıkar.</li>
  <li>Son kullanıcıyı (planlamacı, depo şefi) jüriye veya teste dahil etmemek.</li>
  <li>Sprintte test gününü "zaman kalmadı" diye atlamak; doğrulanmamış bir fikri pilota taşımak.</li>
</ul></div>

<div class="callout ok"><h4>Akılda kalacaklar</h4><ul>
  <li>Tasarım sprinti derinlik, hackathon genişlik üretir; ikisi de veri hazırlığıyla başlar.</li>
  <li>Sprintin çıktısı model değil, kullanıcıyla sınanmış bir varsayımdır; test gününü atlamayın.</li>
  <li>Hackathon jürisinde iş etkisi, yapılabilirlik ve kullanıcı değeri ağır bassın; pilot yolu önceden ilan edilsin.</li>
  <li>Fikir hunisi çoğu fikri ucuza eler; kaynak, kanıtı güçlenen fikre akar.</li>
</ul></div>
`
    },

    /* ---------------------------------------------------------------- 7 */
    {
      title: "Psikolojik Güvenlik ve Deney Kültürü",
      html: `
<p class="intro">Bir planlamacı modelin yanlış çalıştığını fark ettiğinde bunu söyleyebiliyor mu, yoksa "yöneticim bu projeyi çok sahiplendi" diye susuyor mu? YZ projelerinde sorunların erken görünmesi, insanların kötü haberi taşıyabilmesine bağlıdır. Bu bölüm, öğrenen bir ekip kültürünün liderlik tarafını ele alıyor.</p>

<h3>Psikolojik güvenlik nedir, ne değildir?</h3>
<p>Harvard Business School profesörü Amy Edmondson, 1999'daki ekip öğrenmesi araştırmasında <strong>psikolojik güvenliği</strong> (psychological safety), ekip üyelerinin ekip içinde kişilerarası risk almanın (soru sormak, hata kabul etmek, farklı görüş belirtmek) güvenli olduğuna dair paylaştığı inanç olarak tanımlar. Bu konuyu daha sonra <em>The Fearless Organization</em> (2018) kitabında yönetici okuruna taşımıştır. Modül 2'de görev madenciliğine güven bağlamında değindiğimiz bu kavram, deney kültürünün de temelidir.</p>
<p>Psikolojik güvenlik "herkese nazik olmak" ya da "standartları düşürmek" değildir. Edmondson iki ekseni birlikte düşünmeyi önerir: psikolojik güvenlik ve performans standartları.</p>
<div class="tbl-wrap"><table>
  <thead><tr><th></th><th>Düşük performans standardı</th><th>Yüksek performans standardı</th></tr></thead>
  <tbody>
    <tr><th>Yüksek psikolojik güvenlik</th><td><strong>Konfor bölgesi:</strong> İnsanlar rahat ama zorlanmıyor; deney yapılmıyor.</td><td><strong>Öğrenme bölgesi:</strong> Yüksek hedef ve açık konuşma birlikte; hatalar hızla görünür ve düzeltilir.</td></tr>
    <tr><th>Düşük psikolojik güvenlik</th><td><strong>İlgisizlik (apati) bölgesi:</strong> Kimse kendini ortaya koymuyor.</td><td><strong>Kaygı bölgesi:</strong> Hedef yüksek ama sorunlar gizleniyor; kötü haber geç geliyor.</td></tr>
  </tbody>
</table></div>
<p>Pek çok tedarik zinciri ekibi kaygı bölgesindedir: OTIF hedefi yüksektir, ama kaçırılan sevkiyat haftalık toplantıda değil, müşteri şikâyetiyle öğrenilir.</p>

<h3>Her başarısızlık aynı değildir</h3>
<p>Edmondson'un <em>Right Kind of Wrong</em> (2023) kitabında yaptığı ayrım, liderin tepkisini kalibre etmek için kullanışlıdır:</p>
<div class="tbl-wrap"><table>
  <thead><tr><th>Başarısızlık türü</th><th>Tanım</th><th>Tedarik zinciri örneği</th><th>Doğru tepki</th></tr></thead>
  <tbody>
    <tr><th>Temel başarısızlık</th><td>Bilinen bir süreçte dikkatsizlik veya kural ihlali</td><td>Tedarik süresi alanının güncellenmemesi yüzünden yanlış sipariş</td><td>Süreç ve kontrol iyileştirme, kontrol listesi</td></tr>
    <tr><th>Karmaşık başarısızlık</th><td>Birden çok faktörün etkileşimiyle oluşan, öngörülmesi zor sonuç</td><td>Liman grevi, kur şoku ve promosyonun aynı haftaya denk gelmesi</td><td>Erken uyarı sinyalleri, senaryo planlama, dayanıklılık</td></tr>
    <tr><th>Akıllı başarısızlık</th><td>Yeni bir alanda, hipoteze dayalı, mümkün olduğunca küçük tutulmuş bir denemenin istenen sonucu vermemesi</td><td>Yeni bir dinamik güvenlik stoğu modelinin 40 SKU'luk pilotta beklenen sonucu vermemesi</td><td>Öğrenileni belgeleme, paylaşma ve kutlama</td></tr>
  </tbody>
</table></div>

<h3>Deneyi yönetilebilir kılmak: Deney kartı</h3>
<p>Akıllı başarısızlığı mümkün kılan, deneyin baştan doğru tasarlanmasıdır. Her deney için tek sayfalık bir kart doldurun:</p>
<ol>
  <li><strong>Hipotez:</strong> "Tedarikçi teslimat verisini modele eklersek C sınıfı ürünlerde stoksuzluk %20 azalır."</li>
  <li><strong>Metrik ve başarı eşiği:</strong> Stoksuz kalınan gün sayısı; en az %10 iyileşme.</li>
  <li><strong>Kapsam:</strong> En küçük anlamlı deney: 40 SKU, 2 depo.</li>
  <li><strong>Süre ve maliyet sınırı:</strong> 8 hafta, en fazla 250 bin TL.</li>
  <li><strong>Durdurma kriteri:</strong> Hizmet seviyesi %95'in altına inerse deney durdurulur.</li>
  <li><strong>Öğrenme sorusu:</strong> Deney başarısız olursa ne öğrenmiş olacağız?</li>
</ol>

<h3>"Kör nokta" toplantıları ve suçlamasız değerlendirme</h3>
<p>"Kör nokta" toplantısı, ekibin görmediği veya söylemekten kaçındığı riskleri yüzeye çıkarmak için düzenlenen kısa, düzenli bir oturumdur. Önerilen format: ayda bir, 45 dakika, en fazla 8 kişi.</p>
<ul>
  <li><strong>İlk 10 dakika:</strong> Lider kendi kaçırdığı bir şeyi anlatır. Bu, odanın tonunu belirler.</li>
  <li><strong>15 dakika:</strong> Katılımcılar anonim kartlara "Bu projede kimsenin söylemediği şey..." cümlesini tamamlar.</li>
  <li><strong>15 dakika:</strong> En sık tekrarlanan üç konu tartışılır; kişi değil, sistem konuşulur.</li>
  <li><strong>Son 5 dakika:</strong> Her konu için bir sahip ve bir sonraki adım yazılır.</li>
</ul>
<p>Başarısız bir deneyin ardından ise <strong>suçlamasız geriye dönük değerlendirme</strong> (blameless post-mortem) yapın: Ne olmasını bekliyorduk? Ne oldu? Arada neden fark var? Bir dahaki deneyde neyi farklı yapacağız? Soru "kim hata yaptı?" değil, "sistem bu sonuca nasıl izin verdi?" olmalıdır.</p>

<h3>Liderin davranışları</h3>
<p>Edmondson liderin üç temel davranışını öne çıkarır:</p>
<div class="cards-3">
  <div><b>Zemini hazırlamak</b>İşi bir öğrenme problemi olarak çerçevelemek: "Bu modeli ilk kez kuruyoruz; neyin işe yaramadığını erken bilmek istiyorum." Beklentiyi ve deneyin amacını netleştirmek.</div>
  <div><b>Katılıma davet etmek</b>Kendi yanılabilirliğini kabul etmek, cevabı bilmediğini söylemek, toplantıda önce en kıdemsiz kişiye söz vermek, "Neyi gözden kaçırıyorum?" diye sormak.</div>
  <div><b>Verimli tepki vermek</b>Kötü habere teşekkür etmek, akıllı başarısızlığı kutlamak, hatayı düzeltmeye ve öğrenmeye odaklanmak; açık kural ihlallerinde ise net olmak.</div>
</div>

<div class="callout ok"><h4>Sahadan örnek (temsili örnek)</h4>
<p>Ankara'daki bir ilaç deposunda dinamik güvenlik stoğu modeli 40 SKU'luk bir pilotta deneniyor. Altıncı haftada iki üründe stoksuzluk yaşanıyor ve deney, kartta yazılı durdurma kriteri nedeniyle kapatılıyor. Suçlamasız değerlendirmede kök neden bulunuyor: tedarikçinin yeni ambalaj hattına geçişi sırasında tedarik süresi 12 günden 21 güne çıkmış, ancak bu bilgi yalnızca satın almacının e-postasında kalmış. Depo müdürü sonucu ekibe "iyi tasarlanmış bir başarısızlık" olarak sunuyor ve bilgiyi getiren satın almacıya teşekkür ediyor. Tedarik süresi değişikliği zorunlu bir ana veri güncellemesine bağlanıyor. İkinci denemede aynı 40 SKU'da stoksuz gün sayısı %22 azalırken ortalama stok 9 günden 7,5 güne iniyor.</p></div>

<div class="callout"><h4>Liderin soruları</h4><ul>
  <li>Ekibim son ayda bana kaç kötü haber getirdi? Hiç getirmediyse bu iyi bir işaret mi?</li>
  <li>Son başarısız deneyimize nasıl tepki verdim: kim hata yaptı diye mi sordum, ne öğrendik diye mi?</li>
  <li>Deneylerimizin yazılı hipotezi, eşiği ve durdurma kriteri var mı?</li>
  <li>Toplantılarda ilk kim konuşuyor?</li>
</ul></div>

<div class="callout ok"><h4>Akılda kalacaklar</h4><ul>
  <li>Psikolojik güvenlik, kişilerarası risk almanın güvenli olduğuna dair ortak inançtır; düşük standart demek değildir.</li>
  <li>Hedef, yüksek standart ile yüksek güvenin birleştiği öğrenme bölgesidir.</li>
  <li>Temel, karmaşık ve akıllı başarısızlıklar farklı tepki ister; akıllı başarısızlığı kutlayın.</li>
  <li>Deney kartı, kör nokta toplantısı ve suçlamasız değerlendirme kültürü somut rutinlere çevirir.</li>
</ul></div>
`
    },

    /* ---------------------------------------------------------------- 8 */
    {
      title: "30-60-90 Günlük Eylem Planı ve Kursun Kapanışı",
      html: `
<p class="intro">Bu kursun en önemli çıktısı bir sertifika değil, pazartesi sabahı başlayacağınız bir plandır. Aşağıdaki şablonu kendi takviminize uyarlayın ve ilk 30 günün maddelerini bugün takviminize yazın. Planı yazmayan liderin öğrendikleri, ilk yoğun haftada unutulur.</p>

<h3>Planın mantığı: Anla – Dene – Uygula</h3>
<p>30-60-90 günlük plan, öğrenmeyi üç aşamaya böler: ilk 30 günde mevcut durumu anlamak ve kendi becerinizi geliştirmek, 31–60. günlerde küçük deneylerle sınamak, 61–90. günlerde ilk gerçek pilotu başlatmak. Her aşamanın sonunda bir <strong>kanıt</strong> (somut bir çıktı) olmalıdır; aksi halde plan bir niyet listesi olarak kalır.</p>
<div class="tbl-wrap"><table>
  <thead><tr><th>Dönem</th><th>Kendiniz için</th><th>Ekibiniz için</th><th>Dönem sonu kanıtı</th></tr></thead>
  <tbody>
    <tr><th>İlk 30 gün – Anla</th><td>Bu kursu tamamlayın; kurumsal sözleşmeli bir GenAI aracını gerçek (gizli olmayan) işlerde haftada en az 3 kez kullanın; mevcut tahmin doğruluğunuzu, sapmanızı ve envanter devir hızınızı öğrenin; %30 listesinde kendinizi puanlayın.</td><td>Ekibe tek sayfalık YZ kullanım politikasını anlatın; 1–2 YZ şampiyonu belirleyin; ekipten tekrarlayan işlerin listesini toplayın; kısa bir ADKAR anketi uygulayın.</td><td>Mevcut durum özeti (temel metrikler, tekrarlayan iş listesi, ADKAR engel noktası)</td></tr>
    <tr><th>31–60 gün – Dene</th><td>Fikir kartlarını hazırlayıp Finans, BT ve Operasyon ile puanlama çalıştayı yapın (Modül 5); bir sağlayıcıyla 10 soruluk değerlendirme görüşmesi yürütün (Modül 1); ilk kör nokta toplantısını yönetin.</td><td>2 haftalık bir öğrenme maratonu düzenleyin; ekip kendi verisiyle küçük bir analiz yapsın (ör. FVA); bir tasarım sprinti planlayın veya yürütün.</td><td>Puanlanmış fikir portföyü ve seçilmiş 1 kullanım senaryosu; maraton ön test / son test sonuçları</td></tr>
    <tr><th>61–90 gün – Uygula</th><td>İlk hızlı kazanım projesi için başarı kriterleri yazılmış 90 günlük pilotu başlatın (Modül 6); dengeli puan kartını sponsorunuza onaylatın; RACI'yi yazın.</td><td>Pilotta ürün sahibi, veri sorumlusu ve şampiyon rollerini atayın; ilk sonuçları ekiple paylaşın; sonraki çeyreğin öğrenme hedeflerini ve rol bazlı patikaları belirleyin.</td><td>İmzalı pilot kartı, RACI, dengeli puan kartı ve bir sonraki çeyrek öğrenme planı</td></tr>
  </tbody>
</table></div>

<h3>Planı OKR ile ölçülebilir kılın</h3>
<p>Planınızı bir <strong>OKR</strong> (Objectives and Key Results – Hedefler ve Temel Sonuçlar) olarak yazmak, ilerlemeyi takip etmeyi kolaylaştırır. Örnek:</p>
<div class="quote">Hedef: Ekibim YZ destekli kararlara güvenle geçiyor.<br>TS1: 90. günde başarı kriterleri imzalı bir pilot canlıda.<br>TS2: Ekibin %80'i rol bazlı patikanın son testinde 70 puanın üzerinde.<br>TS3: Talep planlamada gerekçesiz elle düzeltme oranı %40'tan %20'nin altına iniyor.</div>

<h3>Kişisel taahhüt şablonu</h3>
<p>Aşağıdaki beş cümleyi kendi cümlelerinizle tamamlayın ve sponsorunuz veya bir meslektaşınızla paylaşın. Taahhüdü birine söylemek, uygulama olasılığını artırır.</p>
<ol>
  <li>"Önümüzdeki 90 günde çözmeye odaklanacağım iş problemi ... ve bunun bize yıllık maliyeti yaklaşık ... TL."</li>
  <li>"Kendi %30 açığımı kapatmak için öğreneceğim üç konu ..."</li>
  <li>"Ekibimde değişimin önündeki ilk engel (ADKAR) ... ve buna karşı ... yapacağım."</li>
  <li>"İlk pilotun ürün sahibi ..., veri sorumlusu ..., şampiyonu ... olacak."</li>
  <li>"90. günde başarıyı şu kanıtla göstereceğim: ..."</li>
</ol>

<div class="callout ok"><h4>Sahadan örnek (temsili örnek)</h4>
<p>İstanbul'da bir hızlı tüketim şirketinin tedarik zinciri direktörü kursu bitirdiği hafta planını yazıyor. İlk 30 günde temel metrikleri topluyor: A sınıfı SKU'larda WMAPE %31, sapma +%6 (sistematik fazla tahmin), envanter devir hızı yılda 7,2. ADKAR anketinde engel noktası İstek çıkıyor: planlamacılar "model gelirse ekip küçülür" diye düşünüyor. Direktör ekiple açık bir toplantı yapıyor ve açılan zamanın tedarikçi iş birliği ile promosyon analizine aktarılacağını, bunun için iki planlamacının yeni rollere hazırlanacağını yazılı olarak paylaşıyor. 31–60. günlerde 18 fikir puanlanıyor ve "promosyon dönemi talep tahmini" seçiliyor. 90. günde pilot iki kategoride canlıda; ilk sekiz haftada bu kategorilerde sapma +%6'dan +%2'ye iniyor. Yıllık 2,4 milyar TL satılan malın maliyetiyle çalışan bir işletmede envanter devir hızının 7,2'den 7,8'e çıkması, ortalama stokun yaklaşık 333 milyon TL'den 308 milyon TL'ye inmesi, yani yaklaşık <strong>25 milyon TL</strong> işletme sermayesinin serbest kalması demektir; direktör bunu pilotun ölçeklenmesi durumunda bir sonraki yılın hedefi olarak sponsoruna sunuyor.</p></div>

<div class="callout"><h4>Sık yapılan hatalar</h4><ul>
  <li>Planı tek başına yazıp kimseyle paylaşmamak; hesap verebilirlik oluşmaz.</li>
  <li>İlk 30 günde araç satın almaya koşmak; önce mevcut durumu ve ekibin hazırlığını anlamak gerekir.</li>
  <li>Her döneme on madde yazmak; 3–4 öncelik yeterlidir.</li>
  <li>Eğitimi bir kerelik etkinlik sanmak; öğrenme hedeflerini her çeyrek yenilemek gerekir.</li>
</ul></div>

<h3>Planı canlı tutmak için</h3>
<ul>
  <li>Her 30 günün sonunda 15 dakikalık bir değerlendirme yapın: Ne öğrendim, neyi uyguladım, neyi bırakıyorum?</li>
  <li>Liderin Kontrol Listesi'ndeki maddeleri her çeyrek ekiple birlikte yeniden işaretleyin.</li>
  <li>Bir sonraki 90 günü, bu 90 günün kanıtları üzerine kurun.</li>
</ul>

<h3>Kursun özeti: Yedi modülde neyi kurdunuz?</h3>
<div class="tbl-wrap"><table>
  <thead><tr><th>Modül</th><th>Kazandığınız temel yetkinlik</th></tr></thead>
  <tbody>
    <tr><th>1</th><td>YZ okuryazarlığı: kavramlar, YZ nesilleri ve sağlayıcıya doğru sorular</td></tr>
    <tr><th>2</th><td>Süreç ve görev madenciliğiyle operasyonun gerçek röntgenini çekmek</td></tr>
    <tr><th>3</th><td>Dijital ikizlerle risk almadan senaryo denemek</td></tr>
    <tr><th>4</th><td>Sürdürülebilirlik ve kurumsal üretken YZ'yi güvenli biçimde kullanmak</td></tr>
    <tr><th>5</th><td>Stratejik yol haritası ve değer-karmaşıklık matrisiyle önceliklendirme</td></tr>
    <tr><th>6</th><td>Çevik uygulama, veri temeli, ROI ölçümü ve 90 günlük pilot</td></tr>
    <tr><th>7</th><td>Dönüşümü kalıcı kılan insan, organizasyon ve kültür tarafı</td></tr>
  </tbody>
</table></div>

<div class="callout info"><h4>Sıradaki adım: Bitirme Projesi</h4><p>Şimdi öğrendiklerinizi bir arada kullanma zamanı. Bitirme Projesinde Anadolu Hızlı Tüketim A.Ş. vakası üzerinde kendi stratejinizi test edeceksiniz: önceliklendirme, pilot tasarımı, ölçüm ve değişim yönetimi kararlarını tek bir senaryoda birleştireceksiniz. Bu modülde yazdığınız 30-60-90 günlük plan ve RACI taslağı, vakadaki değişim yönetimi sorularında doğrudan işinize yarayacak.</p></div>

<div class="callout ok"><h4>Akılda kalacaklar</h4><ul>
  <li>30-60-90 günlük plan Anla – Dene – Uygula mantığıyla ilerler; her dönem somut bir kanıtla biter.</li>
  <li>Planı OKR olarak yazın ve bir sponsor veya meslektaşla paylaşın.</li>
  <li>İlk 30 gün araç almak için değil, mevcut durumu ve ekibin hazırlığını anlamak içindir.</li>
  <li>Kalıcı dönüşüm, teknolojiyle değil, her çeyrek yenilenen öğrenme ve deney rutinleriyle gelir.</li>
</ul></div>
`
    }
  ],

  quiz: [
    {
      s: 1,
      q: "Bir dayanıklı tüketim şirketinde YZ tahmin modelinin MAPE'si testte %30'dan %20'ye indi. Ancak altı ay sonra stok ve hizmet seviyesinde iyileşme görülmüyor; planlamacıların tahminlerin çoğunu elle değiştirdiği anlaşılıyor. En doğru teşhis ve ilk adım hangisidir?",
      options: [
        "Model yetersizdir; daha gelişmiş bir algoritmaya geçilmelidir.",
        "Sorun benimsenme tarafındadır; Tahmin Katma Değeri analiziyle hangi düzeltmelerin değer kattığını ölçmek ve düzeltmeyi gerekçe koduna bağlamak gerekir.",
        "Planlamacıların sistemde düzeltme yapma yetkisi tamamen kaldırılmalıdır.",
        "Altı ay kısa bir süredir; hiçbir şey yapmadan bir yıl daha beklenmelidir."
      ],
      answer: 1,
      explain: "İş değeri teknik kalite, benimsenme ve sürece gömülmenin çarpımıdır. Model iyileşmiş ama benimsenme düşük. FVA, katma değer yaratan düzeltmeleri (ör. promosyon bilgisi) korurken değer yıkan düzeltmeleri görünür kılar. Algoritma değiştirmek kök nedeni çözmez; yetkiyi tamamen kaldırmak modelin göremediği değerli bilgiyi kaybettirir ve direnci artırır; beklemek ise sorunu kalıcılaştırır."
    },
    {
      s: 2,
      q: "Bir sağlayıcı talep tahmin çözümü için \"%95 doğruluk\" vaat ediyor. %30 Kuralı düzeyinde dijital zihniyete sahip bir tedarik zinciri direktöründen beklenen ilk tepki hangisidir?",
      options: [
        "Rakam yüksek olduğu için sözleşmeyi hızla imzalamak.",
        "Veri bilimci olmadığı için konuyu tamamen BT'ye bırakmak.",
        "Modelin hangi algoritmayla geliştirildiğini ve kodunu incelemek istemek.",
        "Doğruluğun hangi toplulaştırma düzeyinde (ör. toplam-aylık mı, SKU-depo-hafta mı), hangi dönemde ve hangi ölçüyle hesaplandığını sormak."
      ],
      answer: 3,
      explain: "%30 düzeyi kod yazmayı veya algoritma seçmeyi değil, iddiayı iş kararı bağlamında sorgulamayı gerektirir. Üst düzeyde toplulaştırılmış doğruluk her zaman daha yüksek görünür; karar SKU-depo-hafta düzeyinde veriliyorsa ölçüm de orada yapılmalıdır. Hızlı imza ve BT'ye devretme sorumluluktan kaçıştır; kod incelemesi ise yöneticinin rolü değildir."
    },
    {
      s: 3,
      q: "Bir lojistik şirketi YZ eğitim programının etkisini ölçmek istiyor. Şu ana kadar yalnızca katılım sayısı ve memnuniyet anketi raporlanmış. Kirkpatrick modeline göre en kritik eksik hangisidir?",
      options: [
        "Davranış ve sonuç seviyeleri: öğrenilenin 30/60/90. günlerde işte kullanılıp kullanılmadığı ve iş metriklerine etkisi.",
        "Eğitimin süresinin uzatılması.",
        "Memnuniyet anketine daha fazla soru eklenmesi.",
        "Katılımcılara sertifika verilmesi."
      ],
      answer: 0,
      explain: "Memnuniyet anketi yalnızca 1. seviyeyi (tepki) ölçer. Eğitimin yatırım olup olmadığını uygulamaya geçiş (davranış) ve iş metriklerine etki (sonuç) gösterir: araç kullanımı, gerekçeli düzeltme oranı, iş saati kazancı, OTIF. Süre uzatmak, ankete soru eklemek veya sertifika vermek etkiyi ölçmez."
    },
    {
      s: 4,
      q: "Bir dağıtım merkezinde YZ destekli toplama rotası devreye alındı. ADKAR anketi sonuçları: Farkındalık 4,2 – İstek 2,1 – Bilgi 3,4 – Yetenek 2,9 – Pekiştirme 2,2. Görüşmelerde primlerin toplanan satır sayısına bağlı olduğu ve yeni rotaların ilk haftalarda tempoyu düşürdüğü anlaşılıyor. Öncelikli müdahale ne olmalıdır?",
      options: [
        "Bilgi puanı yeterli olmadığı için kapsamlı bir eğitim programı başlatmak.",
        "Pekiştirme için başarı hikâyelerini panoda paylaşmak.",
        "Engel noktası olan İstek basamağına odaklanmak: geçiş döneminde primi güvence altına almak ve prim formülünü yeni davranışla uyumlu hale getirmek.",
        "Farkındalık yüksek olduğu için ek bir şey yapmadan beklemek."
      ],
      answer: 2,
      explain: "ADKAR'da 3'ün altındaki ilk basamak engel noktasıdır; burada İstek. Çalışanlar değişimin nedenini biliyor ama prim sistemi nedeniyle istemiyor. İstek düşükken eğitim (Bilgi) vermek veya başarı hikâyesi (Pekiştirme) paylaşmak sonuç vermez; beklemek ise eski davranışı kalıcılaştırır."
    },
    {
      s: 4,
      type: "open",
      q: "Şirketinizde (veya Bitirme Projesindeki Anadolu Hızlı Tüketim A.Ş. vakasında) talep planlama ekibine YZ destekli tahmin aracı devreye alınacak. Kotter'ın 8 adımından ilk dördünü bu projeye uyarlayın ve üç kritik paydaş grubu için kısa bir iletişim planı (mesaj, kanal, sıklık, sorumlu) yazın.",
      hint: "Aciliyeti TL ile anlatın (fazla stok, kayıp satış, acil navlun). Koalisyona karar yetkisi olan kişileri koyun. Vizyonu tek cümleyle yazın. Paydaşları etki ve etkilenme düzeyine göre seçin; planlamacıları, satış ekibini ve yönetimi unutmayın.",
      model: "<p><strong>Kotter'ın ilk dört adımı:</strong></p><ul><li><strong>Aciliyet:</strong> Geçen yıl A sınıfı ürünlerde tahmin sapması +%7; bu, yaklaşık 40 milyon TL fazla stok ve 3,5 milyon TL acil navlun demek. Rakamı CFO ile birlikte doğrulayıp yönetim toplantısında sunarım.</li><li><strong>Yönlendirici koalisyon:</strong> Tedarik zinciri direktörü (sponsor), satış direktörü, finans kontrolörü, BT iş ortağı, kıdemli bir planlamacı ve talep planlama müdürü (ürün sahibi). Toplam 6 kişi, iki haftada bir 45 dakika.</li><li><strong>Vizyon:</strong> \"Planlamacılarımız veri toplamaya değil, istisnaları yönetmeye ve satışla birlikte karar vermeye zaman ayıracak.\"</li><li><strong>Vizyonu iletme:</strong> Her kitleye kendi metriğiyle: yönetime işletme sermayesi, satışa raf bulunurluğu, planlamacıya haftalık Excel yükünün azalması.</li></ul><p><strong>İletişim planı:</strong></p><ul><li><strong>Planlamacılar</strong> (yüksek etki, yüksek etkilenme): Ne değişiyor, ne değişmiyor, rolünüz nasıl gelişiyor; haftalık ekip toplantısı ve birebir görüşme; ürün sahibi ve YZ şampiyonu.</li><li><strong>Satış ekibi:</strong> Promosyon ve müşteri bilgisinin modele en geç iki hafta önce girmesi gerekiyor; aylık S&amp;OP toplantısı; talep planlama müdürü.</li><li><strong>Yönetim kurulu / CFO:</strong> Stok, hizmet seviyesi ve pilot kilometre taşları; aylık dengeli puan kartı özeti; sponsor.</li></ul><p>Planlamacılarla ilk toplantıdan önce kısa bir ADKAR anketi yaparım; engel noktası İstek çıkarsa iletişimi \"benim için ne var?\" sorusuna odaklarım.</p>"
    },
    {
      s: 5,
      q: "Bir holding, iki yıldır tek bir merkezi veri bilimi ekibiyle çalışıyor. Üç başarılı pilot var, ancak iş birimleri taleplerin aylarca beklediğinden ve ekibin iş bilgisinin zayıf olduğundan şikâyet ediyor. Bu aşamada en uygun organizasyon hamlesi hangisidir?",
      options: [
        "Merkezi ekibi kapatıp her iş biriminin kendi YZ ekibini bağımsız kurmasına izin vermek.",
        "Merkezde standart, platform ve yönetişimi tutan küçük bir CoE bırakıp iş birimlerine gömülü uzmanlar ve analitik çevirmenler yerleştirmek (federe / hub-and-spoke model).",
        "Merkezi ekibe daha fazla veri bilimci ekleyip yapıyı aynen korumak.",
        "Tüm YZ çalışmalarını bir danışmanlık firmasına devretmek."
      ],
      answer: 1,
      explain: "Pilotlardan ölçeklenmeye geçerken merkezi modelin darboğazı ve iş bilgisinden kopukluğu tipik sorunlardır. Federe model standardı korurken hız ve iş yakınlığı sağlar. Tamamen dağıtık yapı mükerrer yatırım ve tutarsız standart yaratır; yalnızca kişi eklemek iş bilgisi sorununu çözmez; dışa devretmek iş tarafında sahipliği yok eder."
    },
    {
      s: 5,
      q: "Bir tahmin projesinin RACI matrisinde \"kullanıcı kabul testi\" satırında hem ürün sahibi hem de veri bilimci \"A\" olarak işaretlenmiş. Bu neden sorunludur?",
      options: [
        "Her faaliyetin tek bir nihai hesap veren (A) kişisi olmalıdır; iki A olunca karar ve sorumluluk belirsizleşir, ilk sorunda top birbirine atılır.",
        "Veri bilimci RACI matrisinde hiçbir zaman yer almamalıdır.",
        "Kullanıcı kabul testi RACI matrisine konmaması gereken teknik bir faaliyettir.",
        "Sorun yoktur; ne kadar çok A olursa sahiplik o kadar güçlenir."
      ],
      answer: 0,
      explain: "RACI'nin altın kuralı her satırda tek A'dır. Kullanıcı kabulünde nihai karar iş tarafındadır; bu yüzden A ürün sahibinde, veri bilimci ise C (danışılan) olmalıdır. Veri bilimci başka satırlarda R veya A olabilir; kabul testi tam da iş tarafının sorumluluğunu netleştirmesi gereken bir faaliyettir."
    },
    {
      s: 6,
      q: "Bir otomotiv yan sanayi şirketi ilk YZ hackathon'unu planlıyor. Hazırlık toplantısında aşağıdaki önerilerden hangisi etkinliğin değer üretme olasılığını en çok artırır?",
      options: [
        "Konuyu tamamen serbest bırakmak; takımlar istedikleri problemi seçsin.",
        "Veri hazırlığını etkinlik sabahına bırakmak; takımlar veriyi kendileri bulsun.",
        "Jüriyi yalnızca BT ve dış uzmanlardan oluşturmak; son kullanıcıyı sürece katmamak.",
        "Sponsoru olan 3–5 gerçek problem seçmek, anonimleştirilmiş veriyi iki hafta önceden hazırlamak ve kazananların 90 günlük pilot yolunu etkinlikten önce ilan etmek."
      ],
      answer: 3,
      explain: "Hackathon'un değeri problem seçimi, veri hazırlığı ve sonrasındaki pilot disiplininden gelir. Serbest konu dağınık ve sahipsiz fikirler üretir; hazırlıksız veri, zamanı veri aramakla geçirtir ve gösterişli ama çalışmayan sunumlar çıkarır; son kullanıcısız jüri, sahada kullanılmayacak fikirleri ödüllendirir."
    },
    {
      s: 7,
      q: "Bir ilaç deposunda yeni güvenlik stoğu modeli, önceden yazılmış hipotez, başarı eşiği ve durdurma kriteriyle 40 SKU'da denendi; altıncı haftada iki üründe stoksuzluk yaşandı ve deney durduruldu. Edmondson'un yaklaşımına göre liderin en doğru tepkisi hangisidir?",
      options: [
        "Deneyi tasarlayan kişiyi uyarmak ve benzer deneyleri bir yıl askıya almak.",
        "Olayı ekipten gizleyip modeli sessizce kaldırmak.",
        "Bunu bir \"akıllı başarısızlık\" olarak ele almak: suçlamasız değerlendirmeyle kök nedeni bulmak, öğrenileni paylaşmak ve bilgiyi getirenlere teşekkür etmek.",
        "Durdurma kriterini gevşetip deneyi aynı biçimde sürdürmek."
      ],
      answer: 2,
      explain: "Yeni bir alanda, hipoteze dayalı ve küçük tutulmuş bir denemenin istenen sonucu vermemesi akıllı başarısızlıktır; doğru tepki öğrenmek ve paylaşmaktır. Cezalandırmak ve gizlemek psikolojik güvenliği yok eder, sonraki sorunların geç görünmesine yol açar. Durdurma kriterini gevşetmek ise deney disiplinini bozar ve hizmet riskini büyütür."
    },
    {
      s: 8,
      type: "open",
      q: "Kendi rolünüz için 30-60-90 günlük bir eylem planı yazın. Her dönem için kendiniz ve ekibiniz adına en fazla üç öncelik ile dönem sonunda göstereceğiniz somut kanıtı belirtin. Planı bir hedef ve üç temel sonuçtan oluşan bir OKR ile özetleyin.",
      hint: "Anla – Dene – Uygula mantığını izleyin. İlk 30 günde araç almayın; temel metrikleri (tahmin hatası, sapma, OTIF, envanter devir hızı) ve ekibin hazırlığını (ADKAR) ölçün. Temel sonuçlar ölçülebilir ve tarihli olsun.",
      model: "<p><strong>İlk 30 gün – Anla</strong></p><ul><li>Kendim: Kurumsal GenAI aracını haftada 3 kez gerçek işte kullanmak; A sınıfı SKU'larda WMAPE, sapma ve OTIF değerlerini öğrenmek; %30 listesinde kendimi puanlamak.</li><li>Ekip: Kullanım politikasını anlatmak, iki YZ şampiyonu seçmek, ADKAR anketi uygulamak.</li><li><strong>Kanıt:</strong> Tek sayfalık mevcut durum özeti ve engel noktası.</li></ul><p><strong>31–60 gün – Dene</strong></p><ul><li>Kendim: Finans, BT ve operasyonla puanlama çalıştayı; bir sağlayıcıyla 10 soruluk görüşme; ilk kör nokta toplantısı.</li><li>Ekip: 2 haftalık öğrenme maratonu (ön test / son test) ve kendi verimizle FVA analizi.</li><li><strong>Kanıt:</strong> Puanlanmış fikir listesi ve seçilmiş tek kullanım senaryosu.</li></ul><p><strong>61–90 gün – Uygula</strong></p><ul><li>Kendim: Başarı kriterleri imzalı 90 günlük pilotu başlatmak; dengeli puan kartını sponsora onaylatmak.</li><li>Ekip: Ürün sahibi, veri sorumlusu ve şampiyonu atamak; RACI'yi yazmak; ilk sonuçları paylaşmak.</li><li><strong>Kanıt:</strong> Pilot kartı, RACI ve bir sonraki çeyreğin öğrenme planı.</li></ul><p><strong>OKR</strong> – Hedef: Ekibim YZ destekli kararlara güvenle geçiyor.</p><ul><li>TS1: 90. günde pilot canlıda ve haftalık ölçülüyor.</li><li>TS2: Ekibin %80'i son testte 70 puanın üzerinde.</li><li>TS3: Gerekçesiz elle düzeltme oranı %40'tan %20'nin altına iniyor.</li></ul>"
    }
  ],

  terms: [
    {
      term: "Yüzde 30 Kuralı",
      en: "30% Rule",
      def: "Leonardi ve Neeley'nin dijital zihniyet çerçevesi: Teknik ekiplerle etkili çalışmak için teknolojiyi uzman derinliğinde değil, yaklaşık %30 derinlikte, kavramsal akıcılık düzeyinde anlamak yeterlidir."
    },
    {
      term: "Dijital Zihniyet",
      en: "Digital Mindset",
      def: "Veri, algoritma ve YZ çağında başarılı olmak için gereken tutum ve davranışlar bütünü; Leonardi ve Neeley bunu iş birliği, hesaplama ve değişim boyutlarıyla tanımlar."
    },
    {
      term: "ADKAR Modeli",
      en: "ADKAR Model",
      def: "Prosci'nin geliştirdiği bireysel değişim modeli: Farkındalık, İstek, Bilgi, Yetenek ve Pekiştirme basamakları. Puanı düşük ilk basamak, müdahalenin odaklanacağı engel noktasıdır."
    },
    {
      term: "YZ Mükemmeliyet Merkezi",
      en: "AI Center of Excellence (CoE)",
      def: "Şirket genelinde YZ portföyü, standartları, ortak platformu, yetenek havuzunu ve yönetişimi sağlayan küçük uzman ekip; merkezi veya federe (hub-and-spoke) modelde kurulabilir."
    },
    {
      term: "Analitik Çevirmen",
      en: "Analytics Translator",
      def: "İş problemini analitik probleme, model çıktısını ise iş kararına çeviren; iş birimi ile veri ekibi arasında köprü kuran rol veya yetkinlik seti."
    },
    {
      term: "Ürün Sahibi",
      en: "Product Owner",
      def: "Bir YZ ürününün iş tarafındaki önceliklerini belirleyen, kabul kriterlerini yazan ve çıktının değerinden sorumlu olan kişi."
    },
    {
      term: "YZ Şampiyonu",
      en: "AI Champion",
      def: "İş biriminin içinden, meslektaşlarına yeni YZ araçlarını gösteren, geri bildirimi toplayan ve benimsenmeyi hızlandıran gönüllü öncü; yetkisi değil güvenilirliği vardır."
    },
    {
      term: "RACI Matrisi",
      en: "RACI Matrix",
      def: "Her faaliyet için Sorumlu (Responsible), Onaylayan/Hesap veren (Accountable), Danışılan (Consulted) ve Bilgilendirilen (Informed) kişileri gösteren tablo; her faaliyette yalnızca bir A bulunur."
    },
    {
      term: "Tasarım Sprinti",
      en: "Design Sprint",
      def: "Google Ventures'ta geliştirilen, küçük ve çapraz fonksiyonlu bir ekibin beş gün içinde tek bir problemi haritalayıp çözüm eskizleri ürettiği, karar verdiği, prototiplediği ve gerçek kullanıcılarla test ettiği yöntem."
    },
    {
      term: "Hackathon",
      en: "Hackathon",
      def: "Takımların gerçek problemler için kısa sürede (genellikle 24 saat ile bir hafta) fikir ve prototip ürettiği yoğun, rekabetçi etkinlik; değeri sonrasındaki seçme ve pilot disiplinine bağlıdır."
    },
    {
      term: "Psikolojik Güvenlik",
      en: "Psychological Safety",
      def: "Amy Edmondson'un tanımıyla, ekip üyelerinin soru sormak, hata kabul etmek veya farklı görüş belirtmek gibi kişilerarası riskleri almanın güvenli olduğuna dair paylaştığı inanç."
    }
  ]
};
