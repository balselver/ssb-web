// Kişisel bilgiler: ana sayfa, sayfa başlıkları ve iletişim buradan beslenir
import { iletisim } from './iletisim'

export const profil = {
  ad: 'Sema Selver Bal',

  // Ana unvan: kariyer yönü değişince yalnızca burayı güncelleyin
  unvan: 'Full Stack Developer',

    // Unvanın altındaki yön cümlesi: CV ile aynı dili konuşur
  odak: 'Siber güvenlik, ağ ve sunucu altyapısı odaklı',

  // Ana sayfadaki kısa tanıtım paragrafı
  ozet:
    "2026'da Erciyes Üniversitesi Bilgisayar Mühendisliği'nden mezun oldum. React, TypeScript ve ASP.NET Core ile uçtan uca web uygulamaları geliştiriyorum. Şimdi bu deneyimi uygulama güvenliği ve siber güvenlik alanına taşıyorum.",

  konum: 'Kayseri',

  // E-posta tek yerde: iletisim.ts'teki adres kullanılır
  eposta: iletisim.eposta,

  egitim: {
    okul: 'Erciyes Üniversitesi',
    bolum: 'Bilgisayar Mühendisliği',
    derece: 'Lisans',
    mezuniyet: 2026,
  },

  // Bağlantılar hazır olunca doldurun: boş kalanlar sitede gösterilmez
  baglantilar: {
    github: 'https://github.com/balselver',
    linkedin: 'https://www.linkedin.com/in/sema-selver-bal-64a012197',
  },

  // Şu an çalıştığınız konular: başladıkça ekleyin, boş liste bölümü gizler
  // Örnek: 'Web uygulama güvenliği (OWASP Top 10)'
  ogreniyorum: [] as string[],
}