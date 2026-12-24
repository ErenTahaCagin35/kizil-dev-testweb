import {getBlogArticle} from './blogArticles.js'
import {getSectorSolution} from './sectorSolutions.js'
import {getCaseStudy} from './caseStudies.js'
import {getBlogCategoryBySlug,getBlogTagBySlug} from './blogTaxonomy.js'
export const routeMetadata ={
   "/":{title:"kızıl.dev — Fikirden teknolojiye",description:"Özel yazılım, yapay zekâ ve otomasyonla işletmeler için akıllı dijital ürünler ve sürdürülebilir sistemler geliştiriyoruz."},
   "/hizmetler":{title:"Hizmetlerimiz — kızıl.dev",description:"Özel yazılım, yapay zekâ, otomasyon, dijital ürün, web ve e-ticaret çözümlerimizi keşfedin."},
   "/calismalar":{title:"Çalışmalar & ürün laboratuvarı — kızıl.dev",description:"kızıl.dev ürün prototiplerini, etkileşimli demolarını ve teknik çalışmalarını keşfedin."},
   "/notlar":{title:"Teknoloji notları — kızıl.dev",description:"Yazılım, ürün geliştirme, yapay zekâ ve otomasyon üzerine pratik notlar."},
   "/dokumanlar":{title:"Kurumsal dokümanlar — kızıl.dev",description:"kızıl.dev kurumsal tanıtım dokümanlarını, hizmet alanlarını ve çalışma yaklaşımını inceleyin."},
   "/referanslar":{title:"Referanslar ve konsept senaryoları — kızıl.dev",description:"kızıl.dev dijital ürün yaklaşımını örnekleyen temsili çözüm senaryolarını inceleyin. Gerçek müşteri referansı değildir."},
   "/sss":{title:"Sık sorulan sorular — kızıl.dev",description:"kızıl.dev hizmetleri, proje süreci, teknik yaklaşımı ve destek modeli hakkında sık sorulan soruların yanıtlarını keşfedin."},
   "/teknoloji-sozlugu":{title:"Teknoloji sözlüğü — yazılım, yapay zekâ ve altyapı kavramları | kızıl.dev",description:"API, yapay zekâ, otomasyon, bulut ve dijital ürün dünyasındaki teknoloji kavramlarını sade açıklamalar ve örneklerle keşfedin."},
   "/blog":{title:"Blog — yazılım, yapay zekâ ve dijital ürünler | kızıl.dev",description:"Yazılım, yapay zekâ, otomasyon ve dijital ürün geliştirme üzerine rehberler, fikirler ve teknoloji notları."},
   "/sektorler":{title:"Sektörel çözümler — kızıl.dev",description:"Perakende, saha operasyonları, profesyonel hizmetler, üretim ve lojistik için dijital çözüm yaklaşımlarını keşfedin."},
   "/surec":{title:"Çalışma sürecimiz — kızıl.dev",description:"Keşiften tasarıma, geliştirmeden teslim ve sürekli gelişime kızıl.dev çalışma yaklaşımı."},
   "/developer-mode":{title:"Developer Mode — kızıl.dev",description:"kızıl.dev teknoloji yığınını, frontend mimarisini ve geliştirme ilkelerini etkileşimli bir alanda keşfedin."},
   "/teknoloji-duvari":{title:"İnteraktif teknoloji duvarı — kızıl.dev",description:"kızıl.dev teknoloji ve yetkinlik alanlarını kategorilere göre keşfedin; araçların hangi problemlerde kullanıldığını inceleyin."},
   "/how-we-build":{title:"How We Build — kızıl.dev",description:"Bir fikrin keşiften stratejiye, tasarımdan mühendislik ve yayına uzanan ürün geliştirme yolculuğunu keşfedin."},
   "/manifesto":{title:"Dijital manifesto — kızıl.dev",description:"kızıl.dev değerlerini, üretim felsefesini ve teknolojiye yaklaşımını dijital manifestosunda keşfedin."},
   "/marka-hikayemiz":{title:"Marka hikâyemiz — kızıl.dev",description:"kızıl.dev'in bağımsız teknoloji stüdyosundan ürün ekosistemine uzanan marka yolculuğunu keşfedin."},
   "/urun-ekosistemi":{title:"Ürün ekosistemi — kızıl.dev",description:"SahaLink, RENEK ve Kızıl Intelligence ürün kimliklerini ve kızıl.dev ile ilişkilerini keşfedin."},
   "/tasarim-sistemi":{title:"Design System Explorer — kızıl.dev",description:"Kızıl.dev ve ürün ailesinin renk paletlerini, tipografi ölçeğini ve arayüz bileşenlerini interaktif olarak keşfedin."},
   "/hizmet-karsilastir":{title:"Hizmet karşılaştırma — kızıl.dev",description:"kızıl.dev hizmetlerini karşılaştırın."}, "/cozum-bulucu":{title:"Akıllı çözüm bulucu — kızıl.dev",description:"İşletmeniz için uygun dijital çözüm yolunu keşfedin."}, "/proje-sihirbazi":{title:"Proje sihirbazı — kızıl.dev",description:"Projenizin kapsamını adım adım oluşturun."}, "/teklif":{title:"Teklif konfigüratörü — kızıl.dev",description:"İhtiyaçlarınıza göre proje kapsamı oluşturun."}, "/verimlilik":{title:"Verimlilik hesaplayıcısı — kızıl.dev",description:"Manuel iş yükünüzün zaman ve maliyet etkisini hesaplayın."}, "/crm-simulatoru":{title:"CRM simülatörü — kızıl.dev",description:"Örnek CRM satış akışını deneyimleyin."}, "/otomasyon-olusturucu":{title:"Otomasyon akışı oluşturucu — kızıl.dev",description:"Örnek otomasyon iş akışınızı tasarlayın."}, "/teknoloji-mimarisi":{title:"Teknoloji mimarisi — kızıl.dev",description:"Modern dijital ürün mimarisini keşfedin."}, "/ai-asistan":{title:"kızıl.dev AI asistanı — demo",description:"kızıl.dev AI keşif asistanı frontend demosu."}, "/baslangic-merkezi":{title:"Proje başlangıç merkezi — kızıl.dev",description:"Projeniz için interaktif araçları keşfedin."},
   "/cozumler":{title:"İşletmeniz için dijital çözümler — kızıl.dev",description:"Saha operasyonları, yönetim raporları, yapay zekâ ve müşteri deneyimi için ihtiyacınıza uygun çözümler."},
   "/urunler":{title:"Ürünlerimiz — kızıl.dev",description:"SahaLink saha operasyonları platformunu ve kızıl.dev ürün ekosistemini keşfedin."},
   "/hakkimizda":{title:"Hakkımızda — kızıl.dev",description:"kızıl.dev yaklaşımını, üretim ilkelerini ve strateji, tasarım ve mühendislik modelini tanıyın."},
   "/demo-randevu":{title:"Demo görüşmesi — kızıl.dev",description:"kızıl.dev ile tanışma görüşmesi için örnek tarih, saat ve konu seçimi yapın. Bu arayüz gerçek rezervasyon oluşturmaz."},
   "/iletisim":{title:"İletişim — kızıl.dev",description:"Dijital ürün, özel yazılım veya otomasyon fikrinizi kızıl.dev ekibiyle konuşun."},
   "/giris":{title:"Müşteri girişi — kızıl.dev",description:"kızıl.dev müşteri çalışma alanı."},
   "/admin-giris":{title:"Yönetici girişi — kızıl.dev",description:"kızıl.dev yönetim alanı."},
   "/destek":{title:"Destek merkezi — kızıl.dev",description:"Projeler, destek talepleri ve çalışma süreçleri hakkında yardım alın."},
   "/gizlilik":{title:"Gizlilik politikası — kızıl.dev",description:"kızıl.dev gizlilik ve veri işleme bilgilendirmesi."},
   "/kvkk-aydinlatma":{title:"KVKK aydınlatma metni — kızıl.dev",description:"Kişisel verilerin işlenmesine ilişkin aydınlatma taslağı."},
   "/cerezler":{title:"Çerez politikası — kızıl.dev",description:"kızıl.dev çerez ve tarayıcı depolama bilgilendirmesi."},
   "/kosullar":{title:"Kullanım koşulları — kızıl.dev",description:"kızıl.dev web sitesi kullanım koşulları."}
  }

