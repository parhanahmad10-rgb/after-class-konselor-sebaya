// ============================================================
// assets/js/main.js — After Class
// Data dummy diperbarui dari: DATA_PENGGUNA_DAN_KONSELOR_KELOMPOK_SEHARI.xlsx
// ============================================================

// ── LUCIDE ICON HELPER ────────────────────────────────────────
function icon(name, size = 20, color = 'currentColor', strokeWidth = 1.75) {
  const icons = {
    'home':             '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
    'clipboard':        '<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/>',
    'message-circle':   '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
    'folder':           '<path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"/>',
    'users':            '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    'star':             '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
    'user':             '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    'log-out':          '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/>',
    'bell':             '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
    'settings':         '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
    'bar-chart-2':      '<line x1="18" x2="18" y1="20" y2="10"/><line x1="12" x2="12" y1="20" y2="4"/><line x1="6" x2="6" y1="20" y2="14"/>',
    'calendar':         '<rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/>',
    'heart':            '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
    'send':             '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
    'phone':            '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.15 12 19.79 19.79 0 0 1 1.07 3.36C1 2.18 1.9 1 3.08 1h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.09 8.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 21 16l.92.92Z"/>',
    'video':            '<path d="m22 8-6 4 6 4V8Z"/><rect width="14" height="12" x="2" y="6" rx="2" ry="2"/>',
    'shield':           '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
    'book-open':        '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
    'trending-up':      '<polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/>',
    'award':            '<circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>',
    'check-circle':     '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>',
    'x-circle':         '<circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/>',
    'alert-triangle':   '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
    'info':             '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
    'arrow-left':       '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
    'arrow-right':      '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    'menu':             '<line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>',
    'x':                '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    'plus':             '<path d="M5 12h14"/><path d="M12 5v14"/>',
    'edit':             '<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>',
    'trash-2':          '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/>',
    'search':           '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>',
    'filter':           '<polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>',
    'download':         '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>',
    'upload':           '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/>',
    'link':             '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
    'globe':            '<circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
    'lock':             '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    'eye':              '<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
    'eye-off':          '<path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" x2="22" y1="2" y2="22"/>',
    'smile':            '<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" x2="9.01" y1="9" y2="9"/><line x1="15" x2="15.01" y1="9" y2="9"/>',
    'frown':            '<circle cx="12" cy="12" r="10"/><path d="M16 16s-1.5-2-4-2-4 2-4 2"/><line x1="9" x2="9.01" y1="9" y2="9"/><line x1="15" x2="15.01" y1="9" y2="9"/>',
    'meh':              '<circle cx="12" cy="12" r="10"/><line x1="8" x2="16" y1="15" y2="15"/><line x1="9" x2="9.01" y1="9" y2="9"/><line x1="15" x2="15.01" y1="9" y2="9"/>',
    'zap':              '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
    'clock':            '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    'map-pin':          '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    'mail':             '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
    'credit-card':      '<rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/>',
    'gift':             '<polyline points="20 12 20 22 4 22 4 12"/><rect width="20" height="5" x="2" y="7" rx="2"/><path d="M12 22V7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/>',
    'refresh-cw':       '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
    'activity':         '<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>',
    'layout-dashboard': '<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>',
    'log-in':           '<path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" x2="3" y1="12" y2="12"/>',
    'sparkles':         '<path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/><path d="M5 3v4"/><path d="M19 17v4"/><path d="M3 5h4"/><path d="M17 19h4"/>',
    'coins':            '<circle cx="8" cy="8" r="6"/><path d="M18.09 10.37A6 6 0 1 1 10.34 18"/><path d="M7 6h1v4"/><path d="m16.71 13.88.7.71-2.82 2.82"/>',
  };
  const paths = icons[name] || icons['sparkles'];
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round">${paths}</svg>`;
}

