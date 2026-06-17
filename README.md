# 🌿 After Class
> Platform Konseling Sebaya Mahasiswa — Ruang aman untuk bercerita

[![Firebase](https://img.shields.io/badge/Firebase-Hosting-orange?logo=firebase)](https://after-class-671df.web.app)
[![Status](https://img.shields.io/badge/Status-Live-brightgreen)]()
[![License](https://img.shields.io/badge/License-MIT-blue)]()

---

## 📖 Tentang

**After Class** adalah platform digital konseling sebaya (*peer counseling*) yang menghubungkan mahasiswa dengan konselor terlatih. Dibangun sebagai ruang aman, anonim, dan terpercaya untuk mahasiswa berbagi cerita dan mendapatkan dukungan.

Platform ini mengadopsi panduan **Satgas PPKS** (Pencegahan dan Penanganan Kekerasan Seksual) untuk memastikan keamanan setiap pengguna.

🔗 **Live:** [after-class-671df.web.app](https://after-class-671df.web.app)

---

## ✨ Fitur Utama

### Untuk Mahasiswa
- 📋 **Booking Konseling** — Pilih konselor, jadwal, dan metode sesi
- 💬 **Chat Real-time** — Sesi konseling via chat dengan konselor
- 📁 **Google Drive** — Kirim file/dokumen ke konselor
- 📊 **Mood Tracker** — Pantau kondisi emosi harian
- 📝 **Kuesioner Mental** — Cek kondisi kesehatan mental (tanpa login)
- ⭐ **Rating Konselor** — Berikan penilaian setelah sesi selesai
- 💝 **Tip Konselor** — Apresiasi konselor via Tiptap
- 🔒 **Mode Anonim** — Identitas terlindungi dari konselor

### Untuk Konselor
- 📌 **Pipeline Kasus** — Kelola kasus (Menunggu → Diproses → Selesai)
- 📅 **Jadwal Konseling** — Lihat semua jadwal sesi
- 📈 **Statistik Performa** — Grading score, rating, distribusi kasus
- 🔔 **Notifikasi Real-time** — Alert pesan baru dari mahasiswa
- 💬 **Dashboard Chat** — Balas pesan dan akhiri sesi dengan catatan

### Untuk Admin
- 👥 **Kelola Konselor** — Tambah, hapus, dan review pendaftar
- 📋 **Review Pendaftar** — Setujui/tolak calon konselor
- 📊 **Statistik UX** — Analisis kepuasan pengguna (Likert 1–5)
- 🎓 **Data Mahasiswa** — Pantau semua pengguna terdaftar

---

## 🛠️ Tech Stack

| Teknologi | Kegunaan |
|-----------|---------|
| **HTML5 + CSS3** | Struktur & tampilan |
| **Vanilla JavaScript** | Logic frontend (tanpa framework) |
| **Firebase Auth** | Autentikasi email/password |
| **Cloud Firestore** | Database utama (kasus, profil, notifikasi) |
| **Firebase Realtime Database** | Chat real-time |
| **Firebase Hosting** | Deployment & CDN |

---

## 📁 Struktur Folder

```
after-class/
│
├── assets/
│   ├── css/
│   │   └── main.css              # CSS global
│   ├── js/
│   │   ├── firebase-config.js    # ⭐ Fondasi — semua Firebase helpers (AC object)
│   │   └── main.js               # Fungsi umum landing page
│   └── img/
│       └── logo.png              # Logo platform
│
├── pages/
│   ├── login.html                # Login + lupa password
│   ├── register.html             # Registrasi mahasiswa
│   ├── daftar-konselor.html      # Form pendaftaran calon konselor
│   ├── konselor-list.html        # Daftar konselor (publik)
│   ├── konselor-list-logged.html # Daftar konselor + booking
│   ├── kuesioner.html            # Kuesioner kesehatan mental (publik)
│   │
│   ├── user/
│   │   └── dashboard.html        # Dashboard mahasiswa
│   │
│   ├── konselor/
│   │   └── dashboard.html        # Dashboard konselor
│   │
│   └── admin/
│       ├── login.html            # Login admin
│       └── dashboard.html        # Dashboard admin
│
├── index.html                    # Beranda publik
├── firebase.json                 # Konfigurasi Firebase
├── firestore.rules               # Security rules Firestore
├── firestore.indexes.json        # Index query Firestore
├── database.rules.json           # Security rules Realtime DB
└── README.md
```

---

## 🚀 Cara Menjalankan Lokal

### Prasyarat
- [XAMPP](https://www.apachefriends.org/) atau web server lokal lainnya
- [Firebase CLI](https://firebase.google.com/docs/cli) (`npm install -g firebase-tools`)
- Akun Firebase dengan project yang sudah dikonfigurasi

### Langkah

**1. Clone repository**
```bash
git clone https://github.com/USERNAME/after-class.git
cd after-class
```

**2. Taruh di folder XAMPP**
```
C:\xampp\htdocs\after-class\
```

**3. Konfigurasi Firebase**

Buka `assets/js/firebase-config.js` dan pastikan konfigurasi Firebase sudah benar:
```javascript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  // ...
};
```

**4. Update Firestore Rules**

Di Firebase Console → Firestore → Rules, paste isi `firestore.rules`.

**5. Jalankan XAMPP**

Start Apache → buka browser:
```
http://localhost/after-class/
```

---

## 🌐 Deployment ke Firebase Hosting

```bash
# Login ke Firebase
firebase login

# Deploy semua (hosting + rules + indexes)
firebase deploy

# Deploy hanya hosting
firebase deploy --only hosting

# Deploy hanya Firestore rules & indexes
firebase deploy --only firestore
```

---

## 👤 Akses Admin

```
URL: /pages/admin/login.html
```

Akun admin harus terdaftar di Firestore collection `admins` dengan ID dokumen = UID Firebase Auth admin.

---

## 🔐 Alur Penggunaan

```
Mahasiswa daftar → Login → Pilih konselor → Booking sesi
        ↓
Konselor terima notifikasi → Review → Terima/Tolak
        ↓
Chat room dibuat → Sesi berlangsung
        ↓
Konselor akhiri sesi + tulis catatan
        ↓
Mahasiswa beri rating + bisa beri tip via Tiptap
        ↓
Data masuk riwayat kedua pihak
```

---

## 📊 Hasil Evaluasi UX

Berdasarkan survei pengguna mahasiswa (skala Likert 1–5):

| Aspek | Skor |
|-------|------|
| Info Konselor | 4.4 / 5 |
| Booking Jadwal | 4.1 / 5 |
| Kuesioner Mental | 4.1 / 5 |
| Login & Akses | 4.0 / 5 |
| Kepuasan Keseluruhan | 4.2 / 5 |

**Skor UX Keseluruhan: 75.71%**

---

## 🤝 Kontribusi

Pull request dan issue sangat welcome! Untuk perubahan besar, buka issue terlebih dahulu untuk didiskusikan.

---

## 📄 Lisensi

MIT License © 2026 After Class

---

<div align="center">
  Dibuat dengan 💚 untuk mahasiswa Indonesia
  <br><br>
  <a href="https://after-class-671df.web.app">🌐 Live Demo</a> ·
  <a href="https://after-class-671df.web.app/pages/kuesioner.html">📝 Cek Kondisi Mental</a> ·
  <a href="https://after-class-671df.web.app/pages/konselor-list.html">👥 Lihat Konselor</a>
</div>