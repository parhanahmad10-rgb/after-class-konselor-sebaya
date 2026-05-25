# 🌿 Konselor Sebaya — Platform Digital Konseling Mahasiswa
**Version:** MVP 1.0 | **Sprint:** 1 & 2 selesai

---

## 📁 Struktur File

```
konselor-sebaya/
├── index.html                        ← Halaman Landing (Branding)
├── config/
│   ├── database.sql                  ← Schema + 45 data dummy + stored procedures
│   └── db.php                        ← Koneksi MySQL PDO + helpers
├── api/
│   ├── auth.php                      ← Login/Register/Logout (User, Konselor, Admin)
│   ├── konselor.php                  ← List, Detail, Leaderboard, Rating, Grading
│   └── kasus.php                     ← Submit, Update Status, Kuesioner, Statistik
├── pages/
│   ├── login.html                    ← Login (pilih role: Mahasiswa/Konselor/Admin)
│   ├── register.html                 ← Registrasi 3-step (Data Diri → Akademik → Keamanan)
│   ├── konselor-list.html            ← Profil Konselor + Leaderboard + Modal Detail
│   ├── kuesioner.html                ← Kuesioner standalone (10 pertanyaan, anonim)
│   ├── user/
│   │   └── dashboard.html            ← Dashboard Mahasiswa (Beranda, Kuesioner, Kasus, Riwayat, Feedback)
│   ├── konselor/
│   │   └── dashboard.html            ← Dashboard Konselor (Overview, Pipeline Kanban, Statistik)
│   └── admin/
│       └── dashboard.html            ← Admin Panel (Dashboard, Analytics, Responden, Backlog RICE)
└── assets/
    ├── css/
    │   └── main.css                  ← Design System lengkap (vars, components, responsive)
    └── js/
        └── main.js                   ← Core JS (Analytics tracker, DUMMY data, helpers)
```

---

## 🚀 Cara Setup (Localhost)

### 1. Database MySQL
```bash
# Jalankan di terminal
mysql -u root -p < config/database.sql
```

### 2. Web Server
**Opsi A: PHP Built-in**
```bash
cd konselor-sebaya
php -S localhost:8000
```

**Opsi B: XAMPP / Laragon**
- Copy folder ke `htdocs/konselor-sebaya` (XAMPP) atau `www/konselor-sebaya` (Laragon)
- Akses: `http://localhost/konselor-sebaya`

### 3. Konfigurasi DB
Edit `config/db.php`:
```php
define('DB_USER', 'root');      // Username MySQL kamu
define('DB_PASS', '');          // Password MySQL kamu
```

### 4. Tanpa PHP (Demo Mode)
Buka langsung `index.html` di browser. Semua fitur berjalan dengan **dummy data JavaScript** — tidak perlu server.

---

## 🔑 Akun Demo

| Role | Email | Password |
|------|-------|----------|
| Mahasiswa | `andi.f@student.ac.id` | `password123` |
| Konselor | `aditya@konselorsebaya.id` | `password123` |
| Admin | `admin@konselorsebaya.id` | `Admin@KS2025` |

> **Catatan:** Dalam demo mode (tanpa PHP), semua login diterima jika password ≥ 6 karakter.

---

## 📊 Fitur yang Diimplementasikan

### ✅ Sprint 1 (MVP)
- [x] Landing page branding + edukasi layanan
- [x] Halaman profil konselor (Pre-Registration Discovery)
- [x] Leaderboard konselor dengan grading formula
- [x] Kuesioner 10 pertanyaan mental health
- [x] Form submit kasus (teks/audio/video)
- [x] Login 3 role (mahasiswa/konselor/admin)
- [x] Registrasi 3-step dengan validasi
- [x] Dashboard Admin (statistik, responden, backlog RICE)
- [x] Dashboard Konselor (pipeline kanban, grading card)
- [x] Dashboard User (riwayat, feedback, konten)
- [x] Trigger bintang 1 → backlog otomatis
- [x] Analytics activity tracker (KS.track)
- [x] User Journey funnel visualization
- [x] 30 data dummy user + 5 konselor + 45 kasus

### ✅ Sprint 2 (Dalam Pengembangan)
- [x] RICE Assessment backlog prioritization
- [x] Validasi data profil konselor
- [x] Sistem enkripsi end-to-end (backend)
- [ ] Real-time notification (WebSocket)
- [ ] Upload audio/video file (backend handler)

---

## 🧮 Formula Grading Konselor

```
Grading Score = (Total Kasus Selesai × Avg Bobot Keberhasilan) + (Avg Rating × 10)
```

**Contoh:**
- Hendra Saputra: `(143 × 0.79) + (4.68 × 10)` = `113 + 46.8` = **217.76** ← #1

---

## 🎯 RICE Assessment

```
RICE Score = (Reach × Impact × Confidence%) / Effort (person-months)
```

| Skor | Prioritas |
|------|-----------|
| ≥ 1000 | Critical 🔴 |
| ≥ 500 | High 🟠 |
| ≥ 100 | Medium 🟡 |
| < 100 | Low 🟢 |

---

## 🔒 Keamanan & Privasi (PPKS)

- Password: bcrypt dengan cost 12
- Data sensitif: Opsi anonim berlapis
- Kasus kekerasan seksual: Terpisah dari kasus biasa
- Trigger bintang 1: Auto-masuk backlog pengembangan
- Activity log: Setiap klik tercatat dengan session ID
- Mengadopsi panduan PPKS (Satgas Pencegahan & Penanganan Kekerasan Seksual)

---

## 📡 API Endpoints

```
POST /api/auth.php?action=login_user      ← Login mahasiswa
POST /api/auth.php?action=login_konselor  ← Login konselor
POST /api/auth.php?action=login_admin     ← Login admin
POST /api/auth.php?action=register        ← Daftar user baru
GET  /api/konselor.php?action=list        ← Semua konselor
GET  /api/konselor.php?action=leaderboard ← Top konselor
GET  /api/konselor.php?action=detail&id=X ← Detail satu konselor
POST /api/konselor.php?action=rating      ← Submit rating
POST /api/kasus.php?action=submit         ← Submit kasus baru
POST /api/kasus.php?action=kuesioner      ← Simpan hasil kuesioner
GET  /api/kasus.php?action=admin_stats    ← Statistik admin
PUT  /api/kasus.php?action=update_status  ← Update status kasus
```

---

## 🎨 Design System

- **Font Display:** Fraunces (serif, italics untuk aksen)
- **Font Body:** Plus Jakarta Sans
- **Warna Utama:** Sage Green `#7C9E8A`
- **Aksen:** Coral `#E8836A`, Lavender `#9B8EC4`, Amber `#D4A843`
- **Animasi:** CSS keyframes + Intersection Observer

---

## 🔧 Tech Stack

| Layer | Teknologi |
|-------|-----------|
| Frontend | HTML5, CSS3, Vanilla JS |
| Backend | PHP 8.0+ |
| Database | MySQL 8.0+ (PDO) |
| Analytics | Custom Activity Logger + GA4 ready |
| Auth | PHP Sessions + bcrypt |
| Demo Mode | JavaScript Dummy Data (tanpa server) |

---

*Dibuat sebagai MVP Platform Konselor Sebaya Mahasiswa · 2025*