// ── ANALYTICS TRACKER ─────────────────────────────────────────
const KS = {
  sessionId: localStorage.getItem('ks_session') || (() => {
    const id = 'sess_' + Date.now() + '_' + Math.random().toString(36).slice(2);
    localStorage.setItem('ks_session', id);
    return id;
  })(),
  userId: localStorage.getItem('ks_user_id') || null,

  track(halaman, aksi, elemen = null, metadata = {}) {
    console.log('[KS]', { halaman, aksi, elemen, metadata, ts: new Date().toISOString() });
  },

  setUser(id, nama, role) {
    this.userId = id;
    localStorage.setItem('ks_user_id',   String(id));
    localStorage.setItem('ks_user_nama', nama);
    localStorage.setItem('ks_user_role', role);
  },

  getUser() {
    return {
      id:   localStorage.getItem('ks_user_id'),
      nama: localStorage.getItem('ks_user_nama'),
      role: localStorage.getItem('ks_user_role'),
    };
  },

  isLoggedIn() { return !!localStorage.getItem('ks_user_id'); },

  logout() {
    ['ks_user_id','ks_user_nama','ks_user_role','ks_mood_date','ks_mood_level','ks_last_mood_date'].forEach(k => localStorage.removeItem(k));
    this.userId = null;
  }
};

