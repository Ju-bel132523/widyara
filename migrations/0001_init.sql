-- 1. Tabel Leads dari Halaman Kontak
CREATE TABLE IF NOT EXISTS leads (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT,
    whatsapp TEXT NOT NULL,
    service_interest TEXT NOT NULL,
    message TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 2. Tabel Produk untuk Demo Kasir POS
CREATE TABLE IF NOT EXISTS pos_products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    sku TEXT UNIQUE NOT NULL,
    name TEXT NOT NULL,
    category TEXT NOT NULL,
    price INTEGER NOT NULL,
    stock INTEGER NOT NULL DEFAULT 100
);

-- 3. Tabel Transaksi untuk Demo Kasir POS
CREATE TABLE IF NOT EXISTS pos_transactions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    invoice_no TEXT UNIQUE NOT NULL,
    total_amount INTEGER NOT NULL,
    payment_method TEXT NOT NULL,
    items_json TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 4. Tabel Pasien & Antrean untuk Demo Sistem Manajemen Klinik
CREATE TABLE IF NOT EXISTS clinic_queues (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    queue_number TEXT NOT NULL,
    patient_name TEXT NOT NULL,
    poli TEXT NOT NULL,
    doctor_name TEXT NOT NULL,
    status TEXT DEFAULT 'Menunggu',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Seed Data Awal: Produk Kasir POS
INSERT OR IGNORE INTO pos_products (sku, name, category, price, stock) VALUES
('PRD-001', 'Kopi Susu Aren Signature', 'Minuman', 22000, 50),
('PRD-002', 'Americano Iced', 'Minuman', 18000, 45),
('PRD-003', 'Matcha Latte Ceremonial', 'Minuman', 26000, 30),
('PRD-004', 'Croissant Butter Classic', 'Pastry', 24000, 20),
('PRD-005', 'Nasi Goreng Spesial Widyara', 'Makanan', 35000, 25),
('PRD-006', 'Mie Goreng Jawa', 'Makanan', 30000, 25);

-- Seed Data Awal: Antrean Klinik
INSERT OR IGNORE INTO clinic_queues (queue_number, patient_name, poli, doctor_name, status) VALUES
('A-001', 'Budi Santoso', 'Poli Umum', 'dr. Hendra Wijaya', 'Selesai'),
('A-002', 'Siti Aminah', 'Poli Gigi', 'drg. Ratna Sari', 'Diperiksa'),
('A-003', 'Rizky Pratama', 'Poli Umum', 'dr. Hendra Wijaya', 'Menunggu');
