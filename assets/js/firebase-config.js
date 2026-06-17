// ============================================================
// assets/js/firebase-config.js
// SATU FILE untuk semua Firebase initialization
// Pakai compat SDK agar bisa diakses dari script biasa (bukan module)
// ============================================================

// Konfigurasi Firebase
const FIREBASE_CONFIG = {
  apiKey:            "AIzaSyD5VcAvqF4SBf_sVjdX4q3bw9jV9p7viRY",
  authDomain:        "after-class-671df.firebaseapp.com",
  projectId:         "after-class-671df",
  storageBucket:     "after-class-671df.firebasestorage.app",
  messagingSenderId: "620322321596",
  appId:             "1:620322321596:web:fda3c7412011f64ad34cb9",
  measurementId:     "G-GQTZ7HSG1Y",
  databaseURL:       "https://after-class-671df-default-rtdb.asia-southeast1.firebasedatabase.app",
};

// Init Firebase (cegah double init)
if (!firebase.apps.length) {
  firebase.initializeApp(FIREBASE_CONFIG);
}

// ── Shortcut global ───────────────────────────────────────────
const AC = {
  auth:  firebase.auth(),
  db:    firebase.firestore(),
  rtdb:  firebase.database(),

  // ── Auth helpers ────────────────────────────────────────────
  async getRole(uid) {
    try {
      const kSnap = await this.db.collection('konselor').doc(uid).get();
      if (kSnap.exists) return { role: 'konselor', data: kSnap.data() };
      const aSnap = await this.db.collection('admins').doc(uid).get();
      if (aSnap.exists) return { role: 'admin', data: aSnap.data() };
      const uSnap = await this.db.collection('users').doc(uid).get();
      if (uSnap.exists) return { role: 'mahasiswa', data: uSnap.data() };
    } catch(e) { console.error('getRole error:', e); }
    return { role: null, data: null };
  },

  async login(email, password) {
    const cred = await this.auth.signInWithEmailAndPassword(email, password);
    const { role, data } = await this.getRole(cred.user.uid);
    return { uid: cred.user.uid, email, role, data };
  },

  async logout() {
    await this.auth.signOut();
    localStorage.clear();
    return true;
  },

  // ── Session helper ──────────────────────────────────────────
  saveSession(uid, nama, role) {
    localStorage.setItem('ac_uid',   uid);
    localStorage.setItem('ac_nama',  nama);
    localStorage.setItem('ac_role',  role);
  },

  getSession() {
    return {
      uid:  localStorage.getItem('ac_uid'),
      nama: localStorage.getItem('ac_nama'),
      role: localStorage.getItem('ac_role'),
    };
  },

  clearSession() {
    ['ac_uid','ac_nama','ac_role'].forEach(k => localStorage.removeItem(k));
  },

  isLoggedIn() {
    return !!localStorage.getItem('ac_uid');
  },

  // ── Firestore helpers ───────────────────────────────────────
  async getUser(uid) {
    const snap = await this.db.collection('users').doc(uid).get();
    return snap.exists ? { uid, ...snap.data() } : null;
  },

  async getKonselor(uid) {
    const snap = await this.db.collection('konselor').doc(uid).get();
    return snap.exists ? { uid, ...snap.data() } : null;
  },

  async getAllKonselor() {
    const snap = await this.db.collection('konselor').where('is_active','==',true).get();
    return snap.docs.map(d => ({ uid: d.id, ...d.data() }));
  },

  // ── Kasus ────────────────────────────────────────────────────
  async buatKasus(data) {
    const ref = this.db.collection('kasus').doc();
    const kasus = {
      id:           ref.id,
      user_id:      data.user_id,
      konselor_id:  data.konselor_id || null,
      judul:        data.judul,
      kategori:     data.kategori,
      urgensi:      data.urgensi || 'sedang',
      isi_kasus:    data.isi_kasus,
      tanggal_sesi: data.tanggal_sesi || null,
      jam_sesi:     data.jam_sesi || null,
      status:       'menunggu',
      is_anonim:    data.is_anonim || false,
      nama_user:    data.nama_user || 'Anonim',
      created_at:   firebase.firestore.FieldValue.serverTimestamp(),
      updated_at:   firebase.firestore.FieldValue.serverTimestamp(),
    };
    await ref.set(kasus);
    return ref.id;
  },

  async updateKasus(id, updates) {
    await this.db.collection('kasus').doc(id).update({
      ...updates,
      updated_at: firebase.firestore.FieldValue.serverTimestamp(),
    });
  },

  // Listen kasus milik mahasiswa
  listenKasusMahasiswa(userId, callback) {
    return this.db.collection('kasus')
      .where('user_id', '==', userId)
      .orderBy('created_at', 'desc')
      .onSnapshot(snap => {
        callback(snap.docs.map(d => ({ id: d.id, ...d.data() })));
      });
  },

  // Listen semua kasus untuk konselor
  listenKasusKonselor(konselorId, callback) {
    return this.db.collection('kasus')
      .where('status', 'in', ['menunggu','diproses','kritis'])
      .orderBy('created_at', 'desc')
      .onSnapshot(snap => {
        callback(snap.docs.map(d => ({ id: d.id, ...d.data() })));
      });
  },

  // Listen kasus yang ditugaskan ke konselor ini
  listenKasusAssigned(konselorId, callback) {
    return this.db.collection('kasus')
      .where('konselor_id', '==', konselorId)
      .orderBy('created_at', 'desc')
      .onSnapshot(snap => {
        callback(snap.docs.map(d => ({ id: d.id, ...d.data() })));
      });
  },

  // ── Jadwal ───────────────────────────────────────────────────
  async getSlotTersedia(konselorId) {
    const snap = await this.db.collection('jadwal_slot')
      .where('konselor_id', '==', konselorId)
      .where('tersedia', '==', true)
      .orderBy('tanggal')
      .get();
    return snap.docs.map(d => ({ id: d.id, ...d.data() }));
  },

  async buatJadwal(data) {
    const ref = this.db.collection('jadwal').doc();
    await ref.set({
      id:           ref.id,
      kasus_id:     data.kasus_id,
      user_id:      data.user_id,
      konselor_id:  data.konselor_id,
      tanggal:      data.tanggal,
      jam:          data.jam,
      metode:       data.metode || 'chat',
      status:       'menunggu_konfirmasi',
      created_at:   firebase.firestore.FieldValue.serverTimestamp(),
    });
    return ref.id;
  },

  listenJadwalKonselor(konselorId, callback) {
    return this.db.collection('jadwal')
      .where('konselor_id', '==', konselorId)
      .orderBy('tanggal')
      .onSnapshot(snap => {
        callback(snap.docs.map(d => ({ id: d.id, ...d.data() })));
      });
  },

  listenJadwalMahasiswa(userId, callback) {
    return this.db.collection('jadwal')
      .where('user_id', '==', userId)
      .orderBy('tanggal')
      .onSnapshot(snap => {
        callback(snap.docs.map(d => ({ id: d.id, ...d.data() })));
      });
  },

  // ── Chat ─────────────────────────────────────────────────────
  async buatChatRoom(kasusId, userId, konselorId) {
    // Cek berdasarkan kasus_id (1 kasus = 1 room)
    const byKasus = await this.db.collection('chat_rooms')
      .where('kasus_id', '==', kasusId).get();
    if (!byKasus.empty) return byKasus.docs[0].id;

    // Cek juga berdasarkan user + konselor (cegah duplikat antar kasus)
    const byPair = await this.db.collection('chat_rooms')
      .where('user_id', '==', userId)
      .where('konselor_id', '==', konselorId)
      .get();
    if (!byPair.empty) {
      // Update kasus_id ke room yang sudah ada
      await byPair.docs[0].ref.update({ kasus_id: kasusId });
      return byPair.docs[0].id;
    }

    const ref = this.db.collection('chat_rooms').doc();
    await ref.set({
      id:          ref.id,
      kasus_id:    kasusId,
      user_id:     userId,
      konselor_id: konselorId,
      status:      'aktif',
      created_at:  firebase.firestore.FieldValue.serverTimestamp(),
    });
    return ref.id;
  },

  // Kirim pesan ke RTDB
  async kirimPesan(roomId, pesan, senderId, senderRole) {
    const ref = this.rtdb.ref(`chat_messages/${roomId}`).push();
    await ref.set({
      id:          ref.key,
      pesan,
      sender_id:   senderId,
      sender_role: senderRole,
      timestamp:   firebase.database.ServerValue.TIMESTAMP,
      created_at:  new Date().toISOString(),
      read:        false,
    });
    return ref.key;
  },

  // Listen pesan real-time
  listenPesan(roomId, callback) {
    const ref = this.rtdb.ref(`chat_messages/${roomId}`);
    ref.on('value', snap => {
      if (!snap.exists()) { callback([]); return; }
      const msgs = Object.values(snap.val())
        .sort((a,b) => (a.timestamp||0) - (b.timestamp||0));
      callback(msgs);
    });
    return () => ref.off('value');
  },

  // ── Mood ─────────────────────────────────────────────────────
  async simpanMood(userId, level, label, catatan = '') {
    const today = new Date().toISOString().split('T')[0];
    await this.db.collection('mood_logs').doc(`${userId}_${today}`).set({
      user_id:   userId,
      mood_level: level,
      mood_label: label,
      catatan,
      tanggal:   today,
      created_at: firebase.firestore.FieldValue.serverTimestamp(),
    }, { merge: true });
  },

  async getMoodRiwayat(userId, hari = 14) {
    const snap = await this.db.collection('mood_logs')
      .where('user_id', '==', userId)
      .orderBy('tanggal', 'desc')
      .limit(hari)
      .get();
    return snap.docs.map(d => d.data()).sort((a,b) => a.tanggal.localeCompare(b.tanggal));
  },

  // ── Survey UX ────────────────────────────────────────────────
  async simpanSurvey(userId, jawaban, catatan = '') {
    await this.db.collection('survey_ux').doc(String(userId)).set({
      user_id:     String(userId),
      tipe:        'mahasiswa',
      status:      'Valid',
      s_login:     jawaban.login     || null,
      s_kuesioner: jawaban.kuesioner || null,
      s_kejelasan: jawaban.kejelasan || null,
      s_booking:   jawaban.booking   || null,
      s_konselor:  jawaban.konselor  || null,
      s_mood:      jawaban.mood      || null,
      s_kepuasan:  jawaban.kepuasan  || null,
      jawaban,
      catatan:     catatan || null,
      kepuasan:    jawaban.kepuasan  || null,
      created_at:  firebase.firestore.FieldValue.serverTimestamp(),
    }, { merge: true });
  },

  async sudahIsiSurvey(userId) {
    const snap = await this.db.collection('survey_ux').doc(String(userId)).get();
    return snap.exists;
  },

  // Listen survey untuk statistik real-time
  listenSurvey(callback) {
    return this.db.collection('survey_ux')
      .where('tipe', '==', 'mahasiswa')
      .onSnapshot(snap => {
        callback(snap.docs.map(d => d.data()));
      });
  },

  // ── Notifikasi ───────────────────────────────────────────────
  async kirimNotif(userId, notif) {
    await this.db.collection('notifikasi').add({
      user_id:  userId,
      judul:    notif.judul,
      pesan:    notif.pesan,
      tipe:     notif.tipe || 'info', // info, sukses, warning, error
      dibaca:   false,
      link:     notif.link || null,
      created_at: firebase.firestore.FieldValue.serverTimestamp(),
    });
  },

  listenNotif(userId, callback) {
    // Gunakan onSnapshot tanpa orderBy untuk hindari index error
    return this.db.collection('notifikasi')
      .where('user_id', '==', userId)
      .onSnapshot(snap => {
        const notifs = snap.docs
          .map(d => ({ id: d.id, ...d.data() }))
          .sort((a,b) => {
            const ta = a.created_at?.seconds || 0;
            const tb = b.created_at?.seconds || 0;
            return tb - ta;
          })
          .slice(0, 20);
        callback(notifs);
      });
  },

  async tandaiDibaca(notifId) {
    await this.db.collection('notifikasi').doc(notifId).update({ dibaca: true });
  },

  // ── Rating konselor ──────────────────────────────────────────
  async beriRating(userId, konselorId, bintang, catatan = '') {
    const ref = this.db.collection('rating_konselor').doc(`${userId}_${konselorId}`);
    await ref.set({
      user_id:     userId,
      konselor_id: konselorId,
      bintang,
      catatan,
      created_at:  firebase.firestore.FieldValue.serverTimestamp(),
    }, { merge: true });

    // Update avg_rating konselor
    const ratings = await this.db.collection('rating_konselor')
      .where('konselor_id', '==', konselorId).get();
    const avg = ratings.docs.reduce((s,d)=>s+d.data().bintang,0) / ratings.size;
    await this.db.collection('konselor').doc(konselorId).update({
      avg_rating: Math.round(avg * 100) / 100,
    });
  },

  // ── Utils ────────────────────────────────────────────────────
  fmtTgl(ts) {
    if (!ts) return '—';
    const d = ts.toDate ? ts.toDate() : new Date(ts);
    return d.toLocaleDateString('id-ID', { day:'numeric', month:'short', year:'numeric' });
  },

  fmtJam(ts) {
    if (!ts) return '—';
    const d = ts.toDate ? ts.toDate() : new Date(ts);
    return d.toLocaleTimeString('id-ID', { hour:'2-digit', minute:'2-digit' });
  },

  initials(nama = '') {
    return nama.split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase() || '?';
  },
};

// Expose global
window.AC = AC;
