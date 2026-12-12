# Akıllı Bütçe ve Harcama Takip Uygulaması

**Geliştirici:** Rabianur Sağlam  
**Program:** Software Persona Yapay Zeka Mesleki Gelişim Programı — Web Geliştirme; Yapay Zeka Projesi

## Proje Açıklaması
Bu proje, kullanıcıların günlük ve aylık harcamalarını kategorilere ayırarak takip edebilmelerini, aylık bütçe limitlerini dinamik olarak güncelleyebilmelerini ve kalan bütçe oranlarını görsel ilerleme çubuğu üzerinden izleyebilmelerini sağlayan modern bir web uygulamasıdır. Tüm veriler tarayıcının **LocalStorage** belleğinde saklandığı için sayfa yenilense dahi kullanıcı kayıtları kaybolmaz.

## Kullanılan Teknolojiler
- **React 18 (Vite):** Hızlı bileşen tabanlı kullanıcı arayüzü geliştirme
- **Tailwind CSS:** Modern, mobil uyumlu (responsive) tasarım ve kategori rozetleri
- **Lucide React:** Arayüz ikon seti
- **LocalStorage API:** İstemci tarafında kalıcı veri depolama
- **GitHub & Netlify:** Sürüm kontrolü ve sürekli dağıtım (CI/CD)

## Kurulum ve Çalıştırma Adımları
Projeyi yerel bilgisayarınızda çalıştırmak için:

1. Depoyu klonlayın veya indirin:
   ```bash
   git clone https://github.com/kullaniciadi/akilli-butce-takip.git
   ```
2. Proje klasörüne girin ve bağımlılıkları yükleyin:
   ```bash
   cd akilli-butce-takip
   npm install
   ```
3. Geliştirme sunucusunu başlatın:
   ```bash
   npm run dev
   ```

## Yapay Zeka Kullanım Süreci
Bu uygulamanın geliştirilmesinde yapay zeka asistanından aşağıdaki aşamalarda aktif olarak yararlanılmıştır:
1. **Planlama ve Veri Modeli:** Harcama nesnesinin veri yapısı (`id`, `aciklama`, `tutar`, `kategori`, `tarih`) ve kategori renk şeması yapay zeka ile planlanmıştır.
2. **Bileşen Üretimi:** Harcama ekleme formu, kategori filtreleme butonları ve dinamik bütçe hesaplama mantığı React bileşeni olarak oluşturulmuştur.
3. **Stil ve Kullanıcı Deneyimi:** Tailwind CSS kullanılarak özet kartları ve ilerleme çubuğu arayüzü optimize edilmiştir.
4. **Dokümantasyon:** Proje kurulum adımları ve teknik açıklamalar içeren bu README dokümanı yapay zeka desteğiyle yapılandırılmıştır.
