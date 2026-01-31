# REMED UTS – Library System

Dokumen ini berisi **laporan dan instruksi lengkap untuk menjalankan sistem ini**  
Mas Instruktur dan Mas Asdos cukup **clone repository**, lalu **menjalankan command di bawah ini secara berurutan**.

---

## 1. Clone Repository

```bash
git clone https://github.com/D-PPAW-TI503P-2025/20230140198_D_REMED_UTS.git
cd 20230140198_D_REMED_UTS
```

## 2. Install Dependency
```bash
npm install
```

## 3. Konfigurasi Environment
Isi .env sesuai konfigurasi MySQL lokal:
```bash
PORT=3000
DB_HOST=localhost
DB_PORT=3306
DB_NAME=library_system
DB_USER=root
DB_PASSWORD=your_password
```

## 4. Buat Database MySQL
Masuk ke MySQL:
```bash
mysql -u root -p
```
Lalu jalankan:
```bash
CREATE DATABASE library_system;
EXIT;
```

## 5. Jalankan Migration
Migration digunakan untuk membuat seluruh tabel database.
```bash
npx sequelize-cli db:migratel
```
Pastikan tidak ada error dan tabel berhasil dibuat.

## 6. Jalankan Aplikasi
Mode development:
```bash
npm run dev
```
Server akan berjalan di:
```bash
http://localhost:3000
```

## 7. Testing API (Postman / Terminal)
7.1 GET – Ambil Semua Buku (Public)
```bash
curl -X GET http://localhost:3000/api/books
```
7.2 POST – Tambah Buku (Admin)
```bash
curl -X POST http://localhost:3000/api/books \
  -H "x-user-role: admin" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Test",
    "author": "Test",
    "stock": 5
  }'
```
7.3 GET – Ambil Buku Berdasarkan ID
```bash
curl -X GET http://localhost:3000/api/books/1
```
7.4 PUT – Update Buku (Admin)
```bash
curl -X PUT http://localhost:3000/api/books/1 \
  -H "x-user-role: admin" \
  -H "Content-Type: application/json" \
  -d '{
    "stock": 8
  }'
```
7.5 DELETE – Hapus Buku (Admin)
```bash
curl -X DELETE http://localhost:3000/api/books/1 \
  -H "x-user-role: admin"
```
7.6 POST – Pinjam Buku (User)
```bash
curl -X POST http://localhost:3000/api/borrow \
  -H "x-user-role: user" \
  -H "x-user-id: 123" \
  -H "Content-Type: application/json" \
  -d '{
    "bookId": 1,
    "latitude": -6.2088,
    "longitude": 106.8456
  }'
```
## 8. Screenshot Hasil Testing
| Keterangan | Screenshot |
| --- | --- |
|GET – Ambil Semua Buku |<img width="1920" height="1200" alt="Screenshot_2026-01-31_21-58-52" src="https://github.com/user-attachments/assets/611d5415-e760-44a6-8c78-015b889239bd" />|
|GET – Ambil Semua Buku by ID |<img width="1920" height="1200" alt="Screenshot_2026-01-31_21-59-36" src="https://github.com/user-attachments/assets/a962b35a-510c-4da4-b4b4-887900c05b65" />|
|Tambah Buku (Admin)|<img width="1920" height="1200" alt="Screenshot_2026-01-31_22-00-18" src="https://github.com/user-attachments/assets/c1a9bbd6-b16f-41dd-9b28-fb17b3a333be" />|
|Update Buku (Admin) |<img width="1920" height="1200" alt="Screenshot_2026-01-31_22-01-11" src="https://github.com/user-attachments/assets/9f7884e9-4848-4ea0-90fd-ff12375a13a2" />|
|Hapus Buku (Admin)|<img width="1920" height="1200" alt="Screenshot_2026-01-31_22-01-22" src="https://github.com/user-attachments/assets/52a716ea-babb-45b4-86d7-4e943706012b" />|
|POST – Pinjam Buku (User)|<img width="1920" height="1200" alt="Screenshot_2026-01-31_22-02-43" src="https://github.com/user-attachments/assets/61a1d1db-34bd-4988-8f82-4f75b67a82f3" />|
|POST – Pinjam Buku (Out of Stock)|<img width="1920" height="1200" alt="Screenshot_2026-01-31_22-11-42" src="https://github.com/user-attachments/assets/7f9f6adb-e761-44bc-a10c-affa975439e6" />|
|Tes Validasi (Tambah Buku Tanpa Header Admin)|<img width="1920" height="1200" alt="Screenshot_2026-01-31_22-03-21" src="https://github.com/user-attachments/assets/b3ae5271-9050-4f55-a2ff-c436ce3446e4" />|
|Tes Validasi (Pinjam Buku Tanpa Header User)|<img width="1920" height="1200" alt="Screenshot_2026-01-31_22-03-33" src="https://github.com/user-attachments/assets/c2a894a6-43e8-49c7-8954-477ccaeecbaf" />|
|Schema Database (Terminal ver.)|<img width="1920" height="1200" alt="Screenshot_2026-01-31_22-36-10" src="https://github.com/user-attachments/assets/3fc44cbd-0d53-4aa5-8fe8-4b49cad69fd7" />|
|Schema Database (Terminal ver.)|<img width="1920" height="1200" alt="Screenshot_2026-01-31_22-37-22" src="https://github.com/user-attachments/assets/60f61416-a17c-4d40-bea8-647e196b9a09" />|

## 9. Notes
 Autentikasi pada sistem ini disimulasikan menggunakan HTTP Header:
 - ```x-user-role: admin```
 - ```x-user-role: user```
 - ```x-user-id: <number>```
   
 Tidak ada implementasi JWT maupun tabel user,
 sesuai dengan ketentuan remedial.

## Author
> Nama  : Latfiansya Dzikri\
> NIM   : 20230140198\
> Kelas : D
