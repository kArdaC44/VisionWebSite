# International Vision University - Website

Uluslararası Vizyon Üniversitesi'nin resmi web sitesi. Modern, responsive ve çok dilli bir web sitesi.

## Özellikler

- Çok Dilli Destek: Türkçe, İngilizce, Makedonca ve Arnavutça dil desteği
- Responsive Tasarım: Tüm cihazlarda uyumlu görünüm
- Dark Mode: Karanlık ve aydınlık tema desteği
- Modern Tasarım: Animasyonlar ve geçiş efektleri
- SEO Optimizasyonu: Arama motoru optimizasyonu
- Performans: Hızlı yükleme ve optimize edilmiş kod

## Proje Yapısı

```
OkulNetSite/
├── index.html          # Ana sayfa
├── about.html          # Hakkımızda sayfası
├── news.html           # Haberler sayfası
├── gallery.html        # Galeri sayfası
├── videos.html         # Videolar sayfası
├── application.html    # Başvuru sayfası
├── css/
│   └── style.css       # Ana stil dosyası
├── js/
│   ├── script.js       # Ana JavaScript dosyası
│   └── languages.js    # Çok dilli destek dosyası
└── images/             # Görsel dosyaları
```

## Kurulum

1. Projeyi klonlayın veya indirin
2. Herhangi bir web sunucusunda çalıştırın (Live Server, XAMPP, vs.)
3. Tarayıcıda index.html dosyasını açın

### Yerel Sunucu ile Çalıştırma

```bash
# Python ile
python -m http.server 8000

# Node.js ile (http-server kuruluysa)
npx http-server

# PHP ile
php -S localhost:8000
```

## Kullanılan Teknolojiler

- HTML5: Semantik yapı
- CSS3: Modern stiller ve animasyonlar
- JavaScript (Vanilla): Framework kullanmadan saf JavaScript
- Google Fonts: Inter font ailesi
- Google Maps: Harita entegrasyonu

## Sayfalar

### Ana Sayfa (index.html)
- Hero bölümü
- Hakkımızda özeti
- Fakülteler
- Araştırma bölümü
- Haberler
- Öğrenci hizmetleri
- Akademik takvim
- Erasmus programları
- İletişim formu

### Hakkımızda (about.html)
- Rektör bilgileri
- Üniversite tarihçesi
- Organizasyon yapısı
- Önemli belgeler

### Diğer Sayfalar
- news.html: Haberler ve duyurular
- gallery.html: Fotoğraf galerisi
- videos.html: Video içerikleri
- application.html: Online başvuru formu

## Dil Desteği

Web sitesi 4 dilde tam destek sunmaktadır:

- Türkçe (TR): Varsayılan dil
- İngilizce (EN)
- Makedonca (MK)
- Arnavutça (SQ)

Dil değiştirme butonu navbar'da sağ üstte bulunmaktadır. Seçilen dil localStorage'da saklanır.

## Özellikler Detayı

### Çok Dilli Sistem
- Tüm sayfa içeriği çevrilir
- Form placeholder'ları çevrilir
- Navigasyon menüsü çevrilir
- Footer içeriği çevrilir

### Dark Mode
- Kullanıcı tercihi localStorage'da saklanır
- Tema değiştirme butonu navbar'da bulunur
- Tüm sayfalarda tutarlı tema desteği

### Responsive Tasarım
- Mobil cihazlar için optimize edilmiş
- Tablet görünümü
- Masaüstü görünümü
- Hamburger menü (mobil)

### Animasyonlar
- Scroll reveal animasyonları
- Parallax efektleri
- Hover efektleri
- Smooth scroll

### Carousel
- Otomatik geçiş
- Klavye navigasyonu (ok tuşları)
- Touch/swipe desteği
- Indicator'lar

## Özelleştirme

### Renkleri Değiştirme
CSS dosyasında CSS değişkenleri kullanılmaktadır. style.css dosyasını açıp :root bölümündeki renk değerlerini değiştirebilirsiniz.

### Çevirileri Düzenleme
js/languages.js dosyasında tüm çeviriler bulunmaktadır. Yeni çeviri eklemek için:

1. translations objesine yeni anahtar ekleyin
2. HTML'de data-i18n="anahtar.yolu" attribute'unu ekleyin

### Yeni Sayfa Ekleme
1. Yeni HTML dosyası oluşturun
2. Navbar ve footer'ı ekleyin
3. Gerekli script dosyalarını ekleyin
4. Çevirileri languages.js dosyasına ekleyin

## Notlar

- Tüm görseller images/ klasöründe bulunmaktadır
- Google Maps embed URL'i güncellenebilir
- Form gönderimi şu anda sadece frontend'de çalışmaktadır (backend entegrasyonu gerekebilir)

## Tarayıcı Desteği

- Chrome (son 2 versiyon)
- Firefox (son 2 versiyon)
- Safari (son 2 versiyon)
- Edge (son 2 versiyon)

## Lisans

Bu proje International Vision University için özel olarak geliştirilmiştir.

## Geliştirici Notları

### Önemli Dosyalar
- js/languages.js: Tüm çeviriler burada
- js/script.js: Ana JavaScript mantığı
- css/style.css: Tüm stiller

### Performans İpuçları
- Görseller optimize edilmelidir
- Lazy loading kullanılabilir
- CSS ve JS minify edilebilir

## İletişim

- Adres: Ul. Major C. Filiposki No.1, Gostivar – Kuzey Makedonya
- Telefon: +389 42 222 325
- E-Mail: info@vizyon.edu.mk
- Website: https://vizyon.edu.mk

---

© 2025 International Vision University. Tüm hakları saklıdır.