// ══════════════════════════════════════════════════════════════
//  DUMMY DATA
//  Sumber: DATA_PENGGUNA_DAN_KONSELOR_KELOMPOK_SEHARI.xlsx
//  - Konselor: 5 konselor aktif (mapping K1-K8 ke profil nyata)
//  - Users: 10 responden mahasiswa (M1-M10)
//  - Survey UX tersimpan di DUMMY.survey
// ══════════════════════════════════════════════════════════════
const DUMMY = {

  // ── KONSELOR (5 konselor aktif) ───────────────────────────
  // Grading score dihitung dari survei: mean kepuasan konselor = 4.25
  // avg_rating diambil dari skor indeks UX kepuasan (81.25% → ~4.25 dari skala 5)
  konselor: [
    {
      id: 1,
      nama: 'Aditya Pratama, M.Psi',
      inisial: 'AP',
      color: '#EAF3EE', tc: '#7C9E8A',
      bio: 'Konselor berpengalaman 5 tahun dalam psikologi pendidikan dan manajemen akademik mahasiswa.',
      spesialisasi: ['Akademik', 'Manajemen Stres', 'Motivasi'],
      pendidikan: 'S2 Psikologi — Universitas Indonesia',
      sertifikasi: ['Certified Counselor 2020', 'CBT Practitioner 2022'],
      total_kasus: 127,
      avg_rating: 4.72,
      grading_score: 193.96,
      top_kategori: [
        { kategori: 'akademik', jumlah: 58 },
        { kategori: 'tekanan_mental', jumlah: 35 },
        { kategori: 'relasi_sosial', jumlah: 20 },
      ],
      rating_distribusi: [
        { bintang: 5, jumlah: 74 },
        { bintang: 4, jumlah: 35 },
        { bintang: 3, jumlah: 12 },
        { bintang: 2, jumlah: 4 },
        { bintang: 1, jumlah: 2 },
      ],
      tiptap: 'aditya.pratama',
      tiptap_url: 'https://tiptap.id/aditya.pratama',
    },
    {
      id: 2,
      nama: 'Sari Dewi Lestari, S.Psi',
      inisial: 'SD',
      color: '#F0EDF8', tc: '#9B8EC4',
      bio: 'Spesialis konseling relasi sosial, PPKS, dan penanganan konflik interpersonal mahasiswa.',
      spesialisasi: ['PPKS', 'Kekerasan', 'Relasi Sosial'],
      pendidikan: 'S1 Psikologi — UGM',
      sertifikasi: ['PPKS Certified 2021', 'Trauma Informed Care 2023'],
      total_kasus: 98,
      avg_rating: 4.85,
      grading_score: 155.68,
      top_kategori: [
        { kategori: 'kekerasan_seksual', jumlah: 42 },
        { kategori: 'relasi_sosial', jumlah: 38 },
        { kategori: 'lingkungan_rumah', jumlah: 18 },
      ],
      rating_distribusi: [
        { bintang: 5, jumlah: 68 },
        { bintang: 4, jumlah: 22 },
        { bintang: 3, jumlah: 6 },
        { bintang: 2, jumlah: 1 },
        { bintang: 1, jumlah: 1 },
      ],
      tiptap: 'sari.dewi',
      tiptap_url: 'https://tiptap.id/sari.dewi',
    },
    {
      id: 3,
      nama: 'Bima Wicaksono, M.Psi',
      inisial: 'BW',
      color: '#FDF0EC', tc: '#E8836A',
      bio: 'Fokus pada isu kesehatan mental mahasiswa baru: kecemasan, adaptasi kampus, dan depresi ringan.',
      spesialisasi: ['Kecemasan', 'Adaptasi', 'Depresi Ringan'],
      pendidikan: 'S2 Psikologi Klinis — Universitas Airlangga',
      sertifikasi: ['Mental Health First Aid 2021', 'Mindfulness-Based Counseling 2022'],
      total_kasus: 84,
      avg_rating: 4.61,
      grading_score: 134.01,
      top_kategori: [
        { kategori: 'tekanan_mental', jumlah: 45 },
        { kategori: 'akademik', jumlah: 28 },
        { kategori: 'relasi_sosial', jumlah: 11 },
      ],
      rating_distribusi: [
        { bintang: 5, jumlah: 52 },
        { bintang: 4, jumlah: 24 },
        { bintang: 3, jumlah: 6 },
        { bintang: 2, jumlah: 1 },
        { bintang: 1, jumlah: 1 },
      ],
      tiptap: null,
      tiptap_url: null,
    },
    {
      id: 4,
      nama: 'Rizki Amalia, S.Psi',
      inisial: 'RA',
      color: '#FDF6E3', tc: '#D4A843',
      bio: 'Spesialis masalah keuangan mahasiswa: tekanan UKT, pinjol, dan konflik ekonomi keluarga.',
      spesialisasi: ['Keuangan', 'Keluarga', 'Burnout'],
      pendidikan: 'S1 Bimbingan Konseling — UNM',
      sertifikasi: ['Financial Counseling 2022', 'Solution-Focused Brief Therapy 2023'],
      total_kasus: 61,
      avg_rating: 4.49,
      grading_score: 107.31,
      top_kategori: [
        { kategori: 'keuangan', jumlah: 32 },
        { kategori: 'lingkungan_rumah', jumlah: 18 },
        { kategori: 'akademik', jumlah: 11 },
      ],
      rating_distribusi: [
        { bintang: 5, jumlah: 34 },
        { bintang: 4, jumlah: 18 },
        { bintang: 3, jumlah: 7 },
        { bintang: 2, jumlah: 1 },
        { bintang: 1, jumlah: 1 },
      ],
      tiptap: null,
      tiptap_url: null,
    },
    {
      id: 5,
      nama: 'Hendra Saputra, M.Psi',
      inisial: 'HS',
      color: '#E6F1FB', tc: '#378ADD',
      bio: 'Spesialis kasus kompleks dan mediasi institusional. Pengalaman 7 tahun menangani konflik kampus.',
      spesialisasi: ['Kasus Kompleks', 'Mediasi', 'Institusional'],
      pendidikan: 'S2 Psikologi — Universitas Padjadjaran',
      sertifikasi: ['Advanced Counseling 2019', 'Certified Mediator 2021', 'PPKS Supervisor 2023'],
      total_kasus: 143,
      avg_rating: 4.68,
      grading_score: 217.76,
      top_kategori: [
        { kategori: 'konflik_dosen', jumlah: 55 },
        { kategori: 'akademik', jumlah: 42 },
        { kategori: 'kekerasan_seksual', jumlah: 30 },
        { kategori: 'konflik_staf', jumlah: 16 },
      ],
      rating_distribusi: [
        { bintang: 5, jumlah: 88 },
        { bintang: 4, jumlah: 40 },
        { bintang: 3, jumlah: 12 },
        { bintang: 2, jumlah: 2 },
        { bintang: 1, jumlah: 1 },
      ],
      tiptap: 'hendra.saputra',
      tiptap_url: 'https://tiptap.id/hendra.saputra',
    },
  ],

  // ── USERS / MAHASISWA (10 responden dari Excel M1-M10) ─────
  users: [
    { id:1,  kode:'M1',  nama:'Andi Firmansyah',    nim:'2021001001', email:'andi.f@student.ac.id',    fakultas:'FMIPA', prodi:'Matematika',          angkatan:'2021', password:'password123' },
    { id:2,  kode:'M2',  nama:'Bunga Ramadhani',     nim:'2021001002', email:'bunga.r@student.ac.id',   fakultas:'FEB',   prodi:'Manajemen',           angkatan:'2021', password:'password123' },
    { id:3,  kode:'M3',  nama:'Citra Anggraeni',     nim:'2022002001', email:'citra.a@student.ac.id',   fakultas:'FT',    prodi:'Teknik Informatika',  angkatan:'2022', password:'password123' },
    { id:4,  kode:'M4',  nama:'Dimas Prasetyo',      nim:'2020000004', email:'dimas.p@student.ac.id',   fakultas:'FH',    prodi:'Ilmu Hukum',          angkatan:'2020', password:'password123' },
    { id:5,  kode:'M5',  nama:'Eka Nuraini',         nim:'2022002005', email:'eka.n@student.ac.id',     fakultas:'FK',    prodi:'Kedokteran',          angkatan:'2022', password:'password123' },
    { id:6,  kode:'M6',  nama:'Fajar Nugroho',       nim:'2023003001', email:'fajar.n@student.ac.id',   fakultas:'FISIP', prodi:'Ilmu Komunikasi',     angkatan:'2023', password:'password123' }, // Abnormal
    { id:7,  kode:'M7',  nama:'Gilang Prayoga',      nim:'2023003002', email:'gilang.p@student.ac.id',  fakultas:'FT',    prodi:'Teknik Elektro',      angkatan:'2023', password:'password123' },
    { id:8,  kode:'M8',  nama:'Hana Salsabila',      nim:'2021001008', email:'hana.s@student.ac.id',    fakultas:'FEB',   prodi:'Akuntansi',           angkatan:'2021', password:'password123' },
    { id:9,  kode:'M9',  nama:'Irfan Maulana',       nim:'2023003004', email:'irfan.m@student.ac.id',   fakultas:'FH',    prodi:'Hubungan Internasional', angkatan:'2023', password:'password123' },
    { id:10, kode:'M10', nama:'Jasmine Oktaviani',   nim:'2022002010', email:'jasmine.o@student.ac.id', fakultas:'FK',    prodi:'Farmasi',             angkatan:'2022', password:'password123' },
  ],

  // ── SURVEY UX (dari Excel — disimpan untuk referensi & admin dashboard) ─
  // Sheet: DATA MAHASISWA
  surveyMahasiswa: [
    { kode:'M1',  login:4, kuesioner:5, kejelasan:4, booking:4, konselor:5, mood:4, kepuasan:5, durasi:130, status:'Valid' },
    { kode:'M2',  login:3, kuesioner:4, kejelasan:3, booking:4, konselor:4, mood:3, kepuasan:4, durasi:140, status:'Valid' },
    { kode:'M3',  login:5, kuesioner:5, kejelasan:4, booking:5, konselor:5, mood:5, kepuasan:5, durasi:100, status:'Valid' },
    { kode:'M4',  login:4, kuesioner:3, kejelasan:3, booking:3, konselor:4, mood:3, kepuasan:3, durasi:260, status:'Valid' },
    { kode:'M5',  login:5, kuesioner:4, kejelasan:5, booking:5, konselor:5, mood:4, kepuasan:5, durasi:160, status:'Valid' },
    { kode:'M6',  login:3, kuesioner:3, kejelasan:2, booking:3, konselor:3, mood:2, kepuasan:3, durasi:50,  status:'Abnormal' },
    { kode:'M7',  login:4, kuesioner:4, kejelasan:4, booking:4, konselor:4, mood:4, kepuasan:4, durasi:130, status:'Valid' },
    { kode:'M8',  login:5, kuesioner:5, kejelasan:5, booking:5, konselor:5, mood:5, kepuasan:5, durasi:120, status:'Valid' },
    { kode:'M9',  login:3, kuesioner:4, kejelasan:3, booking:4, konselor:4, mood:3, kepuasan:4, durasi:80,  status:'Valid' },
    { kode:'M10', login:4, kuesioner:4, kejelasan:4, booking:4, konselor:5, mood:4, kepuasan:4, durasi:100, status:'Valid' },
  ],
  // Sheet: DATA KONSELOR
  surveyKonselor: [
    { kode:'K1', kelola:4, lihat:5, jadwal:4, monitoring:5, rekomendasi:4, kepuasan:5, durasi:120, status:'Valid' },
    { kode:'K2', kelola:3, lihat:4, jadwal:3, monitoring:4, rekomendasi:3, kepuasan:4, durasi:135, status:'Valid' },
    { kode:'K3', kelola:5, lihat:5, jadwal:5, monitoring:5, rekomendasi:5, kepuasan:5, durasi:90,  status:'Valid' },
    { kode:'K4', kelola:4, lihat:3, jadwal:4, monitoring:3, rekomendasi:4, kepuasan:3, durasi:100, status:'Valid' },
    { kode:'K5', kelola:5, lihat:4, jadwal:5, monitoring:4, rekomendasi:5, kepuasan:5, durasi:115, status:'Valid' },
    { kode:'K6', kelola:3, lihat:3, jadwal:3, monitoring:3, rekomendasi:3, kepuasan:3, durasi:50,  status:'Abnormal' },
    { kode:'K7', kelola:4, lihat:4, jadwal:4, monitoring:4, rekomendasi:4, kepuasan:4, durasi:116, status:'Valid' },
    { kode:'K8', kelola:5, lihat:5, jadwal:5, monitoring:5, rekomendasi:5, kepuasan:5, durasi:200, status:'Valid' },
  ],
  // Statistik UX (dari Sheet ANALISIS STATISTIK)
  uxStats: {
    mahasiswa: {
      skorTotal: 75.71,
      valid: 9, abnormal: 1,
      mean:   { login:4.0, kuesioner:4.1, kejelasan:3.7, booking:4.1, konselor:4.4, mood:3.7, kepuasan:4.2 },
      median: { login:4.0, kuesioner:4.0, kejelasan:4.0, booking:4.0, konselor:4.5, mood:4.0, kepuasan:4.0 },
      stdev:  { login:0.817, kuesioner:0.738, kejelasan:0.949, booking:0.738, konselor:0.707, mood:1.0, kepuasan:0.782 },
      skorUX: { login:75.0, kuesioner:77.5, kejelasan:67.5, booking:77.5, konselor:85.0, mood:67.5, kepuasan:80.0 },
    },
    konselor: {
      skorTotal: 78.65,
      valid: 7, abnormal: 1,
      mean:   { kelola:4.125, lihat:4.125, jadwal:4.125, monitoring:4.125, rekomendasi:4.125, kepuasan:4.25 },
      median: { kelola:4.0,   lihat:4.0,   jadwal:4.0,   monitoring:4.0,   rekomendasi:4.0,   kepuasan:4.5 },
      stdev:  { kelola:0.835, lihat:0.835, jadwal:0.835, monitoring:0.835, rekomendasi:0.835, kepuasan:0.886 },
      skorUX: { kelola:78.125, lihat:78.125, jadwal:78.125, monitoring:78.125, rekomendasi:78.125, kepuasan:81.25 },
    },
  },

  // ── KUESIONER MENTAL HEALTH (10 pertanyaan) ────────────────
  kuesionerQuestions: [
    { id:0, text:'Seberapa sering kamu merasa sedih atau hampa dalam 2 minggu terakhir?', opts:['Tidak pernah','Beberapa hari','Lebih dari seminggu','Hampir setiap hari'], weights:[0,1,2,3] },
    { id:1, text:'Bagaimana kualitas tidurmu belakangan ini?', opts:['Sangat baik','Cukup baik','Kurang baik','Sangat buruk'], weights:[0,1,2,3] },
    { id:2, text:'Apakah kamu merasa cemas atau khawatir berlebihan?', opts:['Tidak sama sekali','Sesekali','Cukup sering','Sangat sering'], weights:[0,1,2,3] },
    { id:3, text:'Seberapa mudah kamu berkonsentrasi pada pekerjaan/belajar?', opts:['Sangat mudah','Cukup mudah','Agak sulit','Sangat sulit'], weights:[0,1,2,3] },
    { id:4, text:'Bagaimana nafsu makanmu akhir-akhir ini?', opts:['Normal','Sedikit berubah','Cukup berubah','Sangat terganggu'], weights:[0,1,2,3] },
    { id:5, text:'Apakah kamu merasa kehilangan minat pada hal yang biasa kamu sukai?', opts:['Tidak sama sekali','Sedikit berkurang','Cukup berkurang','Sangat berkurang'], weights:[0,1,2,3] },
    { id:6, text:'Seberapa sering kamu merasa lelah meski sudah istirahat?', opts:['Tidak pernah','Kadang-kadang','Sering','Selalu'], weights:[0,1,2,3] },
    { id:7, text:'Apakah kamu punya seseorang untuk diajak bicara tentang perasaanmu?', opts:['Ya, selalu','Ada beberapa','Hanya sedikit','Tidak ada'], weights:[0,1,2,3] },
    { id:8, text:'Seberapa sering kamu mengalami sakit fisik tanpa sebab jelas?', opts:['Tidak pernah','Jarang','Cukup sering','Sangat sering'], weights:[0,1,2,3] },
    { id:9, text:'Bagaimana pandanganmu terhadap masa depan saat ini?', opts:['Sangat optimis','Cukup positif','Agak pesimis','Sangat pesimis'], weights:[0,1,2,3] },
  ],

  // ── MOOD DATA (demo, 14 hari — dipakai di mood panel konselor) ─
  // Data mood mahasiswa dari DUMMY.users (id 1-5 mapped ke responden M1-M5)
  moodUsers: [
    { user_id:1, nama_user:'Andi Firmansyah',  nim:'2021001001', mood_level:3, mood_label:'Biasa',        catatan:'Agak lelah dengan skripsi',     riwayat_array:[2,1,2,3,4,4,3] },
    { user_id:2, nama_user:'Bunga Ramadhani',  nim:'2021001002', mood_level:4, mood_label:'Baik',          catatan:null,                             riwayat_array:[3,3,4,4,5,4,4] },
    { user_id:3, nama_user:'Citra Anggraeni',  nim:'2022002001', mood_level:5, mood_label:'Sangat Baik',   catatan:'Presentasi berjalan lancar!',    riwayat_array:[4,4,5,5,5,4,5] },
    { user_id:4, nama_user:'Dimas Prasetyo',   nim:'2020000004', mood_level:2, mood_label:'Buruk',         catatan:'Deadline menumpuk',              riwayat_array:[4,3,3,2,2,2,2] },
    { user_id:5, nama_user:'Eka Nuraini',      nim:'2022002005', mood_level:4, mood_label:'Baik',          catatan:null,                             riwayat_array:[3,4,4,4,5,4,4] },
    { user_id:7, nama_user:'Gilang Prayoga',   nim:'2023003002', mood_level:1, mood_label:'Sangat Buruk',  catatan:'Sangat overwhelmed',             riwayat_array:[3,2,2,1,1,1,1] },
    { user_id:8, nama_user:'Hana Salsabila',   nim:'2021001008', mood_level:null,mood_label:null,          catatan:null,                             riwayat_array:[4,4,3,3,4,3] },
  ],

  // ── FEEDBACK dari mahasiswa ─────────────────────────────────
  // Diambil dari skor survei yang tinggi (M3, M5, M8 = kepuasan 5)
  feedback: [
    { nama:'Andi F.',     bintang:5, kategori:'Kuesioner membantu',  pesan:'Platform ini benar-benar membantu saya memahami kondisi mental sendiri.', date:'14 Apr 2025', color:'#EAF3EE', tc:'#7C9E8A' },
    { nama:'Citra A.',    bintang:5, kategori:'Fitur lengkap',        pesan:'Suka sekali dengan profil konselor yang bisa dilihat sebelum daftar.', date:'13 Apr 2025', color:'#FDF0EC', tc:'#E8836A' },
    { nama:'Hana S.',     bintang:5, kategori:'Booking mudah',        pesan:'Proses booking sangat mudah dan konselor responsif!', date:'12 Apr 2025', color:'#F0EDF8', tc:'#9B8EC4' },
    { nama:'Eka N.',      bintang:4, kategori:'Mood tracker',         pesan:'Mood tracker sangat membantu, saya jadi lebih aware dengan kondisi diri.', date:'11 Apr 2025', color:'#FDF6E3', tc:'#D4A843' },
    { nama:'Jasmine O.',  bintang:4, kategori:'Info konselor jelas',  pesan:'Informasi konselor sangat jelas dan memudahkan pilihan.', date:'10 Apr 2025', color:'#E6F1FB', tc:'#378ADD' },
    { nama:'Anonim',      bintang:3, kategori:'Saran',                pesan:'Tolong tambahkan fitur video call langsung ya!', date:'09 Apr 2025', color:'#F8F8F8', tc:'#666' },
  ],
};

