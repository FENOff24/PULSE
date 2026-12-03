# PULSE - Müzik Keşif Platformu

**PULSE**, kullanıcıların yeni müzikler keşfetmesini, şarkılar hakkında yapılan analizleri incelemesini ve topluluk trendlerini takip etmesini sağlayan web tabanlı bir platformdur.

Bu proje, **BLM2537 Ağ Tabanlı Programlamaya Giriş** dersi dönem projesi kapsamında geliştirilmektedir.

## Kullanılan Teknolojiler
- **HTML5** (Anlamsal etiketler, çok sayfalı yapı, tablolar ve formlar)
- **CSS3** (Saf CSS, CSS değişkenleri, Flexbox, Grid ve medya sorguları ile mobil uyum)
- **JavaScript** (Vanilla JS — DOM erişimi, olay dinleyicileri ve koşullu yapılar)
- **Veri Saklama:** Tarayıcı `localStorage` *(Harici bir veritabanı kurulumu gerektirmez, ilerleyen haftalarda eklenecektir)*

## Dosya Yapısı
- `index.html` — Anasayfa ve proje tanıtımı
- `kesfet.html` — Müziklerin ve topluluk trendlerinin listelendiği tablo sayfası
- `ekle.html` — Yeni şarkı ekleme ve puanlama formu
- `iletisim.html` — Geri bildirim ve iletişim formu
- `PULSE.css` — Tüm sayfalar için ortak harici stil dosyası ve karanlık mod kuralları
- `PULSE.js` — Sayfa etkileşimlerini yöneten harici JavaScript dosyası

## 5. Hafta Güncellemeleri (JavaScript'e Giriş)
- Harici `PULSE.js` dosyası oluşturularak tüm HTML sayfalarına `defer` özelliği ile bağlandı.
- Tüm sayfalardaki üst menüye (`<header>`) **Karanlık / Aydınlık Mod** geçiş düğmesi (`#tema`) eklendi.
- `document.querySelector`, `addEventListener("click", ...)`, `classList.toggle`, `classList.contains` ve `if / else` yapıları kullanılarak tema değiştirme etkileşimi yazıldı.
- `PULSE.css` dosyasına `body.karanlik` sınıfı ve koyu tema renk değişkenleri eklendi.

## Kurulum ve Çalıştırma Adımları
Projede herhangi bir sunucu (arka uç) veya harici veritabanı bulunmadığı için ekstra bir kuruluma gerek yoktur. Projeyi çalıştırmak için aşağıdaki adımları izleyin:

1. Bu depoyu bilgisayarınıza indirin (ZIP olarak indirebilir veya `git clone` komutunu kullanabilirsiniz).
2. İndirdiğiniz proje klasörünü **Visual Studio Code (VS Code)** ile açın.
3. VS Code eklentileri (Extensions) menüsünden **Live Server** eklentisinin kurulu olduğundan emin olun.
4. Klasör içindeki `index.html` dosyasına sağ tıklayın ve **"Open with Live Server"** seçeneğine tıklayın.
5. Proje, varsayılan tarayıcınızda otomatik olarak açılacaktır (Örn: `http://127.0.0.1:5500/index.html`).

> **Not:** Uygulamada ilerleyen haftalarda eklenecek veri ekleme, güncelleme ve silme işlemleri tarayıcının yerel hafızasında (`localStorage`) tutulacaktır; harici veritabanı kurulumuna ihtiyaç yoktur. (Mevcut aşamada sayfa yenilendiğinde tema tercihi varsayılan aydınlık moda döner.)
