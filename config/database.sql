-- ============================================================
-- KONSELOR SEBAYA - Database Schema
-- Compatible: MySQL 8.0+
-- Run: mysql -u root -p < database.sql
-- ============================================================

CREATE DATABASE IF NOT EXISTS konselor_sebaya CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE konselor_sebaya;

-- ============================================================
-- TABLE: users (mahasiswa)
-- ============================================================
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nim VARCHAR(20) UNIQUE,
    nama VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    fakultas VARCHAR(100),
    prodi VARCHAR(100),
    angkatan YEAR,
    foto_profil VARCHAR(255) DEFAULT NULL,
    is_verified TINYINT(1) DEFAULT 0,
    is_active TINYINT(1) DEFAULT 1,
    last_login DATETIME DEFAULT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ============================================================
-- TABLE: konselor
-- ============================================================
CREATE TABLE IF NOT EXISTS konselor (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nip VARCHAR(30) UNIQUE,
    nama VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    foto_profil VARCHAR(255) DEFAULT NULL,
    bio TEXT,
    spesialisasi JSON COMMENT 'Array of specialization strings',
    pendidikan VARCHAR(200),
    sertifikasi JSON COMMENT 'Array of certification objects',
    is_active TINYINT(1) DEFAULT 1,
    is_verified TINYINT(1) DEFAULT 0,
    total_kasus INT DEFAULT 0,
    avg_rating DECIMAL(3,2) DEFAULT 0.00,
    grading_score DECIMAL(10,2) DEFAULT 0.00 COMMENT 'Formula: (total_kasus * bobot) + avg_rating',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ============================================================
-- TABLE: kasus (sesi konseling)
-- ============================================================
CREATE TABLE IF NOT EXISTS kasus (
    id INT AUTO_INCREMENT PRIMARY KEY,
    kode_kasus VARCHAR(20) UNIQUE COMMENT 'KS-YYYYMMDD-XXXX',
    user_id INT NOT NULL,
    konselor_id INT,
    kategori ENUM('akademik','lingkungan_rumah','konflik_dosen','konflik_staf','konflik_satpam','kekerasan_seksual','tekanan_mental','relasi_sosial','keuangan','lainnya') NOT NULL,
    sub_kategori VARCHAR(100),
    judul VARCHAR(255) NOT NULL,
    deskripsi LONGTEXT,
    media_url VARCHAR(500) COMMENT 'Path to uploaded video/audio',
    media_type ENUM('text','audio','video') DEFAULT 'text',
    tingkat_urgensi ENUM('rendah','sedang','tinggi','kritis') DEFAULT 'sedang',
    status ENUM('masuk','diproses','selesai','ditutup','dirujuk') DEFAULT 'masuk',
    bobot_keberhasilan DECIMAL(3,2) DEFAULT 0.00 COMMENT '0.0 - 1.0, assigned by konselor after resolution',
    catatan_konselor TEXT,
    is_anonim TINYINT(1) DEFAULT 0,
    durasi_sesi INT DEFAULT 0 COMMENT 'in minutes',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    selesai_at DATETIME DEFAULT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (konselor_id) REFERENCES konselor(id) ON DELETE SET NULL
) ENGINE=InnoDB;

-- ============================================================
-- TABLE: ratings (rating konselor dari user)
-- ============================================================
CREATE TABLE IF NOT EXISTS ratings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    kasus_id INT NOT NULL,
    user_id INT NOT NULL,
    konselor_id INT NOT NULL,
    bintang TINYINT NOT NULL CHECK (bintang BETWEEN 1 AND 5),
    komentar TEXT,
    trigger_bintang1 TINYINT(1) DEFAULT 0 COMMENT 'Flag if rating=1 on profile page',
    alasan_bintang1 ENUM('data_tidak_jelas','tidak_sesuai_kenyataan','konselor_tidak_responsive','lainnya') DEFAULT NULL,
    detail_alasan TEXT DEFAULT NULL,
    is_validated TINYINT(1) DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (kasus_id) REFERENCES kasus(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (konselor_id) REFERENCES konselor(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ============================================================
-- TABLE: kuesioner_responses
-- ============================================================
CREATE TABLE IF NOT EXISTS kuesioner_responses (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT DEFAULT NULL COMMENT 'NULL if anonymous',
    session_id VARCHAR(64) NOT NULL,
    jawaban JSON NOT NULL COMMENT '{q_id: answer_index}',
    skor INT NOT NULL,
    kategori_skor ENUM('sehat','perlu_perhatian','perlu_bantuan') NOT NULL,
    rekomendasi TEXT,
    trigger_konseling TINYINT(1) DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB;

-- ============================================================
-- TABLE: feedback (platform feedback)
-- ============================================================
CREATE TABLE IF NOT EXISTS feedback (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT DEFAULT NULL,
    nama VARCHAR(100) DEFAULT 'Anonim',
    bintang TINYINT NOT NULL,
    kategori VARCHAR(100),
    pesan TEXT NOT NULL,
    status ENUM('baru','dibaca','ditindaklanjuti') DEFAULT 'baru',
    balasan TEXT DEFAULT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB;

-- ============================================================
-- TABLE: backlog (product backlog dari user feedback)
-- ============================================================
CREATE TABLE IF NOT EXISTS backlog (
    id INT AUTO_INCREMENT PRIMARY KEY,
    sumber ENUM('rating_bintang1','feedback','kuesioner','manual') NOT NULL,
    referensi_id INT COMMENT 'ID from source table',
    judul VARCHAR(255) NOT NULL,
    deskripsi TEXT,
    rice_reach INT DEFAULT 0 COMMENT '1-100: berapa banyak user terpengaruh',
    rice_impact TINYINT DEFAULT 0 COMMENT '1-3: dampak per user (1=minimal,2=sedang,3=massive)',
    rice_confidence TINYINT DEFAULT 0 COMMENT '10-100%: keyakinan estimasi',
    rice_effort DECIMAL(4,1) DEFAULT 1.0 COMMENT 'person-months',
    rice_score DECIMAL(10,2) DEFAULT 0.00 COMMENT '(R*I*C)/E',
    prioritas ENUM('critical','high','medium','low') DEFAULT 'medium',
    status ENUM('backlog','in_progress','done','rejected') DEFAULT 'backlog',
    sprint_target INT DEFAULT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ============================================================
-- TABLE: activity_log (user journey analytics)
-- ============================================================
CREATE TABLE IF NOT EXISTS activity_log (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id INT DEFAULT NULL,
    session_id VARCHAR(64) NOT NULL,
    halaman VARCHAR(100) NOT NULL,
    aksi VARCHAR(100) NOT NULL,
    elemen VARCHAR(100) DEFAULT NULL,
    metadata JSON DEFAULT NULL,
    ip_address VARCHAR(45),
    user_agent VARCHAR(500),
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_session (session_id),
    INDEX idx_user (user_id),
    INDEX idx_created (created_at),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB;

-- ============================================================
-- TABLE: admin
-- ============================================================
CREATE TABLE IF NOT EXISTS admin (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nama VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('superadmin','admin') DEFAULT 'admin',
    is_active TINYINT(1) DEFAULT 1,
    last_login DATETIME DEFAULT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ============================================================
-- STORED PROCEDURE: Update Grading Konselor
-- ============================================================
DELIMITER $$
CREATE PROCEDURE update_grading_konselor(IN p_konselor_id INT)
BEGIN
    DECLARE v_total_kasus INT;
    DECLARE v_avg_rating DECIMAL(3,2);
    DECLARE v_bobot_rata DECIMAL(3,2);
    DECLARE v_grading DECIMAL(10,2);

    SELECT COUNT(*) INTO v_total_kasus FROM kasus 
    WHERE konselor_id = p_konselor_id AND status IN ('selesai','ditutup');
    
    SELECT COALESCE(AVG(bintang), 0) INTO v_avg_rating FROM ratings 
    WHERE konselor_id = p_konselor_id;
    
    SELECT COALESCE(AVG(bobot_keberhasilan), 0.5) INTO v_bobot_rata FROM kasus
    WHERE konselor_id = p_konselor_id AND status = 'selesai';
    
    SET v_grading = (v_total_kasus * v_bobot_rata) + (v_avg_rating * 10);
    
    UPDATE konselor SET 
        total_kasus = v_total_kasus,
        avg_rating = v_avg_rating,
        grading_score = v_grading
    WHERE id = p_konselor_id;
END$$
DELIMITER ;

-- ============================================================
-- STORED PROCEDURE: RICE Score Calculator
-- ============================================================
DELIMITER $$
CREATE PROCEDURE calculate_rice(IN p_backlog_id INT)
BEGIN
    DECLARE v_reach, v_impact, v_confidence INT;
    DECLARE v_effort DECIMAL(4,1);
    DECLARE v_score DECIMAL(10,2);
    
    SELECT rice_reach, rice_impact, rice_confidence, rice_effort 
    INTO v_reach, v_impact, v_confidence, v_effort
    FROM backlog WHERE id = p_backlog_id;
    
    IF v_effort > 0 THEN
        SET v_score = (v_reach * v_impact * (v_confidence / 100)) / v_effort;
        UPDATE backlog SET rice_score = v_score, 
            prioritas = CASE
                WHEN v_score >= 1000 THEN 'critical'
                WHEN v_score >= 500 THEN 'high'
                WHEN v_score >= 100 THEN 'medium'
                ELSE 'low'
            END
        WHERE id = p_backlog_id;
    END IF;
END$$
DELIMITER ;

-- ============================================================
-- TRIGGER: Auto-create backlog on bintang 1 rating
-- ============================================================
DELIMITER $$
CREATE TRIGGER after_rating_insert
AFTER INSERT ON ratings
FOR EACH ROW
BEGIN
    IF NEW.bintang = 1 THEN
        INSERT INTO backlog (sumber, referensi_id, judul, deskripsi, rice_reach, rice_impact, rice_confidence, rice_effort, rice_score, prioritas)
        VALUES (
            'rating_bintang1', NEW.id,
            CONCAT('Review Rating 1 Bintang - Konselor ID:', NEW.konselor_id),
            NEW.detail_alasan,
            50, 3, 80, 0.5,
            (50 * 3 * 0.8) / 0.5,
            'high'
        );
    END IF;
END$$
DELIMITER ;

-- ============================================================
-- TRIGGER: Auto-update grading after rating
-- ============================================================
DELIMITER $$
CREATE TRIGGER after_rating_update_grading
AFTER INSERT ON ratings
FOR EACH ROW
BEGIN
    CALL update_grading_konselor(NEW.konselor_id);
END$$
DELIMITER ;

-- ============================================================
-- DEFAULT ADMIN ACCOUNT
-- password: Admin@KS2025 (bcrypt hash)
-- ============================================================
INSERT IGNORE INTO admin (nama, email, password_hash, role) VALUES 
('Super Admin', 'admin@konselorsebaya.id', '$2y$12$LQv3c1yqBWVHxkd0LHAkCOYz6TIxJA1YJh1C5hQ8X9v1vQqXkj6Ne', 'superadmin');

-- ============================================================
-- DUMMY DATA: 5 Konselor
-- ============================================================
INSERT INTO konselor (nip, nama, email, password_hash, foto_profil, bio, spesialisasi, pendidikan, sertifikasi, is_active, is_verified, total_kasus, avg_rating, grading_score) VALUES
('KS-001', 'Aditya Pratama, M.Psi', 'aditya@konselorsebaya.id', '$2y$12$hash1', 'konselor_1.jpg',
 'Konselor berpengalaman 5 tahun dalam bidang psikologi pendidikan dan konseling mahasiswa.',
 '["Tekanan Akademik","Manajemen Stres","Motivasi Belajar","Prokrastinasi"]',
 'S2 Psikologi - Universitas Indonesia',
 '[{"nama":"Certified Counselor Indonesia","tahun":2020},{"nama":"CBT Practitioner","tahun":2022}]',
 1, 1, 127, 4.72, 193.96),

('KS-002', 'Sari Dewi Lestari, S.Psi', 'sari@konselorsebaya.id', '$2y$12$hash2', 'konselor_2.jpg',
 'Spesialis konseling relasi sosial dan konflik interpersonal. Aktif sejak 2021.',
 '["Konflik Interpersonal","Relasi Sosial","Kekerasan Seksual","PPKS"]',
 'S1 Psikologi - Universitas Gadjah Mada',
 '[{"nama":"PPKS Certified","tahun":2021},{"nama":"Trauma Informed Care","tahun":2023}]',
 1, 1, 98, 4.85, 155.68),

('KS-003', 'Bima Wicaksono, M.Psi', 'bima@konselorsebaya.id', '$2y$12$hash3', 'konselor_3.jpg',
 'Fokus pada isu kesehatan mental mahasiswa baru dan adaptasi lingkungan kampus.',
 '["Adaptasi Kampus","Kecemasan","Depresi Ringan","Konflik dengan Dosen"]',
 'S2 Psikologi Klinis - Universitas Airlangga',
 '[{"nama":"Mental Health First Aid","tahun":2021}]',
 1, 1, 84, 4.61, 134.01),

('KS-004', 'Rizki Amalia, S.Psi', 'rizki@konselorsebaya.id', '$2y$12$hash4', 'konselor_4.jpg',
 'Konselor muda yang energik, spesialis masalah keuangan mahasiswa dan tekanan keluarga.',
 '["Tekanan Keluarga","Masalah Keuangan","Lingkungan Rumah","Burnout"]',
 'S1 Bimbingan Konseling - Universitas Negeri Malang',
 '[{"nama":"Financial Counseling Basic","tahun":2022}]',
 1, 1, 61, 4.49, 107.31),

('KS-005', 'Hendra Saputra, M.Psi', 'hendra@konselorsebaya.id', '$2y$12$hash5', 'konselor_5.jpg',
 'Spesialis kasus kompleks dan konseling jangka panjang. Pengalaman 7 tahun.',
 '["Kasus Kompleks","Konseling Jangka Panjang","Konflik Institusional","Mediasi"]',
 'S2 Psikologi - Universitas Padjadjaran',
 '[{"nama":"Advanced Counseling","tahun":2019},{"nama":"Mediator Bersertifikat","tahun":2021}]',
 1, 1, 143, 4.68, 217.76);

-- ============================================================
-- DUMMY DATA: 30 Users
-- ============================================================
INSERT INTO users (nim, nama, email, password_hash, fakultas, prodi, angkatan, is_verified, is_active) VALUES
('2021001001','Andi Firmansyah','andi.f@student.ac.id','$2y$12$hash','FMIPA','Matematika',2021,1,1),
('2021001002','Bunga Ramadhani','bunga.r@student.ac.id','$2y$12$hash','FEB','Akuntansi',2021,1,1),
('2022002001','Citra Kusuma','citra.k@student.ac.id','$2y$12$hash','FH','Hukum',2022,1,1),
('2022002002','Daffa Rizaldi','daffa.r@student.ac.id','$2y$12$hash','FT','Teknik Sipil',2022,1,1),
('2022002003','Elsa Maharani','elsa.m@student.ac.id','$2y$12$hash','FK','Kedokteran',2022,1,1),
('2023003001','Fajar Nugroho','fajar.n@student.ac.id','$2y$12$hash','FISIP','Ilmu Komunikasi',2023,1,1),
('2023003002','Gilang Prayoga','gilang.p@student.ac.id','$2y$12$hash','FT','Teknik Informatika',2023,1,1),
('2023003003','Hana Salsabila','hana.s@student.ac.id','$2y$12$hash','FEB','Manajemen',2023,1,1),
('2023003004','Irfan Maulana','irfan.m@student.ac.id','$2y$12$hash','FH','Hukum',2023,1,1),
('2023003005','Jasmine Oktavia','jasmine.o@student.ac.id','$2y$12$hash','FK','Farmasi',2023,1,1),
('2021001003','Kurnia Putra','kurnia.p@student.ac.id','$2y$12$hash','FMIPA','Fisika',2021,1,1),
('2021001004','Lina Hartati','lina.h@student.ac.id','$2y$12$hash','FEB','Ekonomi',2021,1,1),
('2022002004','Muhammad Rafi','m.rafi@student.ac.id','$2y$12$hash','FT','Teknik Elektro',2022,1,1),
('2022002005','Nadia Cantika','nadia.c@student.ac.id','$2y$12$hash','FISIP','Sosiologi',2022,1,1),
('2023003006','Oscar Bramantyo','oscar.b@student.ac.id','$2y$12$hash','FH','Hukum Bisnis',2023,1,1),
('2024004001','Putri Aulia','putri.a@student.ac.id','$2y$12$hash','FK','Kedokteran',2024,1,1),
('2024004002','Qori Rahayu','qori.r@student.ac.id','$2y$12$hash','FEB','Akuntansi',2024,1,1),
('2024004003','Reza Pratama','reza.p@student.ac.id','$2y$12$hash','FT','Teknik Mesin',2024,1,1),
('2024004004','Sinta Dewi','sinta.d@student.ac.id','$2y$12$hash','FMIPA','Kimia',2024,1,1),
('2024004005','Taufik Hidayat','taufik.h@student.ac.id','$2y$12$hash','FISIP','Administrasi',2024,1,1),
('2021001005','Ulfa Nuraini','ulfa.n@student.ac.id','$2y$12$hash','FH','Hukum',2021,1,1),
('2022002006','Vino Ardiansyah','vino.a@student.ac.id','$2y$12$hash','FT','Arsitektur',2022,1,1),
('2023003007','Wulan Sari','wulan.s@student.ac.id','$2y$12$hash','FEB','Manajemen',2023,1,1),
('2023003008','Xander Nugraha','xander.n@student.ac.id','$2y$12$hash','FT','Teknik Informatika',2023,1,1),
('2024004006','Yanti Permata','yanti.p@student.ac.id','$2y$12$hash','FK','Keperawatan',2024,1,1),
('2024004007','Zahra Fitria','zahra.f@student.ac.id','$2y$12$hash','FMIPA','Biologi',2024,1,1),
('2021001006','Agus Setiawan','agus.s@student.ac.id','$2y$12$hash','FEB','Ekonomi',2021,1,1),
('2022002007','Bella Anggraini','bella.a@student.ac.id','$2y$12$hash','FISIP','Ilmu Politik',2022,1,1),
('2023003009','Cahyo Wibowo','cahyo.w@student.ac.id','$2y$12$hash','FT','Teknik Sipil',2023,1,1),
('2024004008','Diana Putri','diana.p@student.ac.id','$2y$12$hash','FK','Kedokteran',2024,1,1);

-- ============================================================
-- DUMMY DATA: 45 Kasus
-- ============================================================
INSERT INTO kasus (kode_kasus, user_id, konselor_id, kategori, sub_kategori, judul, deskripsi, media_type, tingkat_urgensi, status, bobot_keberhasilan, durasi_sesi, created_at, selesai_at) VALUES
('KS-20240101-0001',1,1,'akademik','Skripsi','Kesulitan Menyelesaikan Skripsi Bab 3','Sudah 6 bulan tidak ada perkembangan, pembimbing sulit dihubungi','text','sedang','selesai',0.85,120,'2024-01-15 09:00:00','2024-02-20 14:00:00'),
('KS-20240102-0002',2,2,'kekerasan_seksual','Pelecehan Verbal','Pelecehan Verbal dari Senior di Organisasi','Mengalami komentar tidak pantas secara berulang dari senior','text','kritis','selesai',0.90,240,'2024-01-18 10:00:00','2024-02-05 15:00:00'),
('KS-20240103-0003',3,3,'konflik_dosen','Nilai Tidak Adil','Merasa Nilai Ujian Tidak Sesuai dengan Usaha','Dosen memberikan nilai D padahal sudah mengumpulkan semua tugas','text','sedang','selesai',0.75,90,'2024-01-20 13:00:00','2024-03-01 10:00:00'),
('KS-20240104-0004',4,1,'tekanan_mental','Burnout','Burnout Kuliah Sambil Kerja','Menjalani kuliah malam sambil kerja siang, kelelahan ekstrem','audio','tinggi','selesai',0.80,150,'2024-01-22 16:00:00','2024-02-28 11:00:00'),
('KS-20240105-0005',5,2,'akademik','IPK Anjlok','IPK Turun Drastis Semester 4','IPK dari 3.8 turun ke 2.9, merasa gagal dan malu','text','tinggi','selesai',0.88,180,'2024-01-25 08:00:00','2024-03-10 09:00:00'),
('KS-20240106-0006',6,4,'lingkungan_rumah','Tekanan Orang Tua','Dipaksa Pindah Jurusan oleh Orang Tua','Ingin ambil jurusan seni tapi orang tua memaksa tetap di teknik','text','sedang','selesai',0.70,120,'2024-02-01 11:00:00','2024-03-15 13:00:00'),
('KS-20240107-0007',7,3,'tekanan_mental','Kecemasan','Anxiety Berlebihan Menjelang Ujian','Tidak bisa tidur, jantung berdebar, mual setiap minggu ujian','text','tinggi','selesai',0.82,90,'2024-02-05 14:00:00','2024-03-20 10:00:00'),
('KS-20240108-0008',8,5,'konflik_staf','Administrasi','Bermasalah dengan Staff Akademik','Staff tidak mau memproses pengajuan surat keterangan sudah 2 bulan','text','sedang','selesai',0.78,60,'2024-02-10 10:00:00','2024-03-05 14:00:00'),
('KS-20240109-0009',9,1,'akademik','Plagiasi','Dituduh Plagiat Tanpa Bukti','Dosen menuduh plagiasi tapi tidak ada bukti konkret','text','kritis','selesai',0.92,200,'2024-02-12 09:00:00','2024-04-01 11:00:00'),
('KS-20240110-0010',10,2,'relasi_sosial','Perundungan','Perundungan di Grup Angkatan','Dijauhi dan diejek di grup WhatsApp angkatan','text','tinggi','selesai',0.85,150,'2024-02-15 13:00:00','2024-03-30 10:00:00'),
('KS-20240111-0011',11,4,'keuangan','Biaya Kuliah','UKT Tidak Bisa Dibayar, Terancam DO','Orang tua kena PHK, tidak ada dana untuk UKT semester ini','text','kritis','selesai',0.88,90,'2024-02-18 10:00:00','2024-03-25 15:00:00'),
('KS-20240112-0012',12,3,'akademik','Seminar','Gagal Seminar Proposal 3 Kali','Sudah 3x seminar, selalu ada yang perlu diperbaiki, depresi','audio','tinggi','selesai',0.80,180,'2024-02-20 14:00:00','2024-04-10 09:00:00'),
('KS-20240113-0013',13,5,'konflik_dosen','Diskriminasi','Merasa Didiskriminasi karena Aktif Berorganisasi','Nilai selalu lebih rendah dari teman yang tidak berorganisasi','text','sedang','selesai',0.75,120,'2024-03-01 11:00:00','2024-04-20 13:00:00'),
('KS-20240114-0014',14,1,'tekanan_mental','Depresi','Gejala Depresi Setelah Putus Cinta','Tidak mau makan, tidak keluar kamar, IPK hancur','text','kritis','selesai',0.90,240,'2024-03-05 09:00:00','2024-04-30 14:00:00'),
('KS-20240115-0015',15,2,'kekerasan_seksual','Pelecehan Fisik','Pelecehan oleh Senior saat MOS','Disentuh secara tidak pantas saat kegiatan orientasi mahasiswa baru','text','kritis','selesai',0.95,300,'2024-03-10 10:00:00','2024-04-15 11:00:00'),
('KS-20240116-0016',16,3,'akademik','Skripsi','Dosen Pembimbing Skripsi Tidak Bisa Dihubungi','6 bulan tidak ada respons dari pembimbing, sidang tinggal 2 bulan','text','tinggi','selesai',0.78,90,'2024-03-15 13:00:00','2024-05-01 10:00:00'),
('KS-20240117-0017',17,4,'lingkungan_rumah','KDRT','Mengalami KDRT di Keluarga, Konsentrasi Kuliah Terganggu','Ayah sering marah dan kekerasan, takut pulang ke rumah','text','kritis','selesai',0.88,240,'2024-03-20 14:00:00','2024-05-15 13:00:00'),
('KS-20240118-0018',18,5,'konflik_satpam','Intimidasi','Diintimidasi Satpam saat Ingin Masuk Kampus','Dilarang masuk karena tidak bawa KTM, diperlakukan kasar','text','sedang','selesai',0.72,60,'2024-03-25 10:00:00','2024-04-25 14:00:00'),
('KS-20240119-0019',19,1,'tekanan_mental','Anxiety','Social Anxiety Menghambat Presentasi','Tidak bisa presentasi di kelas, tangan gemetar, suara hilang','text','sedang','diproses',0.00,0,'2024-04-01 09:00:00',NULL),
('KS-20240120-0020',20,2,'akademik','Nilai','Nilai Tidak Keluar Padahal Sudah Ikut Semua UAS','Transkrip tidak ada nilai 3 mata kuliah, padahal sudah ujian','text','sedang','diproses',0.00,0,'2024-04-05 13:00:00',NULL),
('KS-20240121-0021',21,3,'relasi_sosial','Isolasi','Merasa Terisolasi dari Lingkungan Kampus','Tidak punya teman, selalu makan sendirian, 2 tahun di kampus','text','tinggi','diproses',0.00,0,'2024-04-08 10:00:00',NULL),
('KS-20240122-0022',22,4,'keuangan','Beasiswa','Beasiswa Dicabut Tanpa Pemberitahuan Jelas','Beasiswa KIP tiba-tiba tidak cair, tidak ada informasi alasan','text','tinggi','masuk',0.00,0,'2024-04-10 14:00:00',NULL),
('KS-20240123-0023',23,5,'akademik','Tugas','Tugas Menumpuk, Tidak Bisa Prioritas','15 mata kuliah dengan tugas masing-masing, overwhelmed','text','sedang','masuk',0.00,0,'2024-04-12 09:00:00',NULL),
('KS-20240124-0024',24,1,'konflik_dosen','Perlakuan','Dosen Merendahkan di Depan Kelas','Sering dijadikan contoh negatif di depan 40 mahasiswa','video','tinggi','masuk',0.00,0,'2024-04-13 11:00:00',NULL),
('KS-20240125-0025',25,2,'kekerasan_seksual','Online','Mendapat DM Tidak Senonoh dari Dosen','Dosen mengirim pesan tidak pantas via Instagram','text','kritis','masuk',0.00,0,'2024-04-14 13:00:00',NULL),
('KS-20240201-0026',26,1,'akademik','Skripsi','Kesulitan Analisis Data Penelitian','Tidak mengerti SPSS, tidak ada yang membantu','text','sedang','selesai',0.80,90,'2024-01-10 09:00:00','2024-02-10 14:00:00'),
('KS-20240202-0027',27,3,'tekanan_mental','Panic Attack','Panic Attack Pertama Kali di Kampus','Pingsan di perpustakaan, tidak tahu harus ke mana','audio','tinggi','selesai',0.85,120,'2024-01-12 10:00:00','2024-02-15 11:00:00'),
('KS-20240203-0028',28,2,'relasi_sosial','Pertemanan','Dikhianati Teman Dekat di Kampus','Teman menyebar rahasia pribadi ke seluruh angkatan','text','sedang','selesai',0.78,150,'2024-01-15 14:00:00','2024-02-25 10:00:00'),
('KS-20240204-0029',29,4,'lingkungan_rumah','Ekonomi','Kondisi Ekonomi Keluarga Memburuk, Stres Kuliah','Harus kerja 2 job untuk bantu keluarga, fisik dan mental terkuras','text','tinggi','selesai',0.83,180,'2024-01-18 11:00:00','2024-03-05 13:00:00'),
('KS-20240205-0030',30,5,'konflik_staf','Birokrasi','Dipersulit dalam Pengurusan Legalisir','Harus bolak-balik 5 kali, staff selalu menemukan alasan baru','text','rendah','selesai',0.70,60,'2024-01-20 09:00:00','2024-02-20 14:00:00'),
('KS-20240206-0031',1,5,'akademik','KKN','Konflik Internal Tim KKN','Perbedaan visi dengan ketua tim KKN, kelompok hampir bubar','text','sedang','selesai',0.82,90,'2024-02-01 10:00:00','2024-03-10 11:00:00'),
('KS-20240207-0032',2,1,'tekanan_mental','Insomnia','Insomnia Kronis karena Overthinking','Tidak tidur lebih dari 36 jam, pikiran tidak bisa berhenti','text','tinggi','selesai',0.88,150,'2024-02-05 14:00:00','2024-03-20 10:00:00'),
('KS-20240208-0033',3,3,'akademik','Nilai','IP Syarat Beasiswa Tidak Tercapai','IP 2.9 padahal syarat beasiswa 3.0, terancam kehilangan beasiswa','text','kritis','selesai',0.75,120,'2024-02-10 09:00:00','2024-03-25 14:00:00'),
('KS-20240209-0034',4,2,'kekerasan_seksual','Catcalling','Catcalling di Area Parkir Kampus','Sering digoda secara tidak senonoh di parkiran oleh kelompok tertentu','text','tinggi','selesai',0.90,180,'2024-02-15 11:00:00','2024-04-01 10:00:00'),
('KS-20240210-0035',5,4,'lingkungan_rumah','Perceraian','Orang Tua Bercerai saat Sedang Ujian Akhir','Konsentrasi ujian hancur karena masalah keluarga','text','kritis','selesai',0.85,200,'2024-02-20 13:00:00','2024-04-10 14:00:00'),
('KS-20240211-0036',6,5,'konflik_dosen','PA','Dosen PA Tidak Pernah Bisa Ditemui','Tidak ada bimbingan selama 1 tahun, studi terbengkalai','text','sedang','selesai',0.72,90,'2024-03-01 10:00:00','2024-04-15 11:00:00'),
('KS-20240212-0037',7,1,'tekanan_mental','Perfectionism','Perfeksionisme Ekstrem Menghambat Progress','Tidak bisa submit tugas karena merasa tidak pernah cukup baik','text','sedang','selesai',0.80,120,'2024-03-05 14:00:00','2024-04-20 10:00:00'),
('KS-20240213-0038',8,3,'akademik','Plagiarisme','Tidak Sengaja Plagiat karena Kurang Paham Sitasi','Dapat SP karena sitasi yang salah, tidak tahu aturan','text','tinggi','selesai',0.78,90,'2024-03-10 09:00:00','2024-04-25 14:00:00'),
('KS-20240214-0039',9,2,'relasi_sosial','Romantis','Menolak Kencan Senior, Jadi Korban Bullying','Setelah menolak, dikucilkan dari kelompok belajar','text','tinggi','selesai',0.85,150,'2024-03-15 11:00:00','2024-05-01 10:00:00'),
('KS-20240215-0040',10,4,'keuangan','Utang','Terjerat Pinjol, Takut Dilaporkan ke Kampus','Terpaksa pinjol untuk bayar UKT, bunga menumpuk','text','kritis','selesai',0.88,240,'2024-03-20 13:00:00','2024-05-10 14:00:00'),
('KS-20240216-0041',11,5,'konflik_satpam','Diskriminasi','Diperlakukan Berbeda karena Penampilan','Mahasiswa berjilbab syar''i dipersulit masuk gedung','text','sedang','selesai',0.75,60,'2024-03-25 10:00:00','2024-04-30 11:00:00'),
('KS-20240217-0042',12,1,'tekanan_mental','Suicidal Ideation','Pikiran Untuk Menyakiti Diri Sendiri','Merasa tidak ada gunanya melanjutkan, pikiran gelap','text','kritis','selesai',0.95,300,'2024-04-01 09:00:00','2024-05-15 13:00:00'),
('KS-20240218-0043',13,3,'akademik','Riset','Kesulitan Menemukan Jurnal Referensi','Tidak bisa akses jurnal berbayar, penelitian terhambat','text','rendah','selesai',0.70,60,'2024-04-05 14:00:00','2024-05-20 10:00:00'),
('KS-20240219-0044',14,2,'relasi_sosial','LGBTQ','Bingung dengan Orientasi Seksual, Takut Diskriminasi','Ingin menerima diri sendiri tapi takut dengan lingkungan','text','tinggi','selesai',0.88,180,'2024-04-08 10:00:00','2024-05-25 14:00:00'),
('KS-20240220-0045',15,5,'konflik_dosen','Nilai Akhir','Nilai Praktikum Tidak Sesuai, Gagal Lulus MK','Nilai praktikum 40 padahal laporan dan pretest bagus','text','tinggi','diproses',0.00,0,'2024-04-10 13:00:00',NULL);

-- ============================================================
-- DUMMY DATA: Ratings
-- ============================================================
INSERT INTO ratings (kasus_id, user_id, konselor_id, bintang, komentar, is_validated) VALUES
(1,1,1,5,'Sangat membantu! Pak Aditya sangat sabar dan memberikan solusi yang konkret.',1),
(2,2,2,5,'Bu Sari benar-benar mengerti situasi saya. Saya merasa aman bercerita.',1),
(3,3,3,4,'Cukup membantu, sesi konseling berjalan baik.',1),
(4,4,1,5,'Pak Aditya luar biasa! Sekarang saya sudah bisa manage waktu dengan baik.',1),
(5,5,2,5,'Bu Sari sangat profesional dan empatik.',1),
(6,6,4,4,'Mbak Rizki sangat pengertian dengan kondisi keluarga saya.',1),
(7,7,3,4,'Teknik relaksasi yang diajarkan Pak Bima sangat efektif.',1),
(8,8,5,5,'Pak Hendra berhasil memediasi masalah saya dengan pihak akademik!',1),
(9,9,1,5,'Masalah plagiasi terselesaikan berkat bantuan Pak Aditya.',1),
(10,10,2,5,'Bu Sari membantu saya untuk berani speak up.',1),
(11,11,4,4,'Akhirnya beasiswa saya terselamatkan, terima kasih Mbak Rizki!',1),
(12,12,3,4,'Butuh waktu lama tapi akhirnya seminar lulus juga.',1),
(13,13,5,5,'Pak Hendra sangat berpengalaman dalam kasus seperti ini.',1),
(14,14,1,5,'Terima kasih Pak Aditya, saya sudah jauh lebih baik sekarang.',1),
(15,15,2,5,'Bu Sari adalah penyelamat saya. Kasus saya ditangani dengan sangat sensitif.',1),
(16,16,3,4,'Pak Bima membantu saya menemukan jalan keluar dari situasi ini.',1),
(17,17,4,4,'Mbak Rizki memberikan dukungan lebih dari yang saya harapkan.',1),
(18,18,5,3,'Masalah terselesaikan tapi butuh waktu cukup lama.',1),
(26,26,1,5,'Cepat dan efektif. Sekarang saya bisa analisis data sendiri!',1),
(27,27,3,5,'Pak Bima langsung tanggap saat saya panic attack.',1),
(28,28,2,4,'Bu Sari membantu saya untuk ikhlas dan move on.',1),
(29,29,4,4,'Mbak Rizki sangat relate dengan kondisi saya.',1),
(30,30,5,3,'Diselesaikan akhirnya, tapi prosesnya panjang.',1),
(31,1,5,5,'Pak Hendra sangat cakap dalam mediasi konflik tim.',1),
(32,2,1,5,'Pak Aditya memberikan teknik CBT yang sangat efektif untuk insomnia.',1),
(33,3,3,4,'Terima kasih Pak Bima, beasiswa saya aman!',1),
(34,4,2,5,'Bu Sari menangani kasus dengan sangat profesional dan cepat.',1),
(35,5,4,5,'Mbak Rizki benar-benar membantu saya tetap fokus kuliah.',1),
(36,6,5,4,'Pak Hendra berhasil koordinasikan dengan dosen PA saya.',1),
(37,7,1,4,'Latihan mindfulness dari Pak Aditya sangat membantu.',1),
(38,8,3,4,'Kasus SP saya ditangani dengan baik oleh Pak Bima.',1),
(39,9,2,5,'Bu Sari sangat berani dan supportif dalam kasus saya.',1),
(40,10,4,5,'Mbak Rizki membantu saya keluar dari jerat pinjol.',1),
(41,11,5,4,'Pak Hendra mediasi ke satpam dengan sangat profesional.',1),
(42,12,1,5,'Pak Aditya adalah konselor terbaik yang pernah ada! Hidupku berubah.',1),
(43,13,3,4,'Terima kasih Pak Bima atas rekomendasinya.',1),
(44,14,2,5,'Bu Sari sangat berhati-hati dan empatik dalam kasus sensitif ini.',1);

-- ============================================================
-- DUMMY DATA: Feedback Platform
-- ============================================================
INSERT INTO feedback (user_id, nama, bintang, kategori, pesan, status) VALUES
(1,'Andi F.',5,'Kuesioner sangat membantu','Platform ini benar-benar mengubah perspektif saya. Kuesioner mentalnya akurat dan hasilnya langsung bisa dikonsultasikan.','dibaca'),
(2,'Bunga R.',5,'Fitur lengkap','Suka banget sama fitur profil konselor yang bisa dilihat sebelum daftar. Jadi lebih percaya diri untuk cerita.','dibaca'),
(3,'Anonim',4,'Saran konten','Tolong tambahkan fitur video call langsung sama konselor. Kadang susah nulis perasaan.','ditindaklanjuti'),
(4,'Daffa R.',4,'UI yang bagus','Tampilan websitenya enak banget, tidak terkesan berat atau serius berlebihan.','baru'),
(5,'Elsa M.',5,'Sangat membantu','Sebagai mahasiswa kedokteran yang selalu stres, platform ini jadi life saver!','dibaca'),
(6,'Anonim',3,'Ada masalah teknis','Loading agak lambat kalau di jam sibuk. Semoga bisa diperbaiki.','baru'),
(7,'Gilang P.',5,'Konselor responsif','Konselor saya membalas dalam 24 jam. Sangat cepat dan membantu!','dibaca'),
(8,'Hana S.',4,'Privasi terjaga','Senang karena ada opsi anonim. Jadi tidak takut cerita hal pribadi.','baru'),
(9,'Irfan M.',5,'Solusi nyata','Bukan hanya didengarkan, tapi diberikan solusi konkret yang applicable.','dibaca'),
(10,'Jasmine O.',4,'Rekomendasi teman','Sudah rekomendasikan ke 3 teman saya. Semoga makin banyak yang pakai!','baru');

-- ============================================================
-- DUMMY DATA: Backlog Items (RICE Assessment)
-- ============================================================
INSERT INTO backlog (sumber, judul, deskripsi, rice_reach, rice_impact, rice_confidence, rice_effort, rice_score, prioritas, status, sprint_target) VALUES
('manual','Fitur Video/Audio Upload','Memungkinkan user upload video/audio untuk cerita mereka',200,3,85,2.0,255.00,'critical','in_progress',1),
('manual','Dashboard Analytics Real-Time','Dashboard untuk melihat user journey dan heatmap klik',80,2,90,1.5,96.00,'medium','backlog',2),
('manual','Sistem Notifikasi Pengingat','Push notification untuk mengingatkan sesi konseling',300,2,80,1.0,480.00,'critical','in_progress',1),
('manual','Fitur Video Call Konselor','Konseling via video call langsung di platform',250,3,70,4.0,131.25,'high','backlog',3),
('feedback',CONCAT('Improvement Loading Speed'),'Optimasi performa platform terutama saat jam sibuk',500,2,95,0.5,1900.00,'critical','in_progress',1),
('manual','Integrasi Google Analytics','Tracking user journey dengan Google Analytics 4',100,1,95,0.5,190.00,'high','done',1),
('manual','Sistem Enkripsi End-to-End','Enkripsi semua pesan dan data sensitif user',400,3,90,3.0,360.00,'critical','backlog',2),
('manual','Leaderboard Konselor Publik','Halaman ranking konselor berdasarkan grading score',300,2,85,1.0,510.00,'critical','done',1),
('manual','Mobile App (PWA)','Progressive Web App untuk pengalaman mobile yang lebih baik',400,3,75,5.0,180.00,'high','backlog',4),
('manual','AI Screening Awal','AI untuk screening awal tingkat urgensi kasus',150,3,60,6.0,45.00,'medium','backlog',5),
('feedback','Form Inline Kuesioner','Gantikan G-Form dengan form internal yang muncul in-app',200,2,90,1.0,360.00,'critical','done',1),
('manual','Fitur Anonim Berlapis','Multiple layer anonymity untuk kasus PPKS sensitif',100,3,85,1.5,170.00,'high','backlog',2),
('rating_bintang1','Validasi Data Profil Konselor','Mekanisme verifikasi data konselor secara berkala',50,3,80,0.5,240.00,'high','backlog',2),
('manual','Export Data CSV/PDF','Fitur export laporan untuk keperluan administratif',60,1,90,0.5,108.00,'medium','backlog',3),
('manual','Sistem Rujukan Eksternal','Integrasi rujukan ke profesional eksternal (psikolog/psikiater)',80,3,70,2.0,84.00,'medium','backlog',4);

-- Final update grading
CALL update_grading_konselor(1);
CALL update_grading_konselor(2);
CALL update_grading_konselor(3);
CALL update_grading_konselor(4);
CALL update_grading_konselor(5);
