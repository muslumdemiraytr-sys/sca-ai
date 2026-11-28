/* Modül 4: Sürdürülebilirlik (ESG) ve Kurumsal Üretken Yapay Zeka
   Şema: README "İçerik şeması" bölümüne bakın. */
window.COURSE.modules[3] = {
  "id": 4,
  "title": "Sürdürülebilirlik (ESG) ve Kurumsal Üretken Yapay Zeka",
  "short": "ESG ve Kurumsal GenAI",
  "desc": "Kapsam 1-2-3 emisyonlarında YZ çözümleri, Türkiye ve AB düzenlemeleri, güvenli kurumsal GenAI mimarisi.",
  "sections": [
    {
      "title": "Üç Kapsamda Emisyon Yönetimi",
      "html": "\n<div class=\"callout info\"><h4>Bu modülde öğrenecekleriniz</h4><ul>\n  <li>Sera Gazı Protokolü'ne (GHG Protocol) göre Kapsam 1, 2 ve 3 emisyonlarını doğru sınıflandırmak.</li>\n  <li>SKDM (CBAM), AB raporlama talepleri ve Türkiye'deki iklim düzenlemelerinin tedarik zincirine etkisini genel hatlarıyla açıklamak.</li>\n  <li>Kapsam 3 için tedarikçi verisi toplama sürecini planlamak.</li>\n  <li>Güvenli kurumsal GenAI için dağıtım modeli, RAG ve ince ayar (fine-tuning) arasındaki farkı ayırt etmek.</li>\n</ul></div>\n<p class=\"intro\">İklim hedefleri artık yalnızca bir itibar meselesi değil; giderek daha fazla kredi bulabilme, ihracat yapabilme ve büyük müşterilerin tedarikçi listesinde kalabilme şartına dönüşüyor.</p>\n<p>Emisyonlar, uluslararası kabul gören <strong>Sera Gazı Protokolü (GHG Protocol)</strong> çerçevesinde üç kapsamda sınıflandırılır:</p>\n<div class=\"tbl-wrap\"><table>\n  <thead><tr><th>Kapsam</th><th>Ne Kapsar?</th><th>YZ Çözümü</th></tr></thead>\n  <tbody>\n    <tr><th>Kapsam 1<br><span class=\"muted\" style=\"font-weight:500\">Doğrudan Emisyonlar</span></th><td>Şirketin sahip olduğu veya kontrol ettiği kaynaklardan çıkan emisyonlar: kendi kamyon filosu, kazanlar, jeneratörler, üretim proses emisyonları ve soğuk zincirde soğutucu gaz kaçakları.</td><td>Kendi filonuzda rota optimizasyonu ile boş kilometreleri ve yakıt tüketimini azaltmak; soğutma ekipmanlarında kaçak tespiti.</td></tr>\n    <tr><th>Kapsam 2<br><span class=\"muted\" style=\"font-weight:500\">Satın Alınan Enerji</span></th><td>Fabrika, depo ve ofislerin satın aldığı elektrik, buhar, ısıtma ve soğutmadan kaynaklanan dolaylı emisyonlar.</td><td>Akıllı sayaç verilerini hava durumu tahminleri ve elektrik tarife saatleriyle birleştirip ısıtma, soğutma ve aydınlatma sistemlerini optimize etmek.</td></tr>\n    <tr><th>Kapsam 3<br><span class=\"muted\" style=\"font-weight:500\">Değer Zinciri</span></th><td>Satın alınan ham madde ve hizmetlerden, dış kaynaklı nakliyeye (3PL), çalışanların iş seyahatlerinden ürünün kullanımına ve ömrünün sonuna kadar tüm dolaylı emisyonlar. GHG Protokolü bunu 15 kategoriye ayırır. Çoğu sektörde toplamın en büyük ve ölçmesi en zor kısmıdır.</td><td>Tedarikçi belgelerinden veriyi otomatik çıkarmak, harcama verisinden emisyon tahmini yapmak; tarım tedarikçilerinde drone ve uydu görüntüleriyle hassas sulama ve gübreleme; malzeme israfını azaltan öngörücü planlama.</td></tr>\n  </tbody>\n</table></div>\n<div class=\"callout\"><h4>Sık karıştırılan nokta</h4><p>Nakliyenizi bir lojistik firmasına (3PL) yaptırıyorsanız, o kamyonların emisyonu sizin Kapsam 1'iniz değil, Kapsam 3'ünüzdür (taşıma ve dağıtım kategorileri). Rota optimizasyonu bu durumda Kapsam 3'ü düşürür ve 3PL ile ortak çalışma gerektirir.</p></div>\n<div class=\"callout ok\"><h4>Sahadan bir sonuç nasıl okunmalı?</h4><p>Kamuya açık uygulama örneklerinde YZ destekli bina enerji yönetimiyle anlamlı elektrik tasarrufları raporlanmaktadır (Kapsam 2). Ancak tasarruf oranı binanın başlangıç verimliliğine, iklime ve ölçüm yöntemine çok bağlıdır. Kendi tesisiniz için hava koşullarına göre düzeltilmiş \"önce / sonra\" ölçümü yapmadan bir sağlayıcının yüzde iddiasını hedef olarak benimsemeyin.</p></div>\n<p class=\"muted\" style=\"font-size:.9rem\">Terim notu: <strong>Karbon nötr</strong> genellikle kalan emisyonların dengeleme (offset) ile sıfırlanmasını ifade eder. <strong>Net sıfır (Net Zero)</strong> ise bilim temelli hedeflerle emisyonların derin biçimde azaltılmasını ve yalnızca kalan küçük kısmın giderilmesini öngören daha iddialı bir hedeftir. İkisi aynı şey değildir.</p>"
    },
    {
      "title": "Gizlilik ve Halüsinasyon Engeli",
      "html": "\n<p class=\"intro\">Şirketin gizli tedarikçi sözleşmelerini ve emisyon verilerini halka açık, ücretsiz yapay zeka sohbet botlarına yüklemek ciddi bir veri güvenliği riskidir ve çoğu şirket politikasının açık ihlalidir. Bazı ücretsiz sürümler, girilen verileri model geliştirmek için kullanabilir.</p>\n<p>Üstelik dil modelleri, bilmedikleri veya eğitim verisinde yanlış temsil edilen bir konuda kendinden emin bir dille gerçek dışı bilgi üretebilir (<strong>Halüsinasyon</strong>). Uydurma bir yönetmelik maddesi, olmayan bir emisyon faktörü veya yanlış bir rakam; denetçilerin, müşterilerin ve yatırımcıların incelediği ESG raporlarında yaptırıma, sözleşme kaybına ve \"yeşil aklama\" (greenwashing) suçlamalarına yol açabilir.</p>\n<div class=\"callout\"><h4>İki risk, tek soru</h4><p>\"Verimiz nereye gidiyor?\" ve \"Bu cevabın kaynağı ne?\" sorularına net cevap veremeyen hiçbir üretken YZ çözümü ESG raporlamasında kullanılmamalıdır.</p></div>\n<h3>Pazartesi sabahı yapılacaklar</h3>\n<ul>\n  <li>Hangi YZ araçlarının hangi veri sınıfıyla (genel, iç, gizli) kullanılabileceğini gösteren tek sayfalık bir kullanım politikası yayınlayın.</li>\n  <li>Ekibe kurumsal sözleşmeli (verinin model eğitiminde kullanılmadığı) bir araç sağlayın; yasak tek başına işe yaramaz, insanlar kontrolsüz araçlara kayar.</li>\n  <li>Rapora girecek her YZ çıktısı için \"kaynağı kontrol edildi\" onayını bir insanın vermesini zorunlu kılın.</li>\n</ul>"
    },
    {
      "title": "Güvenli Kurumsal Mimari: Dağıtım, RAG ve İnce Ayar",
      "html": "\n<p class=\"intro\">Güvenli kurumsal GenAI üç ayrı soruya verilen cevaplardan oluşur: <em>Model nerede çalışıyor ve verimiz nereye gidiyor?</em> <em>Model neye dayanarak cevap veriyor?</em> <em>Model bizim işimize ne kadar uzmanlaşmış?</em> Bu üç soru sık karıştırılır.</p>\n<h3>1. Güvenli Dağıtım: Verinin sınırı</h3>\n<p>Veri gizliliğini asıl belirleyen, modelin nasıl çalıştırıldığıdır: verinin eğitimde kullanılmayacağını taahhüt eden kurumsal sözleşmeli bulut hizmeti, şirkete özel bulut ortamı veya şirketin kendi sunucularında (on-premise) çalışan açık kaynak bir model. Erişim yetkileri, kayıt tutma (loglama) ve veri saklama süresi de bu katmanda belirlenir.</p>\n<h3>2. RAG (Retrieval-Augmented Generation, Bilgi Getirme Destekli Üretim)</h3>\n<p>Modelin bilgisini güncel tutmak için onu sürekli yeniden eğitmek pahalıdır. RAG tekniğinde model, soruyu yanıtlamadan önce yetkili belge havuzunda (iç prosedürler, tedarikçi sözleşmeleri, güncel mevzuat metinleri, emisyon faktörü veri tabanları) ilgili parçaları arar, cevabını bu parçalara dayandırır ve hangi belgenin hangi bölümünü kullandığını <strong>kaynak (referans) olarak gösterir</strong>. RAG halüsinasyonu belirgin biçimde azaltır ama sıfırlamaz: Yanlış parça getirilebilir veya model kaynağı yanlış özetleyebilir. Bu yüzden referansın gerçekten var olduğunu ve söyleneni desteklediğini kontrol etmek gerekir.</p>\n<svg viewBox=\"0 0 700 150\" role=\"img\" aria-label=\"RAG akışı: Soru, kaynak tarama, kaynağa dayalı yanıt, referanslı yanıt\" style=\"margin:24px 0;display:block\">\n  <g font-family=\"Inter, sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"var(--ink)\" text-anchor=\"middle\">\n    <rect x=\"4\" y=\"45\" width=\"140\" height=\"60\" rx=\"12\" fill=\"var(--bg-soft)\" stroke=\"var(--line)\"/><text x=\"74\" y=\"80\">Kullanıcı sorusu</text>\n    <rect x=\"184\" y=\"45\" width=\"150\" height=\"60\" rx=\"12\" fill=\"var(--accent-soft)\" stroke=\"var(--accent)\"/><text x=\"259\" y=\"72\">Yetkili kaynaklarda</text><text x=\"259\" y=\"90\">ilgili parçaları bul</text>\n    <rect x=\"374\" y=\"45\" width=\"140\" height=\"60\" rx=\"12\" fill=\"var(--sun-soft)\" stroke=\"var(--sun)\"/><text x=\"444\" y=\"72\">Yanıtı kaynağa</text><text x=\"444\" y=\"90\">dayandır</text>\n    <rect x=\"554\" y=\"45\" width=\"142\" height=\"60\" rx=\"12\" fill=\"var(--ok-soft)\" stroke=\"var(--ok)\"/><text x=\"625\" y=\"72\">Referanslı</text><text x=\"625\" y=\"90\">yanıt</text>\n  </g>\n  <g stroke=\"var(--muted)\" stroke-width=\"2\" fill=\"none\"><path d=\"M146 75h34M336 75h34M516 75h34\"/></g>\n  <g fill=\"var(--muted)\"><path d=\"M180 70l8 5-8 5zM370 70l8 5-8 5zM550 70l8 5-8 5z\"/></g>\n</svg>\n<h3>3. İnce Ayar (Fine-Tuning)</h3>\n<p>Sıfırdan model üretmek yerine hazır bir dil modeli alınır ve şirketin örnek verileriyle (ör. geçmiş rapor formatları, iç terminoloji, doğru yazılmış tedarikçi yazışmaları) ek eğitimden geçirilir. İnce ayar modelin <em>davranışını, üslubunu ve format becerisini</em> değiştirir; ona güncel bilgi yüklemenin en iyi yolu değildir. İnce ayar kendiliğinden veri gizliliği sağlamaz: Gizlilik, ince ayarın ve modelin hangi ortamda yapıldığına bağlıdır (1. katman).</p>\n<div class=\"tbl-wrap\"><table>\n  <thead><tr><th>Kriter</th><th>RAG</th><th>İnce Ayar (Fine-Tuning)</th></tr></thead>\n  <tbody>\n    <tr><th>Ne zaman tercih edilir?</th><td>Bilgi sık değişiyorsa ve cevabın kaynağının gösterilmesi gerekiyorsa (mevzuat, sözleşme, prosedür).</td><td>Belirli bir üslup, format veya dar bir görevde tutarlı davranış gerekiyorsa (ör. sabit rapor şablonu, belge sınıflandırma).</td></tr>\n    <tr><th>Bilgiyi güncellemek</th><td>Kolay: Belge havuzuna yeni belgeyi eklemek yeterli.</td><td>Zor: Yeni veriyle yeniden eğitim gerekir.</td></tr>\n    <tr><th>Kaynak gösterme</th><td>Doğal olarak destekler.</td><td>Desteklemez; model bilgiyi \"içselleştirir\".</td></tr>\n    <tr><th>Halüsinasyon riski</th><td>Azaltır, ancak kaynak kontrolü yine gerekir.</td><td>Tek başına azaltmaz; model bilmediği konuda yine uydurabilir.</td></tr>\n    <tr><th>Başlangıç maliyeti ve uzmanlık</th><td>Orta: Belge hazırlığı, arama altyapısı ve yetkilendirme.</td><td>Orta-yüksek: Etiketli örnek veri, eğitim ve değerlendirme.</td></tr>\n  </tbody>\n</table></div>\n<div class=\"callout info\"><h4>Kural olarak</h4><p>Tedarik zinciri ve ESG kullanımlarının çoğunda önce güvenli dağıtım + RAG ile başlayın. İnce ayarı, RAG'in çözemediği belirgin bir üslup veya görev ihtiyacı ortaya çıkarsa ekleyin. İki teknik birbirinin alternatifi değil, birlikte de kullanılabilir.</p></div>"
    },
    {
      "title": "Türkiye ve AB Bağlamı: SKDM, Tedarikçi Veri Talepleri ve Kapsam 3",
      "html": "\n<p class=\"intro\">AB'ye ihracat yapan veya AB'li büyük şirketlere tedarik sağlayan Türk şirketleri için emisyon verisi artık bir \"güzel olur\" değil, ticari bir gereklilik haline geliyor. Aşağıdaki çerçeve geneldir; düzenlemelerin takvimi ve eşikleri sık güncellendiği için ayrıntıları her zaman resmi kaynaklardan ve uzmanlardan doğrulayın.</p>\n<h3>AB Sınırda Karbon Düzenleme Mekanizması (SKDM / CBAM)</h3>\n<ul>\n  <li>AB'ye ithal edilen demir-çelik, alüminyum, çimento, gübre, hidrojen ve elektrik gibi karbon yoğun ürünlerin <strong>gömülü (embedded) emisyonlarını</strong> kapsar.</li>\n  <li>Ekim 2023'te başlayan geçiş döneminde yalnızca raporlama yapıldı; 2026'dan itibaren kesin döneme geçildi ve AB'li ithalatçılar gömülü emisyonlar için mali yükümlülükle karşı karşıya. AB, 2025'te mekanizmayı sadeleştiren değişiklikler (ör. küçük ithalatçılar için eşikler, sertifika takvimi) kabul etti.</li>\n  <li>Pratik etkisi: AB'li alıcınız sizden <strong>ürün ve tesis bazında, doğrulanabilir</strong> emisyon verisi isteyecektir. Veri veremezseniz varsayılan (genellikle daha yüksek) değerler kullanılabilir; bu da ürününüzü alıcı için pahalılaştırır.</li>\n</ul>\n<h3>AB raporlama düzenlemeleri ve müşteri talepleri</h3>\n<p>AB'nin Kurumsal Sürdürülebilirlik Raporlama Direktifi (CSRD), kapsamdaki şirketlerden değer zinciri emisyonları dahil kapsamlı sürdürülebilirlik raporu ister. 2025'teki \"Omnibus\" sadeleştirme paketiyle kapsam daraltıldı ve takvim ertelendi; ancak büyük AB'li müşterilerin kendi Kapsam 3 hedefleri için tedarikçilerden veri isteme eğilimi sürüyor. Tedarikçi anketleri, emisyon azaltım hedefi talepleri ve sözleşmelere eklenen veri maddeleri bunun somut yansımalarıdır.</p>\n<h3>Türkiye tarafı</h3>\n<p>Türkiye'de 2025 yılında yürürlüğe giren <strong>İklim Kanunu</strong>, ulusal bir emisyon ticaret sistemi (ETS) kurulması için yasal zemin oluşturur ve sanayide izleme, raporlama ve doğrulama yükümlülüklerini güçlendirir. Ayrıca Kamu Gözetimi Kurumu'nun yayımladığı <strong>Türkiye Sürdürülebilirlik Raporlama Standartları (TSRS)</strong>, belirli büyüklükteki şirketler için iklimle ilgili açıklamaları zorunlu kılar. Hangi yükümlülüğün şirketinize ne zaman uygulanacağını hukuk ve sürdürülebilirlik danışmanlarınızla netleştirin.</p>\n<h3>Uygulama: Kapsam 3 tedarikçi verisi toplama</h3>\n<ol>\n  <li><strong>Sıcak nokta analizi:</strong> Satın alma harcamalarınızı kategori bazında, harcama bazlı emisyon faktörleriyle (spend-based) kabaca tahmin edin. Bu yöntem hızlıdır ama kaba bir yaklaşıktır.</li>\n  <li><strong>Önceliklendirme:</strong> Emisyonun büyük kısmını oluşturan tedarikçi ve kategorileri seçin (genellikle tedarikçilerin küçük bir kısmı emisyonun büyük kısmını oluşturur).</li>\n  <li><strong>Standart veri talebi:</strong> Öncelikli tedarikçilere tek tip bir şablon gönderin: ürün veya tesis bazında enerji tüketimi, yakıt türü, üretim miktarı, varsa doğrulanmış ürün karbon ayak izi.</li>\n  <li><strong>Veri kalitesini işaretleyin:</strong> Her veri noktasını kalite seviyesine göre etiketleyin: tedarikçiye özel birincil veri en iyisi, sektör ortalaması orta, harcama bazlı tahmin en zayıfıdır. Raporda hangi oranın hangi kaliteyle hesaplandığını gösterin.</li>\n  <li><strong>YZ desteği:</strong> Tedarikçilerden gelen PDF, fatura ve sertifikalardan veriyi üretken YZ ile çıkarın; anormal değerleri (ör. geçen yıla göre %60 düşüş) otomatik işaretleyin. Son kontrolü insan yapar.</li>\n  <li><strong>Yıllık iyileştirme:</strong> Her yıl birincil veri oranını artırmayı hedefleyin ve tedarikçileri azaltım projelerine dahil edin.</li>\n</ol>\n<div class=\"callout\"><h4>Sık yapılan hatalar</h4><ul>\n  <li>Tüm tedarikçilere aynı anda uzun bir anket göndermek; cevap oranı düşük, veri kalitesi zayıf olur.</li>\n  <li>SKDM'yi yalnızca ihracat departmanının konusu sanmak; veri üretimde, enerjide ve satın almada doğar.</li>\n  <li>Harcama bazlı tahminleri gerçek ölçüm gibi raporlamak.</li>\n</ul></div>"
    }
  ],
  "quiz": [
    {
      "s": 1,
      "q": "Fabrika ve depoların satın aldığı elektrikten kaynaklanan emisyonlar hangi kapsama girer?",
      "options": [
        "Kapsam 1",
        "Kapsam 3",
        "Kapsam 2",
        "Hiçbir kapsama girmez"
      ],
      "answer": 2,
      "explain": "Kapsam 2, satın alınan elektrik, buhar, ısıtma ve soğutmadan kaynaklanan dolaylı emisyonlardır. Emisyon santralde oluşur ama tüketimin sorumlusu sizsiniz."
    },
    {
      "s": 1,
      "q": "Şirketiniz tüm nakliyesini bir lojistik firmasına (3PL) yaptırıyor. 3PL'in kamyonlarından çıkan emisyonlar sizin envanterinizde nasıl sınıflandırılır?",
      "options": [
        "Kapsam 1, çünkü taşınan yük bizim.",
        "Kapsam 3, değer zinciri kapsamındaki taşıma ve dağıtım kategorilerinde.",
        "Kapsam 2, çünkü hizmet satın alıyoruz.",
        "Raporlanmaz, çünkü araçlar bizim değil."
      ],
      "answer": 1,
      "explain": "Kapsam 1 yalnızca sahip olduğunuz veya kontrol ettiğiniz kaynakları içerir. Dış kaynaklı taşımacılık Kapsam 3'tür; azaltmak için 3PL ile birlikte çalışmanız gerekir."
    },
    {
      "s": 3,
      "q": "Sürdürülebilirlik ekibi, her ay güncellenen mevzuat ve tedarikçi sözleşmeleri hakkında soru cevaplayan bir asistan istiyor; her cevabın hangi belgenin hangi bölümüne dayandığını görmek zorunlu. En uygun yaklaşım hangisidir?",
      "options": [
        "Güvenli kurumsal ortamda çalışan, yetkili belge havuzuna bağlı bir RAG çözümü",
        "Modeli her ay yeni belgelerle yeniden ince ayardan (fine-tuning) geçirmek",
        "Halka açık ücretsiz bir sohbet botuna belgeleri yüklemek",
        "Daha büyük bir model seçip kaynak istemeden kullanmak"
      ],
      "answer": 0,
      "explain": "Sık değişen bilgi ve kaynak gösterme ihtiyacı RAG'in güçlü olduğu alandır: Yeni belge havuza eklenir, yeniden eğitim gerekmez. İnce ayar kaynak göstermez; ücretsiz bot ise gizlilik riski taşır."
    },
    {
      "s": 2,
      "q": "Bir GenAI asistanı SKDM raporu taslağında “yönetmeliğin ilgili maddesine göre” diyerek bir referans veriyor; kontrol edildiğinde bu maddenin belgede olmadığı görülüyor. Bu durum nedir ve ne yapılmalıdır?",
      "options": [
        "Veri sızıntısıdır; olay BT güvenliğine bildirilmelidir.",
        "Model kaymasıdır; model hemen yeniden eğitilmelidir.",
        "Normaldir; asistan kaynak gösterdiği için içerik doğru kabul edilebilir.",
        "Halüsinasyondur; her referans kaynağında doğrulanmalı ve insan onayı olmadan rapora girmemelidir."
      ],
      "answer": 3,
      "explain": "Kendinden emin ama gerçek dışı içerik üretmek halüsinasyondur. Kaynak gösterilmesi doğruluğun garantisi değildir; RAG bile yanlış parça getirebilir. Raporlamada insan doğrulaması zorunlu olmalıdır."
    },
    {
      "s": 4,
      "q": "AB'ye çelik ürün ihraç eden bir Türk üreticisinden, SKDM (CBAM) kapsamında AB'li alıcısının en çok ihtiyaç duyacağı veri hangisidir?",
      "options": [
        "Yalnızca şirketin toplam yıllık karbon ayak izi (kurumsal tek rakam)",
        "İhraç edilen ürünlere gömülü emisyonlar ve bunların doğrulanabilir hesaplama verisi",
        "Şirketin karbon nötr sertifikası olması yeterlidir",
        "Yalnızca tedarikçilerin Kapsam 3 verileri"
      ],
      "answer": 1,
      "explain": "SKDM ürün bazında gömülü emisyonlara bakar; kurumsal toplam veya dengeleme (offset) ile alınmış karbon nötr iddiası bunun yerini tutmaz. Veri verilemezse varsayılan değerler kullanılabilir ve ürün alıcı için pahalılaşır."
    }
  ],
  "terms": [
    {
      "term": "Halüsinasyon",
      "en": "Hallucination",
      "def": "Üretken yapay zeka modellerinin kulağa mantıklı gelen ama gerçek dışı bilgi, kaynak veya rakam üretmesi."
    },
    {
      "term": "İnce Ayar",
      "en": "Fine-Tuning",
      "def": "Hazır bir dil modelinin şirkete özgü örnek verilerle ek eğitimden geçirilerek belirli bir üslup, format veya göreve uzmanlaştırılması; tek başına veri gizliliği sağlamaz."
    },
    {
      "term": "Kapsam 1, 2, 3 Emisyonları",
      "en": "Scope 1, 2, 3",
      "def": "Sera Gazı Protokolü sınıflandırması. Kapsam 1: sahip olunan veya kontrol edilen kaynaklardan doğrudan emisyonlar. Kapsam 2: satın alınan elektrik, buhar, ısıtma ve soğutma. Kapsam 3: tedarikçilerden dış kaynaklı taşımaya ve ürünün ömrünün sonuna kadar değer zincirindeki diğer tüm dolaylı emisyonlar."
    },
    {
      "term": "Net Sıfır",
      "en": "Net Zero",
      "def": "Emisyonların bilim temelli hedeflerle derin biçimde azaltılıp yalnızca kalan küçük kısmın giderilmesini öngören iklim hedefi; dengelemeye dayanan 'karbon nötr' iddiasından daha kapsamlıdır."
    },
    {
      "term": "Prompt (İstem)",
      "en": "Prompt",
      "def": "Üretken YZ modeline verilen talimat ve bağlam metni; rol, görev, kaynak ve istenen format açıkça yazıldıkça çıktı kalitesi artar."
    },
    {
      "term": "RAG",
      "en": "Retrieval-Augmented Generation",
      "def": "Modelin yanıt üretmeden önce yetkili belge havuzunda ilgili parçaları arayıp cevabını bunlara dayandırdığı ve kaynak gösterdiği bilgi getirme destekli üretim tekniği; halüsinasyonu azaltır ama sıfırlamaz."
    },
    {
      "term": "SKDM",
      "en": "Carbon Border Adjustment Mechanism (CBAM)",
      "def": "AB Sınırda Karbon Düzenleme Mekanizması: AB'ye ithal edilen demir-çelik, alüminyum, çimento, gübre, hidrojen ve elektrik gibi ürünlerin gömülü emisyonları için raporlama ve mali yükümlülük getiren düzenleme."
    }
  ]
};
