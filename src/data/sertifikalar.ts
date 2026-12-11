
export interface Sertifika {
  ad: string
  kurum: string

  tarih: string

  tur: 'katilim' | 'basari'

  no: string

  konu: string

  dogrulama?: string

  dosya?: string
}

const tumSertifikalar: Sertifika[] = [
  {
    ad: 'Versiyon Kontrolleri: Git ve GitHub',
    kurum: 'BTK Akademi',
    tarih: '2026-11-23',
    tur: 'katilim',
    no: 'ddea9924-f696-44e3-bfb8-b1f1a43fad25',
    konu: 'Git',
    dosya: '/sertifikalar/git-ve-github.pdf',
  },
  {
    ad: 'Algoritma ve Veri Yapıları İleri Seviye',
    kurum: 'BTK Akademi',
    tarih: '2026-10-27',
    tur: 'katilim',
    no: 'f17a2011-0a22-40a9-b149-a7ebda85fec5',
    konu: 'Algoritma',
    dosya: '/sertifikalar/algoritma-veri-yapilari-ileri.pdf',
  },
  {
    ad: 'Algoritma Programlama ve Veri Yapılarına Giriş',
    kurum: 'BTK Akademi',
    tarih: '2026-04-08',
    tur: 'katilim',
    no: 'qKrhmqnwwk',
    konu: 'Algoritma',
    dosya: '/sertifikalar/algoritma-veri-yapilari-giris.pdf',
  },
  {
    ad: 'Veri Bilimine Giriş',
    kurum: 'Techcareer.net',
    tarih: '2025-10-14',
    tur: 'basari',
    no: 'CERT-MGQNHGRV-1EWMQI',
    konu: 'Veri Bilimi',
    dogrulama: 'https://techcareernet-certificate.vercel.app/certificate/CERT-MGQNHGRV-1EWMQI',
    dosya: '/sertifikalar/veri-bilimine-giris.pdf',
  },
  {
    ad: 'HTML5 ile Web Geliştirme',
    kurum: 'BTK Akademi',
    tarih: '2025-09-10',
    tur: 'katilim',
    no: 'pKmhK610vO',
    konu: 'Web',
    dosya: '/sertifikalar/html5-web-gelistirme.pdf',
  },
  {
    ad: 'Bilgi Teknolojilerine Giriş',
    kurum: 'BTK Akademi',
    tarih: '2022-10-27',
    tur: 'katilim',
    no: 'kK1hVAqZL4',
    konu: 'Temel BT',
    dosya: '/sertifikalar/bilgi-teknolojilerine-giris.pdf',
  },
]

// Tarihe göre azalan sıralama: ISO tarihler metin olarak karşılaştırılabilir
export const sertifikalar = [...tumSertifikalar].sort((a, b) => b.tarih.localeCompare(a.tarih))

// Ekranda gösterilecek tarih: "23 Kasım 2026"
export function tarihYaz(tarih: string) {
  return new Date(tarih + 'T00:00').toLocaleDateString('tr-TR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}