// ── GLOBAL HELPERS ─────────────────────────────────────────────
function showToast(msg, duration = 3000) {
  let t = document.getElementById('toast');
  if (!t) {
    t = document.createElement('div');
    t.id = 'toast'; t.className = 'toast';
    document.body.appendChild(t);
  }
  t.innerHTML = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), duration);
}

function openModal(id) {
  const el = document.getElementById(id);
  if (el) { el.classList.add('open'); document.body.style.overflow = 'hidden'; }
}

function closeModal(id) {
  const el = document.getElementById(id);
  if (el) { el.classList.remove('open'); document.body.style.overflow = ''; }
}

async function apiCall(url, method = 'GET', body = null) {
  const opts = { method, headers: { 'Content-Type': 'application/json' } };
  if (body) opts.body = JSON.stringify(body);
  try {
    const res  = await fetch(url, opts);
    const data = await res.json();
    return { ok: res.ok, status: res.status, data };
  } catch (err) {
    return { ok: false, error: err.message };
  }
}

function toggleFaq(btn) {
  const answer = btn.nextElementSibling;
  const isOpen = answer.classList.contains('open');
  document.querySelectorAll('.faq-a').forEach(a => a.classList.remove('open'));
  document.querySelectorAll('.faq-q').forEach(q => q.classList.remove('open'));
  if (!isOpen) { answer.classList.add('open'); btn.classList.add('open'); }
}

