/* Modül 2: Operasyonel Röntgen – Süreç ve Görev Madenciliği
   Şema: README "İçerik şeması" bölümüne bakın. */
window.COURSE.modules[1] = {
  "id": 2,
  "title": "Operasyonel Röntgen – Süreç ve Görev Madenciliği",
  "short": "Süreç ve Görev Madenciliği",
  "desc": "Olay günlüklerinden gerçek süreç haritasına; sistem dışındaki manuel işlerin görünür kılınması ve adım adım pilot planı.",
  "sections": [
    {
      "title": "Süreç Madenciliği Nasıl Çalışır?",
      "html": "\n<div class=\"callout info\"><h4>Bu modülde öğrenecekleriniz</h4><ul>\n  <li>Süreç madenciliğinin olay günlüklerinden gerçek süreç haritasını nasıl çıkardığını açıklamak.</li>\n  <li>Süreç madenciliği ile görev madenciliği arasındaki farkı ve hangisinin hangi soruya cevap verdiğini ayırt etmek.</li>\n  <li>Bir olay günlüğünün asgari alanlarını (vaka kimliği, aktivite, zaman damgası) tanımak ve bir pilotu adım adım planlamak.</li>\n  <li>Görev madenciliğinde KVKK ve çalışan güveni konularını doğru yönetmek.</li>\n</ul></div>\n<p class=\"intro\">Rekabet avantajı, süreçlerinizin ne kadar çevik olduğuyla doğrudan bağlantılıdır. Geleneksel yöntemlerle bir süreci analiz etmek için danışmanlar çağrılır, haftalarca çalışanlarla mülakatlar yapılır ve beyaz tahtalara akış şemaları çizilir. Ancak bu şemalar çoğu zaman sürecin <em>nasıl olması gerektiğini</em> gösterir, <em>gerçekte ne olduğunu</em> değil.</p>\n<p>Kurumsal yazılımlarınızda (ERP, WMS, TMS) yapılan her işlem —bir siparişin açılması, faturanın onaylanması, kolinin barkodunun okutulması— arka planda zaman damgalı bir dijital iz bırakır. Buna <strong>Olay Günlüğü (Event Log)</strong> denir. Süreç madenciliği (Process Mining) yazılımları bu kayıtları okur ve operasyonunuzun gerçek röntgenini çeker:</p>\n<ul>\n  <li><strong>Satın Almada:</strong> Bazı sipariş onaylarının neden 2 saat sürerken bazılarının 3 hafta beklediğini ve hangi onay adımında tıkandığını gösterir.</li>\n  <li><strong>Depoda:</strong> Bazı siparişler toplama-paketleme hattından hızla akarken hangilerinin sürekli geri döndüğünü (yeniden işleme, rework) ortaya çıkarır.</li>\n  <li><strong>Gizli Çözümler (Workarounds):</strong> Ekiplerin sistemdeki zorlukları aşmak için kendi aralarında geliştirdikleri, yönetimin haberdar bile olmadığı standart dışı adımları görünür kılar.</li>\n  <li><strong>Uygunluk Kontrolü (Conformance Checking):</strong> Gerçek akışı tanımlı süreçle karşılaştırır; örneğin onaysız açılan siparişleri veya sipariş onayından önce girilen faturaları işaretler.</li>\n</ul>\n<div class=\"tbl-wrap\"><table>\n  <thead><tr><th>Sipariş No (Vaka Kimliği)</th><th>Aktivite</th><th>Kullanıcı</th><th>Zaman Damgası</th></tr></thead>\n  <tbody>\n    <tr><td>PO-10482</td><td>Sipariş oluşturuldu</td><td>satinalma.ayse</td><td>03.03 09:12:04</td></tr>\n    <tr><td>PO-10482</td><td>1. onay</td><td>mudur.can</td><td>03.03 11:40:51</td></tr>\n    <tr><td>PO-10482</td><td>2. onay (finans)</td><td>finans.elif</td><td>21.03 16:05:22</td></tr>\n    <tr><td>PO-10482</td><td>Tedarikçiye iletildi</td><td>sistem</td><td>21.03 16:05:40</td></tr>\n  </tbody>\n</table></div>\n<p class=\"muted\" style=\"font-size:.9rem\">Örnek olay günlüğü: Finans onayındaki yaklaşık 18 günlük bekleme, süreç madenciliğinin otomatik olarak işaretleyeceği bir darboğazdır. Tek bir sipariş anlamlı değildir; yazılım binlerce siparişte aynı bekleme örüntüsünü görünce darboğazı istatistiksel olarak ortaya koyar.</p>"
    },
    {
      "title": "Kör Noktayı Aydınlatmak: Görev Madenciliği",
      "html": "\n<p class=\"intro\">Süreç madenciliğinin büyük bir sınırı vardır: Yalnızca kurumsal sistemlerin <em>içindeki</em> hareketleri görür.</p>\n<div class=\"callout info\"><h4>Örnek Senaryo</h4><p>Sipariş yönetim sisteminden depo sistemine bir siparişin aktarılması 48 saat sürüyor. Sistem kayıtlarında bu 48 saat koca bir boşluktur. Çünkü bir planlama uzmanı listeyi Excel'e indiriyor, başka bir tablodan stokları gözüyle kontrol ediyor, e-posta ile satış ekibine soruyor ve listeyi güncelleyip sisteme geri yüklüyor.</p></div>\n<p><strong>Görev Madenciliği (Task Mining)</strong>, kullanıcı seviyesindeki etkileşimleri (tıklamalar, kopyala-yapıştır işlemleri, Excel düzenlemeleri, ekran geçişleri) analiz ederek sistem dışındaki bu manuel dünyayı haritalandırır. Veriyi çalışanın bilgisayarına kurulan bir yazılım ajanı toplar; bu yüzden kişisel veri ve çalışan güveni boyutu süreç madenciliğine göre çok daha hassastır.</p>\n<div class=\"tbl-wrap\"><table>\n  <thead><tr><th>Karşılaştırma Kriteri</th><th>Süreç Madenciliği (Process Mining)</th><th>Görev Madenciliği (Task Mining)</th></tr></thead>\n  <tbody>\n    <tr><th>Veri Kaynağı</th><td>ERP, CRM, WMS gibi sistemlerin olay günlükleri (Event Logs).</td><td>Kullanıcının masaüstü hareketleri, tıklamalar, Excel ve e-posta trafiği.</td></tr>\n    <tr><th>Odak Noktası</th><td>Uçtan uca, departmanlar arası iş akışı.</td><td>Bireysel çalışanın ekran başında yaptığı mikro görevler.</td></tr>\n    <tr><th>Temel Çıktısı</th><td>Süreç darboğazları, sapmalar ve gecikme kök nedenleri.</td><td>Otomasyona (RPA) uygun tekrarlayan manuel işler ve kurumsal hafıza dokümantasyonu.</td></tr>\n    <tr><th>Mahremiyet Hassasiyeti</th><td>Orta: işlem kayıtlarında kullanıcı adları bulunur.</td><td>Yüksek: ekran içerikleri kişisel ve gizli bilgi içerebilir.</td></tr>\n  </tbody>\n</table></div>\n<p>En güçlü sonuç ikisinin birlikte kullanılmasıyla alınır: süreç madenciliği <em>nerede</em> zaman kaybedildiğini, görev madenciliği o boşlukta <em>ne</em> yapıldığını gösterir.</p>"
    },
    {
      "title": "Liderlik İpucu: Psikolojik Güvenlik",
      "html": "\n<p class=\"intro\">Görev madenciliği çalışanlar tarafından \"Bizi gözetliyorlar mı?\" endişesiyle karşılanabilir. Teknoloji ne kadar iyi olursa olsun, güven olmadan veri de olmaz.</p>\n<div class=\"callout ok\"><h4>Şeffaf iletişim kurun</h4><p>Amacın bireysel performans takibi değil, çalışanların zamanının önemli bir kısmını alan sıkıcı \"kopyala-yapıştır\" işlerini bulup otomatikleştirmek olduğunu netleştirin. Pek çok araçta kaydı kullanıcının duraklatabileceği, belirli uygulamaların ve alanların kayıt dışı bırakılabileceği şekilde yapılandırma yapılabilir; seçtiğiniz aracın bunu desteklediğini lansmandan önce doğrulayın.</p></div>\n<h3>Lansman öncesi ekibe söylenecek 3 cümle</h3>\n<ol>\n  <li>\"Bu çalışma kişileri değil, işleri ölçer; sonuçlar kişi bazında raporlanmayacak.\"</li>\n  <li>\"Hangi uygulamaların kaydedildiğini ve kaydı nasıl duraklatacağınızı size göstereceğiz.\"</li>\n  <li>\"Bulduğumuz her tekrarlayan işi önce sizinle konuşup sonra otomatikleştireceğiz; açılan zaman daha değerli işlere gidecek.\"</li>\n</ol>\n<p>Son cümle en kritik olanıdır. Çalışanların asıl korkusu çoğu zaman gözetim değil, işini kaybetmektir. Otomasyonla açılan zamanın nereye yönlendirileceğini (istisna yönetimi, tedarikçi ilişkileri, analiz) somut olarak anlatın.</p>"
    },
    {
      "title": "Adım Adım Pilot Planı ve KVKK Notu",
      "html": "\n<p class=\"intro\">Süreç madenciliği pilotu genellikle tek bir süreçte, 8-12 haftada sonuç verecek şekilde kurgulanır. Aşağıdaki plan, satın alma (siparişten ödemeye, Purchase-to-Pay) süreci için temsili bir örnektir.</p>\n<h3>1. Süreci ve soruyu seçin</h3>\n<p>\"Satın alma sürecini analiz edelim\" değil, \"Siparişlerin neden %30'u 10 günden uzun sürede tedarikçiye ulaşıyor?\" gibi tek ve ölçülebilir bir soru belirleyin (oran örnektir).</p>\n<h3>2. Olay günlüğünün asgari alanlarını tanımlayın</h3>\n<div class=\"tbl-wrap\"><table>\n  <thead><tr><th>Alan</th><th>Anlamı</th><th>Satın alma örneği</th></tr></thead>\n  <tbody>\n    <tr><th>Vaka Kimliği (Case ID)</th><td>Takip edilen tek bir iş öğesinin kimliği; tüm adımları birbirine bağlar.</td><td>Sipariş numarası (PO-10482)</td></tr>\n    <tr><th>Aktivite (Activity)</th><td>Gerçekleşen adımın adı.</td><td>\"Sipariş oluşturuldu\", \"Finans onayı\"</td></tr>\n    <tr><th>Zaman Damgası (Timestamp)</th><td>Adımın tarih ve saati.</td><td>21.03 16:05:22</td></tr>\n    <tr><th>Ek nitelikler (isteğe bağlı)</th><td>Analizi zenginleştiren bilgiler.</td><td>Tedarikçi, tutar, malzeme grubu, fabrika, kullanıcı rolü</td></tr>\n  </tbody>\n</table></div>\n<h3>3. Veriyi çıkarın ve doğrulayın</h3>\n<ul>\n  <li>BT ile birlikte ERP tablolarından ilgili kayıtları çıkarın; çoğu araçta yaygın ERP'ler için hazır bağlayıcılar bulunur, ama alan eşleştirmesi yine de emek ister.</li>\n  <li>Saat dilimi, eksik zaman damgası, tekrarlanan kayıt ve test kayıtlarını temizleyin.</li>\n  <li>İş tarafından birinin 10-20 örnek siparişi sistemde tek tek açıp günlükle karşılaştırması, veri hatalarını erkenden yakalamanın en ucuz yoludur.</li>\n</ul>\n<h3>4. Keşif ve uygunluk kontrolü</h3>\n<ul>\n  <li><strong>Süreç keşfi (Process Discovery):</strong> Gerçek akış haritasını ve varyantları (aynı işin farklı yolları) görün.</li>\n  <li><strong>Uygunluk kontrolü (Conformance Checking):</strong> Gerçek akışı tanımlı süreçle karşılaştırın: onay atlanan siparişler, siparişten önce girilen faturalar, sonradan değiştirilen fiyatlar.</li>\n  <li><strong>Darboğaz analizi:</strong> En uzun bekleme hangi adımlar arasında, hangi tedarikçi veya fabrikada yoğunlaşıyor?</li>\n</ul>\n<h3>5. Aksiyon ve ölçüm</h3>\n<p>Her bulgu için bir sahip, bir aksiyon ve bir hedef metrik belirleyin (ör. \"finans onayı için 3 günlük hizmet seviyesi; aşan siparişlerde otomatik hatırlatma\"). Pilotun sonunda aynı metriği yeniden ölçün.</p>\n<div class=\"callout\"><h4>KVKK ve çalışan rızası notu</h4><p>Olay günlüklerindeki kullanıcı adları ve özellikle görev madenciliğinin topladığı ekran verileri, 6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) kapsamında kişisel veridir. Genel çerçevede şunlara dikkat edin: çalışanlara amacı, kapsamı ve saklama süresini açıklayan bir aydınlatma metni sunun; yalnızca amaç için gerekli veriyi toplayın (ölçülülük), ekrandaki isim, TC kimlik no, IBAN gibi alanları maskeleyin; analizleri mümkün olduğunca anonim veya toplulaştırılmış raporlayın; erişimi sınırlayın. İş ilişkisindeki güç dengesizliği nedeniyle \"açık rıza\"nın her durumda geçerli bir dayanak olup olmayacağı tartışmalıdır; hangi hukuki dayanağa ve hangi bilgilendirmeye ihtiyaç duyduğunuzu başlamadan önce hukuk ve KVKK sorumlunuzla netleştirin. Varsa işyeri temsilcileri veya sendikayla önceden konuşun.</p></div>\n<div class=\"callout\"><h4>Sık yapılan hatalar</h4><ul>\n  <li>Soruyu netleştirmeden \"tüm süreçleri\" madencilikle taramak ve renkli ama aksiyonsuz haritalarla kalmak.</li>\n  <li>Veri çıkarma ve temizlemeyi bir haftalık iş sanmak; çoğu pilotta en uzun adım budur.</li>\n  <li>Bulguları kişileri suçlamak için kullanmak; bir kez olursa ekip bir daha gerçek veriyi paylaşmaz.</li>\n</ul></div>"
    }
  ],
  "quiz": [
    {
      "s": 1,
      "q": "Süreç madenciliği yazılımlarının temel veri kaynağı nedir?",
      "options": [
        "Çalışan mülakatları",
        "Beyaz tahtadaki akış şemaları",
        "Müşteri memnuniyet anketleri",
        "Kurumsal sistemlerin zaman damgalı olay günlükleri (Event Log)"
      ],
      "answer": 3,
      "explain": "ERP, WMS, TMS gibi sistemlerdeki her işlem zaman damgalı bir iz bırakır. Süreç madenciliği bu kayıtları okuduğu için sürecin olması gereken halini değil, gerçek halini gösterir."
    },
    {
      "s": 2,
      "q": "Bir siparişin aktarımındaki 48 saatlik boşluk, sistem dışında yapılan Excel ve e-posta işlerinden kaynaklanıyor. Bu boşlukta ne yapıldığını görünür kılmak için hangisi kullanılır?",
      "options": [
        "Süreç Madenciliği",
        "Dijital İkiz",
        "Görev Madenciliği",
        "RAG"
      ],
      "answer": 2,
      "explain": "Süreç madenciliği boşluğun varlığını gösterir ama içini göremez, çünkü işler sistem dışında yapılıyor. Görev madenciliği masaüstü etkileşimlerini analiz ederek o boşluğu doldurur."
    },
    {
      "s": 4,
      "q": "Bir süreç madenciliği pilotu için olay günlüğünde mutlaka bulunması gereken üç alan hangisidir?",
      "options": [
        "Vaka kimliği, aktivite ve zaman damgası",
        "Kullanıcı adı, departman ve unvan",
        "Ürün fotoğrafı, fiyat ve tedarikçi adı",
        "Yalnızca aktivite adları"
      ],
      "answer": 0,
      "explain": "Vaka kimliği adımları aynı iş öğesine bağlar, aktivite ne olduğunu, zaman damgası ne zaman olduğunu söyler. Bu üçü olmadan akış haritası ve süre analizi kurulamaz; diğer alanlar analizi yalnızca zenginleştirir."
    },
    {
      "s": 1,
      "q": "Analiz, satın alma siparişlerinin bir kısmında faturanın sipariş onayından önce sisteme girildiğini gösteriyor. Bu bulgu hangi analiz türünün tipik çıktısıdır?",
      "options": [
        "Talep tahmini",
        "Uygunluk kontrolü (Conformance Checking)",
        "Görev madenciliği",
        "İnce ayar (Fine-Tuning)"
      ],
      "answer": 1,
      "explain": "Uygunluk kontrolü gerçekleşen akışı tanımlı süreçle karşılaştırır ve kural dışı sıralamaları, atlanan onayları işaretler. Bu bulgular hem verimlilik hem iç kontrol açısından değerlidir."
    },
    {
      "s": 4,
      "q": "Depo planlama ekibinde görev madenciliği pilotu başlatmak istiyorsunuz. Başlamadan önce yapılması gereken en doğru adım hangisidir?",
      "options": [
        "Davranışlar değişmesin diye çalışanlara haber vermeden iki hafta kayıt almak.",
        "Yalnızca BT onayı almak; konu teknik olduğu için yeterlidir.",
        "Kayıtları kişisel performans primlerinde de kullanmayı planlamak.",
        "Aydınlatma metni hazırlamak, hassas alanları maskelemek, amacı ve saklama süresini sınırlamak ve hukuki dayanağı hukukçuyla netleştirmek."
      ],
      "answer": 3,
      "explain": "Ekran verileri KVKK kapsamında kişisel veridir. Şeffaflık, ölçülülük ve maskeleme hem yasal riski hem de güven kaybını önler. Gizli kayıt veya performans takibi pilotu ve gelecekteki tüm veri çalışmalarını tehlikeye atar."
    }
  ],
  "terms": [
    {
      "term": "Görev Madenciliği",
      "en": "Task Mining",
      "def": "Kullanıcı seviyesindeki tıklama, kopyala-yapıştır, Excel düzenlemesi ve ekran geçişlerini analiz ederek sistem dışındaki manuel işleri haritalandırma tekniği."
    },
    {
      "term": "Olay Günlüğü",
      "en": "Event Log",
      "def": "Kurumsal yazılımlarda gerçekleşen her işlemin en az vaka kimliği, aktivite ve zaman damgasıyla tutulan dijital kaydı; süreç madenciliğinin ham maddesidir."
    },
    {
      "term": "RPA",
      "en": "Robotic Process Automation",
      "def": "Ekran başında yapılan kural tabanlı, tekrarlayan manuel işlerin yazılım robotlarıyla otomatikleştirilmesi."
    },
    {
      "term": "Süreç Madenciliği",
      "en": "Process Mining",
      "def": "ERP, WMS, TMS gibi sistemlerin olay günlüklerini okuyarak süreçlerin gerçekte nasıl işlediğini, darboğazları ve sapmaları ortaya çıkaran teknik."
    },
    {
      "term": "Uygunluk Kontrolü",
      "en": "Conformance Checking",
      "def": "Süreç madenciliğinde gerçekleşen akışın tanımlı süreçle karşılaştırılması; atlanan onaylar, yanlış sıralı adımlar gibi sapmaların tespiti."
    },
    {
      "term": "Vaka Kimliği",
      "en": "Case ID",
      "def": "Olay günlüğünde takip edilen tek bir iş öğesini (ör. sipariş numarası) tanımlayan ve tüm adımları birbirine bağlayan alan."
    }
  ]
};
