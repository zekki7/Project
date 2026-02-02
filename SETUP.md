# Sistem Pendaftaran Magang Polda Jawa Tengah

Dokumentasi setup dan implementasi sistem pendaftaran magang online.

## 🎯 Fitur Utama

### 1. Authentication System
- **Login & Register** - Calon peserta harus membuat akun terlebih dahulu
- **Email Verification** - (Akan diintegrasikan dengan Supabase)
- **Secure Password** - Minimal 6 karakter

**Alur:**
```
Landing Page → Tombol "Daftar Sekarang" → Login/Register → Form Pendaftaran
```

### 2. Form Pendaftaran Multi-Step

**Step 1: Identitas Pribadi**
- Nama Lengkap
- Email Aktif
- Nomor Telepon
- Alamat Lengkap

**Step 2: Informasi Akademik**
- Nama Universitas
- Semester Saat Ini
- IPK Sementara
- Nama Dosen Pembimbing

**Step 3: Pilihan Unit Kerja** (Max 2 pilihan)
- Unit Kerja Utama (required)
- Unit Kerja Alternatif (optional)

**Step 4: Upload Dokumen**
- Kartu Pelajar / KTM
- Surat Pengajuan Magang
- Curriculum Vitae (CV)
- Proposal Magang

### 3. Unit Kerja Tersedia

1. Reserse Kriminal (5 kuota)
2. Keselamatan Lalu Lintas (8 kuota)
3. Pembinaan Masyarakat (6 kuota)
4. Narkoba (4 kuota)
5. Satuan Bhabinkamtibmas (10 kuota)
6. Propam - Pengawasan Internal (3 kuota)
7. Resmob - Mobile Brigade (7 kuota)
8. Intelijen (2 kuota)

### 4. Dashboard
- Lihat status pendaftaran
- Profil pengguna
- Riwayat pendaftaran
- Buat pendaftaran baru

## 🛠 Tech Stack

- **Framework**: Next.js 16 (App Router)
- **UI**: Shadcn/ui Components
- **Styling**: Tailwind CSS v4
- **Font**: Poppins (Google Fonts)
- **Storage**: Supabase (untuk production)
- **Database**: PostgreSQL

## 📁 Struktur Folder

```
/app
  /auth
    /login          - Halaman login
    /register       - Halaman registrasi
  /daftar
    /identitas      - Step 1: Identitas Pribadi
    /akademik       - Step 2: Akademik
    /unit-kerja     - Step 3: Pilihan Unit Kerja
    /dokumen        - Step 4: Upload Dokumen
  /dashboard        - Dashboard pengguna
  /api
    /auth
      /login        - API login
      /register     - API register
  
/components
  /navbar.tsx       - Navbar dengan logo Polda
  /hero.tsx         - Hero section landing page
  /program.tsx      - Informasi program
  /unit-kerja.tsx   - Daftar unit kerja
  /persyaratan.tsx  - Persyaratan pendaftaran
  /pengumuman.tsx   - Berita & pengumuman
  /footer.tsx       - Footer

/scripts
  /create-tables.sql - Database schema

/public
  /logo-polda.png   - Logo Polda Jawa Tengah
```

## 🚀 Cara Menjalankan

### 1. Install Dependencies
```bash
npm install
# atau
yarn install
```

### 2. Setup Environment Variables
Buat file `.env.local` di root project:
```env
# Supabase (opsional untuk development)
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_key
```

### 3. Run Development Server
```bash
npm run dev
# atau
yarn dev
```

Buka browser ke: `http://localhost:3000`

## 📄 Alur Pendaftaran

### Untuk Calon Peserta Baru

1. **Buka Landing Page** → Klik "Daftar Sekarang"
2. **Pilih Opsi** → "Daftar Akun Baru" jika belum punya akun
3. **Isi Data Registrasi:**
   - Email dan Password
4. **Masuk Ke Akun** → Dengan email & password yang baru dibuat
5. **Isi Form Pendaftaran (4 Step):**
   - Step 1: Data diri
   - Step 2: Akademik
   - Step 3: Pilih unit kerja
   - Step 4: Upload dokumen
6. **Kirim Pendaftaran** → Status akan menjadi "Terkirim"
7. **Tunggu Konfirmasi** → Polda akan menghubungi via email

### Untuk Peserta yang Sudah Login

1. Masuk ke akun
2. Lihat dashboard pendaftaran
3. Buat pendaftaran baru atau lanjutkan draft

## 🔐 Keamanan

- Password di-hash dengan bcrypt (akan diimplementasikan)
- Row Level Security (RLS) di database
- HTTPS hanya (production)
- HTTP-only cookies untuk session
- CSRF protection
- Input validation & sanitization

## 📊 Database Schema

### Tabel: users
- id (UUID) - PK
- email (TEXT) - UNIQUE
- created_at (TIMESTAMP)

### Tabel: registrations
- id (UUID) - PK
- user_id (UUID) - FK
- nama_lengkap (TEXT)
- email_aktif (TEXT)
- nomor_telepon (TEXT)
- alamat_lengkap (TEXT)
- nama_universitas (TEXT)
- semester_saat_ini (INTEGER)
- ipk_sementara (DECIMAL)
- nama_dosen_pembimbing (TEXT)
- unit_kerja_utama (TEXT)
- unit_kerja_alternatif (TEXT)
- status (TEXT) - draft, submitted, reviewed, accepted, rejected
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)
- submitted_at (TIMESTAMP)

### Tabel: documents
- id (UUID) - PK
- registration_id (UUID) - FK
- document_type (TEXT) - ktm, surat_pengajuan, cv, proposal
- file_url (TEXT)
- file_name (TEXT)
- file_size (INTEGER)
- uploaded_at (TIMESTAMP)

## 🎨 Desain

- **Warna Utama**: Dark Blue (#0B2C4D)
- **Aksen**: Gold (#C9A24D)
- **Background**: White (#FFFFFF)
- **Neutral**: Light Gray (#F2F2F2)
- **Font**: Poppins (Google Fonts)
- **Responsive**: Mobile-first design

## 📱 Fitur Responsif

- Mobile: Hamburger menu, stack layout
- Tablet: 2 column grid
- Desktop: Full layout dengan sidebar support

## 🔗 Links

- **Landing Page**: `/`
- **Login**: `/auth/login`
- **Register**: `/auth/register`
- **Form Pendaftaran**: `/daftar/identitas` (protected)
- **Dashboard**: `/dashboard` (protected)

## ⚙️ Konfigurasi Production

### Setup Supabase

1. Buat akun di supabase.com
2. Buat project baru
3. Copy SUPABASE_URL dan ANON_KEY
4. Jalankan SQL schema dari `/scripts/create-tables.sql`
5. Setup authentication di Supabase
6. Deploy ke Vercel dengan environment variables

### Upload Storage

Setup Supabase Storage bucket untuk dokumen:
```sql
-- Buat bucket
INSERT INTO storage.buckets (id, name)
VALUES ('registrations', 'registrations');

-- Setup policies
```

## 📞 Support

Hubungi Polda Jawa Tengah untuk informasi lebih lanjut tentang program magang.

---

**Created**: 2026
**Version**: 1.0.0
**Framework**: Next.js 16 + Shadcn/ui
