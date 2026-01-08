# Filiz Cengiz Koçluk Uygulaması · PDF Rapor Taslağı

## 1. Özet
- Amaç: Rol bazlı güvenlik ile danışan, program, seans ve etiket yönetimi.
- Teknoloji: Frontend React (Vite, TS), Backend NestJS (TypeORM, SQLite varsayılan), JWT kimlik doğrulama.
- Dağıtım: Backend (Render/Railway/Fly), Frontend (Netlify/Vercel). API adresi `.env` üzerinden `VITE_API_URL` ile verilir.

## 2. Veritabanı ve İlişkiler
- Tablolar: `roles`, `users`, `clients`, `programs`, `sessions`, `tags`.
- İlişkiler:
  - `roles (1) — (N) users`
  - `users (1) — (N) clients`
  - `users (1) — (N) programs`
  - `clients (1) — (N) sessions`
  - `programs (1) — (N) sessions`
  - `sessions (N) — (N) tags` (JoinTable)
- Diyagram (özet):
  - Role ──< User ──< Client ──< Session >── Program
  - Session >──< Tag (çoktan çoğa)

## 3. Backend Endpoint'leri (özet, kod yok)
- Auth
  - `POST /auth/register`: Ad, e-posta, şifre ile kayıt. Varsayılan rol CLIENT (admin isterse rol Id verebilir). JWT döner.
  - `POST /auth/login`: E-posta + şifre doğrulama, JWT ve kullanıcı bilgisi döner.
  - `GET /auth/me`: JWT doğrulaması sonrası oturum bilgisi.
- Roles
  - `GET /roles` (ADMIN): Tanımlı roller listesi.
- Users (ADMIN)
  - `GET /users`: Kullanıcı listesi.
  - `GET /users/:id`: Tek kullanıcı detay.
  - `POST /users`: İsim, e-posta, şifre, roleId ile oluşturur.
  - `PATCH /users/:id`: İsim/e-posta/şifre/roleId güncelleme.
  - `DELETE /users/:id`: Kullanıcı silme.
- Clients (ADMIN/COACH/ASSISTANT okuma-yazma; silme COACH/ADMIN)
  - `GET /clients`, `GET /clients/:id`: Danışan listesi/detayı.
  - `POST /clients`: Ad, e-posta, iletişim, hedef, opsiyonel coachId.
  - `PATCH /clients/:id`, `DELETE /clients/:id`.
- Programs (ADMIN/COACH/ASSISTANT okuma-yazma; silme COACH/ADMIN)
  - `GET /programs`, `GET /programs/:id`.
  - `POST /programs`: Başlık, açıklama, tarih, coachId.
  - `PATCH /programs/:id`, `DELETE /programs/:id`.
- Tags (ADMIN/COACH/ASSISTANT, silme ADMIN)
  - `GET /tags`, `POST /tags`, `PATCH /tags/:id`, `DELETE /tags/:id`.
- Sessions (ADMIN/COACH/ASSISTANT)
  - `GET /sessions`, `GET /sessions/:id`.
  - `POST /sessions`: `scheduledAt`, `clientId`, opsiyonel `programId`, `tagIds[]`, `notes`.
  - `PATCH /sessions/:id`: Aynı alanlarda güncelleme, tagIds ile N-N yönetimi.
  - `DELETE /sessions/:id`.

## 4. Frontend Component/Sayfa Açıklamaları
- `Layout`: Navigasyon, rol bazlı linkler, kullanıcı çipi ve çıkış.
- `AuthProvider`: JWT + kullanıcı bilgisini saklar, login/register/logout metodları.
- `ProtectedRoute`: Rol yetkisini kontrol eder, değilse yönlendirir.
- Sayfalar
  - `LandingPage`: Filiz Cengiz tanıtım, CTA'lar.
  - `LoginPage`: Giriş/Kayıt formları.
  - `DashboardPage`: Rol bilgisi, hızlı metrikler ve kısayollar.
  - `ClientsPage`: Danışan listeleme, ekleme, güncelleme, silme.
  - `ProgramsPage`: Program CRUD.
  - `SessionsPage`: Seans oluşturma/güncelleme, danışan-program seçimi, etiket ekleme/çıkarma (N-N yönetimi), silme.
  - `TagsPage`: Etiket CRUD, seans etiketleri için kullanılır.
  - `AdminUsersPage`: Admin'in kullanıcı oluşturması ve listelemesi.

## 5. Kurulum ve Konfigürasyon
- Backend: `npm install`, `.env.example` içeriğini `.env` olarak çoğaltın, `npm run start:dev`. Varsayılan admin: `admin@coach.com / admin123`.
- Frontend: `npm install`, `.env` dosyasında `VITE_API_URL` değişkenini backend adresiyle ayarlayın, `npm run dev` veya üretim için `npm run build`.

## 6. Dağıtım Notları
- Backend için kalıcı disk gerekiyorsa SQLite dosyasının yolu ayarlanmalı veya PostgreSQL kullanmalısınız.
- Frontend dağıtımında environment değişkenini (VITE_API_URL) platform panelinden set edin.
- HTTPS üzerinden çağrı için CORS ayarını backend'deki `enableCors` bölümünde alan listesiyle güncelleyebilirsiniz.

Bu taslak PDF'e doğrudan aktarılabilir. Kod snippet'ı eklenmemiştir, görsel ekran görüntüleri bu bölümlere iliştirilebilir.
