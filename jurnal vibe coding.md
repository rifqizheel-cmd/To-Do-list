# Jurnal Vibecoding & Rekayasa Perangkat Lunak

**Nama:** Muhammad Rifqi Alhilali

**Kelas:** 11

**Nama Proyek:** To-Do List

---

## 🏗️ 1. Definisi Stack & Arsitektur

*Jelaskan perencanaan tingkat tinggi (high-level planning) dari aplikasimu sebelum mulai menulis kode. Seorang arsitek perangkat lunak harus tahu alat apa yang dipakai dan di mana meletakkannya.*

* **Lingkungan Pengembangan:** ReactJS dengan Vite
* **Routing:** react-router-dom
* **Styling:** CSS Murni / CSS Modules
* **Manajemen State:** useState & localStorage
* **AI Code Editor / LLM Assistant:** ChatGPT

### Alasan Pemisahan Komponen

Saya memisahkan komponen agar kode lebih rapi, mudah dibaca, dan mudah digunakan kembali.

Contohnya:

* `Navbar` digunakan untuk bagian navigasi
* `TodoForm` digunakan untuk menambahkan tugas
* `TodoItem` digunakan untuk menampilkan setiap tugas
* `TodoList` digunakan untuk menampilkan daftar tugas
* `Footer` digunakan untuk bagian bawah website

Struktur folder dibuat agar project lebih terorganisir dan memudahkan proses development.

```bash
src/
 ├── components/
 ├── pages/
 ├── App.jsx
 └── main.jsx
```

---

## 🗣️ 2. Strategi Prompting

### Prompt 1 (Fokus pada Logika / State)

> "Buatkan fitur tambah dan hapus tugas pada React JS menggunakan useState, spread operator, dan filter."

### Prompt 2 (Fokus pada UI / Routing)

> "Buatkan UI To-Do List modern menggunakan React JS dengan desain clean, responsive, hover effect, dan dark mode."

### Hasil Evaluasi Prompt

AI cukup membantu dalam membuat struktur dasar aplikasi dan fitur utama seperti add task dan delete task. Namun beberapa bagian seperti styling dan localStorage masih perlu penyesuaian manual agar berjalan sesuai kebutuhan aplikasi.

---

## 🐛 3. Log Problem Solving

### Deskripsi Error / Bug

Data tugas hilang ketika halaman browser di-refresh.

> Masalah terjadi karena data state belum disimpan ke localStorage.

### Langkah Investigasi

Saya menggunakan `console.log()` untuk memastikan data tugas berhasil masuk ke state dan mengecek apakah localStorage sudah menerima data.

### Kolaborasi dengan AI

> "Perbaiki React To-Do List agar data tersimpan di localStorage dan tetap muncul setelah refresh halaman."

### Solusi Akhir

Ternyata saya harus menggunakan `useEffect` untuk menyimpan data tugas ke localStorage setiap kali state berubah dan mengambil kembali data saat aplikasi pertama kali dimuat.

---

## 🎯 4. Refleksi Pribadi

Setelah mengerjakan project ini dengan metode Vibecoding, saya belajar bahwa AI dapat membantu mempercepat proses coding dan debugging. Namun manusia tetap menjadi pihak yang menentukan struktur aplikasi, alur fitur, dan keputusan utama dalam pengembangan project.