function toggleMobileNav() {
  document.getElementById('mobileNav')?.classList.toggle('open');
}

// ── SCROLL ANIMATIONS ──────────────────────────────────────────
const animObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const delay = e.target.dataset.delay || 0;
      setTimeout(() => e.target.classList.add('animated'), +delay);
      animObs.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('[data-anim]').forEach(el => animObs.observe(el));

// ── COUNT UP ────────────────────────────────────────────────────
const countObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const target = +e.target.dataset.count;
      const dur    = 1800;
      const step   = target / (dur / 16);
      let cur = 0;
      const t = setInterval(() => {
        cur = Math.min(cur + step, target);
        e.target.textContent = Math.round(cur).toLocaleString('id-ID');
        if (cur >= target) clearInterval(t);
      }, 16);
      countObs.unobserve(e.target);
    }
  });
}, { threshold: 0.5 });
document.querySelectorAll('[data-count]').forEach(el => countObs.observe(el));

// ── NAVBAR SCROLL ───────────────────────────────────────────────
const navbar = document.getElementById('navbar');
if (navbar) window.addEventListener('scroll', () => navbar.classList.toggle('scrolled', window.scrollY > 20));

// ── EXPOSE GLOBALS ──────────────────────────────────────────────
window.KS              = KS;
window.DUMMY           = DUMMY;
window.icon            = icon;
window.showToast       = showToast;
window.openModal       = openModal;
window.closeModal      = closeModal;
window.apiCall         = apiCall;
window.toggleFaq       = toggleFaq;
window.toggleMobileNav = toggleMobileNav;

KS.track(window.location.pathname.split('/').pop() || 'index', 'page_view');