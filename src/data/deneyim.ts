// Staj ve iş deneyimi: en yeni en üstte gösterilir
export interface Deneyim {
  rol: string
  kurum: string
  // Ay bilgisi YYYY-AA biçiminde: sıralama ve gösterim buna göre yapılır
  baslangic: string
  bitis: string
  konum: string
  // Ne yaptığınızı anlatan kısa maddeler
  maddeler: string[]
}

const tumDeneyimler: Deneyim[] = [
  {
    rol: 'Yazılım Geliştirme Stajyeri',
    kurum: 'Femaş Metal San. ve Tic. A.Ş. (Ferre)',
    baslangic: '2026-10',
    bitis: '2026-11',
    konum: 'Kayseri',
    maddeler: [
      'Kurum içi bağlantıları tek portalda toplayan, kullanıcı girişli ve yönetim panelli LinkHub uygulamasını şartnameden yayına kadar geliştirdim.',
      '.NET 9 ile Clean Architecture, Vertical Slice, DDD ve EDD; EF Core ve MSSQL ile veritabanı tasarımı ve migration\'lar.',
      'ASP.NET Core Identity ile rol ve politika tabanlı yetkilendirme, hesap kilitleme, HttpOnly/SameSite çerez güvenliği.',
      'React + TypeScript ön yüz, xUnit birim testleri, OpenTelemetry ve SigNoz ile izleme.',
    ],
  },
  {
    rol: 'Bilgi Teknolojileri Stajyeri',
    kurum: 'BOTAŞ 3. Bölge Müdürlüğü',
    baslangic: '2026-03',
    bitis: '2026-04',
    konum: 'Kayseri',
    maddeler: [
      'SCADA üzerinden vana istasyonlarının günlük durum ve alarm kontrollerini yaptım.',
      'Yanlış alarmları gidermek için fotosel tabanlı kapak denetim sistemini ekiple birlikte fizibiliteden sahada devreye almaya kadar yürüttüm.',
      'Windows 11 Enterprise geçişi: Sysprep ile master imaj, SSD klonlama, TPM/Secure Boot, Active Directory.',
      'Veri merkezi altyapısı inceleme: UPS, yüksek erişilebilir firewall, switch, ODF.',
    ],
  },
]

// En yeni deneyim en üstte
export const deneyimler = [...tumDeneyimler].sort((a, b) => b.baslangic.localeCompare(a.baslangic))

// "2026-10" → "Ekim 2026"
export function ayYaz(ay: string) {
  return new Date(ay + '-01T00:00').toLocaleDateString('tr-TR', {
    month: 'long',
    year: 'numeric',
  })
}