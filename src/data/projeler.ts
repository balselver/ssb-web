// Projeler: ana sayfadaki kartlar ve (ileride) proje detay sayfaları buradan beslenir
import type { ImageMetadata } from 'astro'
import stokpanelGosterge from '../assets/portfoy/stokpanel-gosterge.png'

export interface Proje {
  // Adres için kısa ad: /projeler/stokpanel gibi
  slug: string
  ad: string
  // Projenin türü: kart üzerinde etiket olarak görünür
  tur: 'kisisel' | 'staj' | 'freelance' | 'bitirme'
  // Kartta görünen tek cümle
  ozet: string
  // Detayda görünen birkaç cümle
  aciklama: string
  teknolojiler: string[]
  // Teknik olarak öne çıkan işler
  oneCikanlar: string[]
  // Alınan güvenlik önlemleri: siber güvenlik yönünüzü destekler
  guvenlik: string[]
  // Ana sayfada üstte gösterilsin mi
  oneCikan: boolean
  github?: string
  canli?: string
  gorsel?: ImageMetadata
  gorselAlt?: string
  // Kod ya da görsel paylaşılamıyorsa nedeni
  not?: string
}

export const projeler: Proje[] = [
  {
    slug: 'stokpanel',
    ad: 'StokPanel',
    tur: 'kisisel',
    ozet: 'Küçük ve orta ölçekli işletmeler için rol bazlı stok takip paneli.',
    aciklama:
      'Ürünler, kategoriler, stok giriş-çıkışları, kritik stok uyarıları ve işlem geçmişi tek ekranda. Admin ve personel rolleri, telefonda rahat kullanılan tablolar.',
    teknolojiler: ['ASP.NET Core', '.NET 10', 'EF Core', 'SQL Server', 'React', 'TypeScript', 'xUnit'],
    oneCikanlar: [
      'Clean Architecture ve Vertical Slice yapısı',
      'DDD: stok kuralları domain katmanında, birim testli',
      "Domain event'lerle otomatik işlem geçmişi",
      'Aynı anda yapılan stok güncellemelerinde eşzamanlılık kontrolü',
      "React derlenip backend'e gömülü tek uygulama olarak yayın",
    ],
    guvenlik: [
      'ASP.NET Core Identity, HttpOnly ve SameSite=Strict oturum çerezi',
      '5 hatalı girişte 10 dakika hesap kilidi',
      "Yetki kontrolü backend'de: AdminOnly politikası, 401/403 ayrımı",
      "Yönetici şifresi kodda değil, User Secrets'ta",
    ],
    oneCikan: true,
    github: 'https://github.com/balselver/StokPanel',
    gorsel: stokpanelGosterge,
    gorselAlt: 'StokPanel gösterge ekranı: toplam ürün, kritik stok ve son hareketler',
  },
  {
    slug: 'linkhub',
    ad: 'LinkHub',
    tur: 'staj',
    ozet: 'Şirket içi web bağlantılarını tek portalda toplayan, rol bazlı yetkilendirmeli kurumsal uygulama.',
    aciklama:
      'Femaş Ferre yazılım stajımda geliştirdim. Kullanıcılar bağlantıları kategoriye göre görüp favorileyebiliyor, yönetici paneliyle bağlantılar, kategoriler ve kullanıcı rolleri yönetiliyor.',
    teknolojiler: ['.NET 9', 'ASP.NET Core', 'EF Core', 'SQL Server', 'React', 'TypeScript', 'OpenTelemetry', 'SigNoz'],
    oneCikanlar: [
      'Clean Architecture, Vertical Slice ve DDD',
      "Domain event'ler, değişiklikle aynı işlemde işlem geçmişine yazılıyor",
      "OpenTelemetry ile istek, SQL ve log kayıtları SigNoz'da izleniyor",
      'Her işlemde kullanıcı onayı isteyen ortak diyalog',
    ],
    guvenlik: [
      'Kayıt olan herkes normal kullanıcı: kimse kendini yönetici yapamıyor',
      'Rol değişince oturum en geç 1 dakikada yenileniyor',
      'Kullanıcı kimliği istekten değil, oturum çerezinden alınıyor',
    ],
    oneCikan: true,
    not: 'Şirket projesi olduğu için kod ve ekran görüntüleri paylaşılmıyor.',
  },
    {
    slug: 'rsa-ag-guvenligi',
    ad: 'RSA Temelli Ağ Güvenlik Uygulaması',
    tur: 'bitirme',
    ozet: 'RSA anahtar üretimi, şifreleme ve deşifrelemeyi adım adım gösteren masaüstü uygulaması.',
    aciklama:
      'Bitirme projem (Ocak 2025). Açık anahtarlı şifrelemenin her adımını büyük sayılarla uygulamalı olarak gösteriyor.',
    teknolojiler: ['C#', '.NET', 'Windows Forms', 'BigInteger'],
    oneCikanlar: [
      'Anahtar çifti üretimi',
      'Şifreleme ve deşifrelemenin adım adım gösterimi',
      'BigInteger ile büyük sayı aritmetiği',
    ],
    guvenlik: [],
    oneCikan: true,
  },
  {
    slug: 'ssb-web',
    ad: 'Bu site',
    tur: 'kisisel',
    ozet: 'Astro ile sıfırdan kodlanmış, Cloudflare üzerinde yayınlanan kişisel site.',
    aciklama:
      'Portfolyom ve küçük işletmelere yönelik web sitesi hizmetim. Hazır tema kullanılmadı, tasarım ve kod baştan yazıldı.',
    teknolojiler: ['Astro', 'TypeScript', 'CSS', 'Cloudflare Workers', 'Git', 'GitHub'],
    oneCikanlar: [
      'master / dev / feature dal akışı, pull request ve sürüm etiketleri',
      'Her dal için otomatik derleme ve önizleme ortamı',
      'Teknik SEO: site haritası, robots.txt, canonical, paylaşım görselleri',
      'Paylaşım görselleri bir betikle otomatik üretiliyor',
    ],
    guvenlik: [
      'Form anahtarı ortam değişkeninde, .env dosyası Git dışında',
      'İletişim formunda KVKK aydınlatma metni ve açık onay',
    ],
    oneCikan: true,
    github: 'https://github.com/balselver/ssb-web',
    canli: 'https://ssbweb.com.tr',
  },
  {
    slug: 'sektor-demolari',
    ad: 'Sektör demoları',
    tur: 'freelance',
    ozet: 'Berber randevu, iki dilli QR menü ve veteriner tanıtım sitesi örnekleri.',
    aciklama:
      'Küçük işletmelere teklif verirken gösterdiğim çalışan örnekler. Her biri farklı bir ihtiyaca odaklanıyor.',
    teknolojiler: ['Astro', 'TypeScript', 'CSS'],
    oneCikanlar: [
      'Türkçe / İngilizce dil geçişli menü',
      'Hizmet, gün ve saat seçimli randevu talep formu',
      'Çalışma saatine göre anlık açık / kapalı durumu',
    ],
    guvenlik: [],
    oneCikan: false,
    canli: '/hizmetler#portfoy',
  },
]

// Ana sayfadaki üst kartlar
export const oneCikanProjeler = projeler.filter((p) => p.oneCikan)