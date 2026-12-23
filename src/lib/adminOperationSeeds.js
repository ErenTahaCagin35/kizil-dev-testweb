export const tasksSeed=[
 {id:1,title:'SahaLink dashboard son düzenlemeleri',project:'SahaLink Platform',customerId:'studio',owner:'Eren',date:'23 Ara',status:'doing',priority:'Yüksek'},
 {id:2,title:'Mobil görünüm kontrolü',project:'SahaLink Platform',customerId:'studio',owner:'Tasarım ekibi',date:'24 Ara',status:'review',priority:'Orta'},
 {id:3,title:'API dokümantasyon taslağı',project:'Operasyon otomasyonu',customerId:'atlas',owner:'Geliştirme',date:'27 Ara',status:'todo',priority:'Orta'},
 {id:4,title:'İçerik son kontrolü',project:'Kurumsal web deneyimi',customerId:'nova',owner:'Web ekibi',date:'28 Ara',status:'todo',priority:'Orta'}
]

export const eventsSeed=[
 {id:'ev-1',date:'2026-12-22',time:'14:00',title:'Haftalık proje değerlendirmesi',kind:'Toplantı',customerId:'studio'},
 {id:'ev-2',date:'2026-12-24',time:'11:30',title:'Mobil arayüz incelemesi',kind:'İnceleme',customerId:'studio'},
 {id:'ev-3',date:'2026-12-28',time:'15:00',title:'Teslimat öncesi kontrol',kind:'Kontrol',customerId:'nova'},
 {id:'ev-4',date:'2027-01-05',time:'10:00',title:'Ocak planlama toplantısı',kind:'Toplantı',customerId:'atlas'}
]

export const planSeed={
 'SahaLink Platform':{customerId:'studio',progress:78,steps:[['Keşif ve analiz','Tamamlandı','01 Ara 2026','İhtiyaçlar ve kapsam netleştirildi.',100],['UX/UI tasarım','Tamamlandı','08 Ara 2026','Temel ekran akışları ve görsel dil onaylandı.',100],['Frontend geliştirme','Devam ediyor','15 Ara 2026','Responsive arayüzler ve etkileşimler geliştiriliyor.',78],['Entegrasyon ve test','Planlandı','26 Ara 2026','Senaryolar, hata kontrolleri ve kabul testleri.',20],['Teslim ve yayın','Planlandı','05 Oca 2027','Son kontrollerin ardından teslim planlanıyor.',0]]},
 'Kurumsal web deneyimi':{customerId:'nova',progress:92,steps:[['Keşif ve içerik','Tamamlandı','02 Ara 2026','İçerik ve sayfa kapsamı netleştirildi.',100],['Arayüz tasarımı','Tamamlandı','09 Ara 2026','Sayfa tasarımları onaylandı.',100],['Frontend geliştirme','Tamamlandı','16 Ara 2026','Responsive sayfalar tamamlandı.',100],['Son inceleme','Devam ediyor','24 Ara 2026','Son içerik ve mobil kontroller yapılıyor.',92],['Yayın ve teslim','Planlandı','28 Ara 2026','Yayın öncesi son kontroller.',0]]},
 'Operasyon otomasyonu':{customerId:'atlas',progress:18,steps:[['Süreç analizi','Tamamlandı','12 Ara 2026','Mevcut operasyon akışı incelendi.',100],['Akış tasarımı','Devam ediyor','22 Ara 2026','Otomasyon senaryoları tasarlanıyor.',35],['Geliştirme','Planlandı','29 Ara 2026','Entegrasyon ve otomasyon adımları.',0],['Test','Planlandı','06 Oca 2027','Senaryo testleri ve doğrulama.',0],['Teslim','Planlandı','12 Oca 2027','Kullanıma hazırlık ve devir.',0]]},
 'Lojistik operasyon portalı':{customerId:'mavi',progress:12,steps:[['İhtiyaç analizi','Devam ediyor','22 Ara 2026','Operasyon gereksinimleri toplanıyor.',12],['UX/UI tasarım','Planlandı','30 Ara 2026','Arayüz akışları hazırlanacak.',0],['Geliştirme','Planlandı','12 Oca 2027','Portal modülleri geliştirilecek.',0]]}
}
