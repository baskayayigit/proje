# Filiz Cengiz Koçluk Platformu

React (Vite) + NestJS + TypeORM (SQLite varsayılan) tabanlı, rol yönetimli koçluk/CRM uygulaması. Kullanıcı (admin/koç/asistan/danışan/guest) rolleri, JWT ile kimlik doğrulama, danışan–program–seans–etiket ilişkileri ve CRUD ekranları içerir.

## Çalıştırma
1) Node 18+ kurulu olmalı. 
2) Backend: `cd backend && npm install && cp .env.example .env && npm run start:dev`
   - Varsayılan admin: `admin@coach.com / admin123`
   - SQLite dosyası `./data/db.sqlite` oluşur. PostgreSQL kullanmak için TypeORM ayarlarını düzenleyebilirsiniz.
3) Frontend: `cd frontend && npm install && npm run dev`
   - `.env` içinde `VITE_API_URL=http://localhost:4000` tanımlayabilirsiniz.

## Önemli Noktalar
- **Roller**: ADMIN (tam yetki), COACH (danışan/program/seans), ASSISTANT (okuma+yazma, silme sınırlı), CLIENT/GUEST (login sonrası genişletilebilir).
- **İlişkiler**: Role→Users (1-N), User→Clients/Programs (1-N), Client→Sessions (1-N), Program→Sessions (1-N), Session↔Tags (N-N, frontend üzerinden yönetilir).
- **Frontend**: Landing, login/register, dashboard, danışan/program/seans/etiket CRUD, admin kullanıcı yönetimi. Role bazlı yönlendirme `ProtectedRoute` ile.
- **Backend**: JWT korumalı endpoint'ler, rol guard, varsayılan rol tohumlama ve admin oluşturma, sınırlı doğrulama ve hata mesajları.

## Dağıtım İpucu
- Backend'i Render/Fly/Railway gibi ortamlarda çalıştırın (Node build). Frontend'i Netlify/Vercel ile VITE_API_URL değişkeniyle yayınlayın. `.env` ve veritabanı dosyasını repoya eklemeyin.

## Rapor
`report-outline.md` dosyasında PDF raporu için bölüm başlıkları, endpoint ve component açıklamaları yer alıyor; doğrudan PDF'e aktarabilirsiniz.
