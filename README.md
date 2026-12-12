# Website Sistem Pendaftaran Anggota Organisasi Mahasiswa

## 1. Nama Proyek
Website Sistem Pendaftaran Anggota Organisasi Mahasiswa (ORMAWA).

## 2. Tujuan
Menyediakan media informasi organisasi dan formulir pendaftaran anggota baru secara daring agar calon anggota dapat mengisi data dengan lebih mudah dan panitia memperoleh format data yang lebih teratur.

## 3. Fitur
- Halaman utama berisi profil, tujuan, dan kegiatan organisasi.
- Formulir pendaftaran berisi nama lengkap, NIM, email, program studi, dan alasan bergabung.
- Validasi kolom wajib diisi.
- Validasi format alamat email.
- Notifikasi pendaftaran berhasil.
- Tampilan responsif untuk komputer, tablet, dan smartphone.

## 4. Teknologi
- HTML5: struktur halaman dan elemen formulir.
- CSS3: desain, tata letak, dan media query responsif.
- JavaScript: validasi formulir, penanganan submit, dan notifikasi.

## 5. Struktur Folder
```text
pendaftaran_organisasi/
├── index.html
├── style.css
├── script.js
└── README.md
```

## 6. Cara Menjalankan
1. Unduh atau clone repository ini.
2. Pastikan `index.html`, `style.css`, `script.js`, dan `README.md` berada dalam satu folder.
3. Buka `index.html` menggunakan browser seperti Google Chrome.
4. Isi formulir untuk menguji validasi dan notifikasi.

## 7. Wireframe
```text
+--------------------------------------------------+
| LOGO ORMAWA       Beranda Tentang Kegiatan Daftar|
+--------------------------------------------------+
|                                                  |
|          HERO / SLOGAN ORGANISASI                |
|          Deskripsi singkat + tombol daftar       |
|                                                  |
+--------------------------------------------------+
| TENTANG ORGANISASI       TUJUAN ORGANISASI       |
+--------------------------------------------------+
|              INFORMASI KEGIATAN                  |
|       [Kegiatan 1] [Kegiatan 2] [Kegiatan 3]     |
+--------------------------------------------------+
| INFORMASI PENDAFTARAN     FORMULIR PENDAFTARAN   |
|                           Nama lengkap           |
|                           NIM                    |
|                           Email                  |
|                           Program studi          |
|                           Alasan bergabung       |
|                           [Kirim Pendaftaran]    |
+--------------------------------------------------+
|                    FOOTER                        |
+--------------------------------------------------+
```

## 8. Pengujian Fitur
| Pengujian | Langkah | Hasil yang diharapkan |
|---|---|---|
| Kolom wajib | Kirim formulir dalam keadaan kosong | Pesan wajib diisi muncul |
| Format email | Isi email tanpa format yang benar | Pesan kesalahan email muncul |
| Data valid | Isi seluruh kolom dengan benar | Notifikasi pendaftaran berhasil muncul |
| Responsif | Buka di ukuran layar berbeda | Tata letak menyesuaikan layar |
| Navigasi | Klik menu navigasi | Berpindah ke bagian halaman yang sesuai |

## 9. Deployment ke GitHub Pages
1. Buat repository baru di GitHub.
2. Unggah `index.html`, `style.css`, `script.js`, dan `README.md` ke repository.
3. Buka **Settings** → **Pages**.
4. Pada bagian Build and deployment, pilih **Deploy from a branch**.
5. Pilih branch `main` dan folder `/ (root)`, lalu klik **Save**.
6. Tunggu proses deployment, kemudian buka URL GitHub Pages yang ditampilkan.

## 10. Catatan
Proyek ini merupakan demonstrasi front-end. Notifikasi berhasil hanya menunjukkan bahwa validasi di browser lolos; data pendaftaran belum dikirim atau disimpan ke database/server. Untuk penggunaan nyata, perlu ditambahkan backend atau layanan penyimpanan data yang aman.
