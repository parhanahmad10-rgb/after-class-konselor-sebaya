-- ============================================================
-- TAMBAHAN: Fitur Tip untuk Konselor
-- Jalankan di phpMyAdmin → tab SQL → Go
-- ============================================================

CREATE TABLE IF NOT EXISTS konselor_tiptap (
    id INT AUTO_INCREMENT PRIMARY KEY,
    konselor_id INT NOT NULL UNIQUE,
    tiptap_username VARCHAR(100) NOT NULL,
    tiptap_url VARCHAR(300) NOT NULL,
    is_active TINYINT(1) DEFAULT 1,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (konselor_id) REFERENCES konselor(id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS tip_log (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    konselor_id INT NOT NULL,
    jadwal_id INT DEFAULT NULL,
    nominal_estimasi DECIMAL(10,2) DEFAULT NULL,
    catatan VARCHAR(255) DEFAULT NULL,
    status ENUM('diklik','selesai') DEFAULT 'diklik',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (konselor_id) REFERENCES konselor(id) ON DELETE CASCADE,
    FOREIGN KEY (jadwal_id) REFERENCES jadwal_konseling(id) ON DELETE SET NULL
) ENGINE=InnoDB;

INSERT IGNORE INTO konselor_tiptap (konselor_id, tiptap_username, tiptap_url) VALUES
(1, 'aditya.pratama', 'https://tiptap.id/aditya.pratama'),
(2, 'sari.dewi',      'https://tiptap.id/sari.dewi'),
(5, 'hendra.saputra', 'https://tiptap.id/hendra.saputra');
