CREATE DATABASE IF NOT EXISTS db_kampus;
USE db_kampus;

CREATE TABLE IF NOT EXISTS mahasiswa (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nim VARCHAR(20) NOT NULL UNIQUE,
    nama VARCHAR(100) NOT NULL,
    jurusan VARCHAR(50) NOT NULL,
    email VARCHAR(100) NOT NULL
);

INSERT IGNORE INTO mahasiswa (nim, nama, jurusan, email) VALUES
('240101001', 'Maulana Muhammad Zaki', 'Teknik Informatika', 'maulanazaki@gmail.com'),
('240101002', 'Anna', 'Sistem Informasi', 'anna@gmail.com');
