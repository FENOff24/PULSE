# PULSE - Müzik Keşif Platformu

**PULSE**, kullanıcıların yeni müzikler keşfetmesini, şarkılar hakkında yapılan analizleri incelemesini ve topluluk trendlerini takip etmesini sağlayan web tabanlı bir platformdur.

Bu proje, **BLM2537 Ağ Tabanlı Programlamaya Giriş** dersi 2026–2027 Güz Yarıyılı dönem projesi kapsamında geliştirilmektedir.

- **Geliştirici:** Furkan Şentürk
- **GitHub:** [FENOff24/PULSE](https://github.com/FENOff24/PULSE)

---

## Kullanılan Teknolojiler
- **HTML5** (Anlamsal etiketler, çok sayfalı yapı, tablolar ve formlar)
- **CSS3** (Saf CSS, `:root` renk değişkenleri, Flexbox, Grid, medya sorguları ile mobil uyum ve karanlık mod stilleri)
- **JavaScript (Vanilla JS)** (DOM erişimi, olay dinleyicileri, form doğrulama, dinamik tablo oluşturma ve `localStorage` CRUD işlemleri)
- **Veri Saklama:** Tarayıcı `localStorage` *(Harici bir veritabanı kurulumu gerektirmez)*

---

## Proje Dosya Yapısı
- `index.html` — Anasayfa, proje tanıtımı ve öne çıkan özellik kartları
- `kesfet.html` — Topluluk trendlerinin ve şarkıların listelendiği dinamik tablo sayfası
- `ekle.html` — Yeni şarkı ekleme ve topluluk algı analizi formu
- `iletisim.html` — Geri bildirim ve iletişim formu
- `PULSE.css` — Tüm sayfalar için ortak harici stil dosyası, tablo/form stilleri ve karanlık mod kuralları
- `PULSE.js` — Kalıcı tema yönetimi ve `localStorage` tabanlı CRUD işlemlerini yöneten harici JavaScript dosyası

---

## 7. Hafta Güncellemeleri (`localStorage` & CRUD İşlemleri)
Bu hafta itibarıyla uygulama statik arayüz yapısından çıkarılarak tarayıcı hafızası (`localStorage`) destekli kalıcı veri yapısına geçirildi:

- **Kalıcı Karanlık Mod (`localStorage`):** Tema tercihi `localStorage.setItem("tema", ...)` ile kaydedilerek sayfa yenilendiğinde veya sayfalar arası geçiş yapıldığında seçili temanın korunması sağlandı.
- **JSON Veri Yönetimi:** `localStorage` yalnızca metin (`string`) sakladığı için dizileri kaydetmek üzere `JSON.stringify()`, okumak için `JSON.parse()` kullanan `sarkilariGetir()` ve `sarkilariKaydet()` fonksiyonları eklendi.
- **Form Doğrulama ve Veri Ekleme — Create (`ekle.html`):** `#sarkiFormu` gönderiminde `event.preventDefault()` ile sayfa yenilenmesi engellendi; boş alan kontrolü (validation) eklendi ve geçerli kayıtlar `.push()` metoduyla `localStorage` içerisine kaydedildi.
- **Dinamik Listeleme — Read (`kesfet.html`):** `tabloyuCiz()` fonksiyonu ve `document.createElement("tr")` kullanılarak `localStorage`'daki şarkıların otomatik olarak tabloya basılması sağlandı.
- **Kayıt Güncelleme — Update (`kesfet.html`):** Tablodaki **Puan Güncelle** butonu ve `prompt()` aracılığıyla şarkı puanlarının (1–5 arası sınır kontrolüyle) güncellenip `localStorage`'a yazılması eklendi.
- **Kayıt Silme — Delete (`kesfet.html`):** Tablodaki **Sil** butonu ve `splice(i, 1)` metodu ile seçilen şarkının hem tablodan hem de tarayıcı hafızasından kalıcı olarak silinmesi sağlandı.

---

## Kurulum ve Çalıştırma Adımları
Projede herhangi bir sunucu (arka uç) veya harici veritabanı bulunmadığı için ekstra bir kuruluma gerek yoktur. Projeyi çalıştırmak için aşağıdaki adımları izleyin:

1. Bu depoyu bilgisayarınıza indirin (ZIP olarak indirebilir veya `git clone` komutunu kullanabilirsiniz).
2. İndirdiğiniz proje klasörünü **Visual Studio Code (VS Code)** ile açın.
3. VS Code eklentileri (Extensions) menüsünden **Live Server** eklentisinin kurulu olduğundan emin olun.
4. Klasör içindeki `index.html` dosyasına sağ tıklayın ve **"Open with Live Server"** seçeneğine tıklayın.
5. Proje, varsayılan tarayıcınızda otomatik olarak açılacaktır (Örn: `http://127.0.0.1:5500/index.html`).

> **Not:** Uygulamadaki şarkı ekleme, listeleme, puan güncelleme, silme ve tema tercihi işlemleri tarayıcının yerel hafızasında (`localStorage`) kalıcı olarak saklanmaktadır; harici bir veritabanı kurulumuna ihtiyaç yoktur.
