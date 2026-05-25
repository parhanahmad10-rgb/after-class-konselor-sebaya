// ============================================================
// assets/js/firebase-config.js
// Konfigurasi Firebase untuk After Class
// ============================================================

// Import Firebase SDKs via CDN (tidak perlu npm/node)
import { initializeApp }          from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getAuth }                from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { getFirestore }           from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import { getDatabase }            from "https://www.gstatic.com/firebasejs/10.12.0/firebase-database.js";
import { getAnalytics }           from "https://www.gstatic.com/firebasejs/10.12.0/firebase-analytics.js";

// ── Config ───────────────────────────────────────────────────
const firebaseConfig = {
  apiKey:            "AIzaSyD5VcAvqF4SBf_sVjdX4q3bw9jV9p7viRY",
  authDomain:        "after-class-671df.firebaseapp.com",
  projectId:         "after-class-671df",
  storageBucket:     "after-class-671df.firebasestorage.app",
  messagingSenderId: "620322321596",
  appId:             "1:620322321596:web:fda3c7412011f64ad34cb9",
  measurementId:     "G-GQTZ7HSG1Y",
  // ⚠️ Ganti URL ini dengan URL Realtime Database kamu
  // Cek di: Firebase Console → Realtime Database → URL di bagian atas
  databaseURL: "https://after-class-671df-default-rtdb.asia-southeast1.firebasedatabase.app",
};

// ── Initialize ────────────────────────────────────────────────
const app       = initializeApp(firebaseConfig);
const auth      = getAuth(app);
const db        = getFirestore(app);
const rtdb      = getDatabase(app);
const analytics = getAnalytics(app);

export { app, auth, db, rtdb, analytics };