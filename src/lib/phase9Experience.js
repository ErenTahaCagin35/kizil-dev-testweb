export const technologyCategories=['Tümü','Frontend','Backend','AI & Otomasyon','Altyapı','Kalite']

export const technologyItems=[
 {id:'react',name:'React',category:'Frontend',type:'UI ENGINEERING',description:'Bileşen tabanlı arayüzler, durum yönetimi ve yeniden kullanılabilir kullanıcı deneyimleri oluşturmak için kullanılır.'},
 {id:'vite',name:'Vite',category:'Frontend',type:'BUILD TOOLING',description:'Geliştirme deneyimini hızlandıran ve üretim derlemesini optimize eden modern frontend araç zinciri.'},
 {id:'javascript',name:'JavaScript',category:'Frontend',type:'APPLICATION LOGIC',description:'Etkileşimleri, arayüz davranışlarını ve tarayıcı tarafındaki uygulama mantığını çalıştırır.'},
 {id:'css',name:'CSS Systems',category:'Frontend',type:'VISUAL SYSTEMS',description:'Responsive yerleşimler, tasarım tokenları, tipografi ve hareket sistemleriyle tutarlı arayüzler kurar.'},
 {id:'laravel',name:'Laravel',category:'Backend',type:'APPLICATION FRAMEWORK',description:'İhtiyaca göre API, iş kuralları, kuyruklar ve yönetim panelleri için değerlendirilen PHP tabanlı uygulama çatısı.'},
 {id:'php',name:'PHP',category:'Backend',type:'SERVER-SIDE ENGINEERING',description:'İş uygulamalarının sunucu tarafındaki servis ve entegrasyon katmanlarında kullanılabilen programlama dili.'},
 {id:'api',name:'REST API',category:'Backend',type:'SERVICE INTEGRATION',description:'Frontend, backend ve harici sistemler arasında açık sözleşmelere dayanan veri alışverişi sağlar.'},
 {id:'llm',name:'LLM & AI Agents',category:'AI & Otomasyon',type:'INTELLIGENCE',description:'Dil modeli ve araç kullanımını birleştirerek bilgiye erişim, içerik işleme ve görev otomasyonu senaryoları oluşturur.'},
 {id:'rag',name:'RAG',category:'AI & Otomasyon',type:'KNOWLEDGE SYSTEMS',description:'Dil modeli yanıtlarını seçilmiş kaynaklarla destekleyen bilgi erişim ve bağlam zenginleştirme yaklaşımı.'},
 {id:'workflow',name:'Workflow Automation',category:'AI & Otomasyon',type:'PROCESS DESIGN',description:'Tekrarlanan operasyon adımlarını tetikleyiciler, koşullar ve entegrasyonlarla düzenlenebilir akışlara dönüştürür.'},
 {id:'cloudflare',name:'Cloudflare Pages',category:'Altyapı',type:'WEB DELIVERY',description:'Statik ve frontend uygulamalarını edge ağı üzerinden yayınlamak için kullanılan dağıtım platformu.'},
 {id:'github',name:'GitHub Actions',category:'Altyapı',type:'CONTINUOUS INTEGRATION',description:'Kod değişikliklerini otomatik kalite kontrolleri, testler ve üretim derlemesiyle doğrulamaya yardımcı olur.'},
 {id:'playwright',name:'Playwright',category:'Kalite',type:'BROWSER AUTOMATION',description:'Gerçek tarayıcı akışlarını masaüstü ve mobil ekran ölçülerinde otomatik doğrulamaya yardımcı olur.'},
 {id:'a11y',name:'Accessibility',category:'Kalite',type:'INCLUSIVE UX',description:'Klavye, ekran okuyucu, kontrast ve hareket tercihlerini tasarımın doğal parçası olarak ele alır.'}
]

export const buildStages=[
 {id:'discovery',number:'01',title:'Keşif',label:'PROBLEM FIRST',detail:'Beklentileri, kısıtları ve başarı ölçütlerini birlikte netleştiririz. Önce problemi tarif eder, sonra çözüm alanını belirleriz.',output:'İhtiyaç özeti · Kapsam · Öncelikler'},
 {id:'strategy',number:'02',title:'Strateji',label:'CLEAR DIRECTION',detail:'Riskleri, bağımlılıkları ve en anlamlı ilk teslimatı değerlendirerek uygulanabilir bir yol haritası çıkarırız.',output:'Ürün yönü · Yol haritası · Teknik kararlar'},
 {id:'design',number:'03',title:'Deneyim tasarımı',label:'DESIGN WITH INTENT',detail:'Bilgi mimarisi, kullanıcı akışları, görsel dil ve erişilebilir etkileşimler birlikte ele alınır.',output:'Akışlar · Arayüz sistemi · Prototip'},
 {id:'engineering',number:'04',title:'Mühendislik',label:'BUILD WITH PURPOSE',detail:'Bileşenleri, servis sınırlarını ve veri davranışlarını tanımlı sorumluluklarla uygular; düzenli gözden geçiririz.',output:'Çalışan ürün parçaları · Kod incelemesi'},
 {id:'validation',number:'05',title:'Doğrulama',label:'QUALITY BY DESIGN',detail:'Birim, entegrasyon ve tarayıcı senaryolarıyla beklenen davranışı doğrular; bulunan sorunları düzeltiriz.',output:'Test sonuçları · Düzeltmeler · Kabul kontrolü'},
 {id:'delivery',number:'06',title:'Yayın & gelişim',label:'SHIP AND EVOLVE',detail:'Yayın sonrası izlenecek sinyalleri, destek yolunu ve bir sonraki geliştirme adımlarını netleştiririz.',output:'Yayın planı · Geri bildirim · İyileştirme listesi'}
]