export function getRouteMetadata(pathname){
 if(routeMetadata[pathname])return routeMetadata[pathname]
 const casePrefix='/referanslar/'
 if(pathname.startsWith(casePrefix)){const item=getCaseStudy(pathname.slice(casePrefix.length));if(item)return {title:item.sector+' — '+item.title+' | Konsept senaryo — kızıl.dev',description:item.summary}}
 const sectorMatch=pathname.match(/^\/sektorler\/([a-z0-9-]+)$/i)
 if(sectorMatch){const sector=getSectorSolution(sectorMatch[1]);if(sector)return {title:sector.name+' için dijital çözümler | kızıl.dev',description:sector.summary}}
 const categoryMatch=pathname.match(/^\/blog\/kategori\/([a-z0-9-]+)$/i)
 if(categoryMatch){const category=getBlogCategoryBySlug(categoryMatch[1]);if(category)return {title:category.name+' kategorisi — Blog | kızıl.dev',description:category.name+' kategorisindeki yazılım, ürün ve teknoloji içeriklerini keşfedin.'}}
 const tagMatch=pathname.match(/^\/blog\/etiket\/([a-z0-9-]+)$/i)
 if(tagMatch){const tag=getBlogTagBySlug(tagMatch[1]);if(tag)return {title:'#'+tag.name+' — Blog etiketi | kızıl.dev',description:'“'+tag.name+'” etiketiyle eşleşen yazıları ve ilgili rehberleri keşfedin.'}}
 const blogMatch=pathname.match(/^\/blog\/([a-z0-9-]+)$/i)
 if(blogMatch){const article=getBlogArticle(blogMatch[1]);if(article)return {title:article.title+' | kızıl.dev Blog',description:article.description}}
 const serviceSlugs=new Set(['ozel-yazilim','yapay-zeka','otomasyon','dijital-urunler','web-eticaret','teknik-danismanlik'])
 if(/^\/hizmetler\/[a-z0-9-]+$/i.test(pathname)&&serviceSlugs.has(pathname.split('/')[2]))return {title:'Hizmet detayları — kızıl.dev',description:'kızıl.dev özel yazılım, yapay zekâ, otomasyon ve dijital ürün hizmetlerinin kapsamını keşfedin.'}
 if(pathname==='/panel'||pathname.startsWith('/panel/'))return {title:'Müşteri çalışma alanı — kızıl.dev',description:'Projelerinizi, görevlerinizi, dosyalarınızı ve destek süreçlerinizi yönetin.'}
 if(pathname==='/admin'||pathname.startsWith('/admin/'))return {title:'Yönetim merkezi — kızıl.dev',description:'kızıl.dev demo yönetim ve operasyon çalışma alanı.'}
 return {title:'Sayfa bulunamadı — kızıl.dev',description:'Aradığınız sayfa bulunamadı. kızıl.dev ana sayfasına dönün.'}
}
