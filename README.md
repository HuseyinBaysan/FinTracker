# FinTracker 💰

Bireysel Finans/Bütçe Takip Uygulaması; kullanıcıların gelir-giderlerini eklediği, kategorilere ayırdığı ve pasta/çizgi grafiklerle harcamalarını analiz ettiği bir uygulama.

## Özellikler
- **Kullanıcı Kimlik Doğrulama:** Güvenli kayıt ve giriş sistemi.
- **Bakiye Yönetimi:** Güncel bakiyenizi anlık olarak takip edip manuel güncelleyebilirsiniz.
- **Gelir/Gider Ekleme:** Kategorilendirilmiş şekilde hızlıca harcama veya gelir ekleme.
- **Aylık Döngü:** Ana sayfada sadece bulunduğunuz (veya ayarladığınız) aya ait hareketleri görüntüleme.
- **Geçmiş Analizleri:** Analiz ekranından geçmiş aylara gidip pasta grafiği ve listeler eşliğinde detaylı analiz yapabilme.

## Teknolojiler
- **Frontend (Mobil):** React Native (Expo), Zustand (State Management), React Navigation, React Native Chart Kit
- **Backend:** Node.js, Express, Prisma ORM, PostgreSQL, JSON Web Token (JWT)

## Kurulum ve Çalıştırma

### 1. Backend (Sunucu)
\`\`\`bash
cd fintracker-backend
# Bağımlılıkları yükleyin
npm install
# .env dosyasındaki veritabanı ayarlarını yapılandırın
# Veritabanını eşitleyin
npx prisma db push
# Sunucuyu başlatın
npm run dev
\`\`\`

### 2. Frontend (Mobil)
\`\`\`bash
cd fintracker-mobile
# Bağımlılıkları yükleyin
npm install
# Uygulamayı başlatın
npm start
\`\`\`
