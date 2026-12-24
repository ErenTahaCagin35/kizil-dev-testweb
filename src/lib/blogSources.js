export const blogSourcesBySlug={
 'dijital-urun-dogru-soruyla-baslar':[
  {title:'User research in discovery',publisher:'GOV.UK Service Manual',url:'https://www.gov.uk/service-manual/user-research/user-research-in-discovery',note:'Kullanıcıların hedeflerini, mevcut davranışlarını ve karşılaştıkları sorunları keşif aşamasında araştırmak için rehber.'},
  {title:'How the discovery phase works',publisher:'GOV.UK Service Manual',url:'https://www.gov.uk/service-manual/agile-delivery/how-the-discovery-phase-works',note:'Çözüm geliştirmeden önce problemi, kısıtları ve fırsatları anlamaya yönelik keşif yaklaşımı.'}
 ],
 'isletmelerde-yapay-zeka-dogru-baslangic':[
  {title:'Artificial Intelligence Risk Management Framework (AI RMF 1.0)',publisher:'NIST',url:'https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-ai-rmf-10',note:'Yapay zekâ sistemlerinin tasarım, kullanım ve değerlendirme süreçlerinde güvenilirlik risklerini yönetmek için çerçeve.'},
  {title:'AI Risk Management Framework',publisher:'NIST',url:'https://www.nist.gov/itl/ai-risk-management-framework',note:'AI RMF kaynakları, uygulama rehberleri ve güncel çerçeve bilgileri.'}
 ],
 'hangi-is-surecleri-otomasyona-hazir':[
  {title:'Business process automation benefits and best practices',publisher:'Microsoft Power Automate',url:'https://www.microsoft.com/en-us/power-platform/products/power-automate/topics/business-process/business-process-automation-benefits',note:'Süreç haritalama, uygunluk değerlendirmesi, pilot uygulama ve kademeli ölçekleme için uygulama önerileri.'},
  {title:'Create and manage automated processes with Power Automate',publisher:'Microsoft Learn',url:'https://learn.microsoft.com/training/paths/create-manage-automated-processes-by-using-power-automate/',note:'Tetikleyici, eylem, koşullu mantık ve onay adımlarından oluşan otomasyon akışlarını öğrenmek için eğitim yolu.'}
 ],
 'ozel-yazilim-mi-hazir-saas-mi':[
  {title:'Guidance for Multi-Tenant Architectures on AWS',publisher:'AWS',url:'https://docs.aws.amazon.com/solutions/multi-tenant-architectures-on-aws/',note:'SaaS mimarisinde tenant izolasyonu, maliyet ve operasyonel karmaşıklık arasındaki teknik ödünleşimler.'},
  {title:'Build SaaS on AWS',publisher:'AWS',url:'https://aws.amazon.com/saas/build/',note:'SaaS ürünlerinde tenant izolasyonu, kimlik, onboarding, gözlemlenebilirlik ve maliyet yönetimi konuları.'}
 ]
}

export function getBlogSources(slug){return blogSourcesBySlug[slug]||[]}
