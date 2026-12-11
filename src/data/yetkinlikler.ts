// Yetkinlikler: CV'deki gruplarla aynı
export interface YetkinlikGrubu {
  baslik: string
  ogeler: string[]
  // Kariyer yönünüzle ilgili gruplar sayfada vurgulanır
  vurgu?: boolean
}

export const yetkinlikler: YetkinlikGrubu[] = [
  {
    baslik: 'Güvenlik',
    ogeler: ['Rol / politika tabanlı yetkilendirme', 'Çerez güvenliği', 'Gizli bilgi yönetimi', 'RSA', 'KVKK'],
    vurgu: true,
  },
  {
    baslik: 'Sistem ve ağ',
    ogeler: ['Windows 11 dağıtımı', 'Sysprep', 'Active Directory', 'Firewall', 'Switch', 'SCADA'],
    vurgu: true,
  },
  {
    baslik: 'Back-end',
    ogeler: ['C#', '.NET 9', 'ASP.NET Core', 'EF Core', 'ASP.NET Core Identity'],
  },
  {
    baslik: 'Front-end',
    ogeler: ['React', 'TypeScript', 'Vite', 'Astro', 'HTML5', 'CSS', 'Tailwind CSS'],
  },
  {
    baslik: 'Veritabanı',
    ogeler: ['MSSQL', 'EF Core ile şema tasarımı ve migration'],
  },
  {
    baslik: 'Mimari',
    ogeler: ['Clean Architecture', 'Vertical Slice', 'DDD', 'EDD', 'OOP'],
  },
  {
    baslik: 'Test ve izleme',
    ogeler: ['xUnit', 'Swagger', 'OpenTelemetry', 'SigNoz'],
  },
  {
    baslik: 'Diğer',
    ogeler: ['Python', 'JavaScript', 'Git', 'GitHub', 'Cloudflare'],
  },
]

export const diller = [
  { dil: 'Türkçe', seviye: 'Ana dil' },
  { dil: 'İngilizce', seviye: 'B1' },
]