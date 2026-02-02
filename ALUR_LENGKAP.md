# ALUR LENGKAP SISTEM PENDAFTARAN MAGANG POLDA JAWA TENGAH

## 📋 Daftar Isi
1. [Alur Umum](#alur-umum)
2. [Halaman-Halaman](#halaman-halaman)
3. [Form Pendaftaran Detail](#form-pendaftaran-detail)
4. [Database Schema](#database-schema)
5. [Testing Checklist](#testing-checklist)

---

## 🎯 Alur Umum

### Scenario 1: Calon Peserta BARU (Tidak Punya Akun)

```
┌─────────────────────────────────────────────────────────────┐
│                    LANDING PAGE (/)                         │
│  - Navbar dengan Logo Polda + Button "Daftar Sekarang"     │
│  - Hero section: "Penerimaan Magang Mahasiswa"             │
│  - Info Program, Unit Kerja, Persyaratan, Pengumuman       │
│  - Footer                                                    │
└────────────────────┬────────────────────────────────────────┘
                     │
            Click "Daftar Sekarang"
                     │
                     ▼
┌─────────────────────────────────────────────────────────────┐
│              HALAMAN LOGIN (/auth/login)                    │
│  - Logo Polda di atas                                       │
│  - Form: Email, Password                                    │
│  - Link: "Belum punya akun? Daftar Sekarang"              │
│  - Button: "Masuk"                                          │
└────────────────────┬────────────────────────────────────────┘
                     │
         Click "Daftar Sekarang" link
                     │
                     ▼
┌─────────────────────────────────────────────────────────────┐
│            HALAMAN REGISTER (/auth/register)                │
│  - Logo Polda di atas                                       │
│  - Form:                                                    │
│    • Email (required)                                       │
│    • Password (min 6 char, required)                        │
│    • Confirm Password (required)                            │
│  - Validasi: Password cocok, min 6 char                     │
│  - Link: "Sudah punya akun? Masuk di sini"                │
│  - Button: "Daftar"                                         │
└────────────────────┬────────────────────────────────────────┘
                     │
              Submit Form
                     │
           Validate & Save ke DB
                     │
              If Success ✓
                     │
                     ▼
         Redirect ke /auth/login
              + Success Message
                     │
          User login dengan akun baru
                     │
                     ▼
┌─────────────────────────────────────────────────────────────┐
│       STEP 1: IDENTITAS PRIBADI (/daftar/identitas)        │
│  - Progress bar: [1/4] ✓ 1 - 2 - 3 - 4                    │
│  - Form:                                                    │
│    • Nama Lengkap (required)                                │
│    • Email Aktif (required, email format)                   │
│    • Nomor Telepon (required)                               │
│    • Alamat Lengkap (required, textarea)                    │
│  - Button: "Kembali", "Lanjutkan ke Step 2"               │
│  - Data tersimpan di sessionStorage                         │
└────────────────────┬────────────────────────────────────────┘
                     │
              Click "Lanjutkan"
                     │
           Validate semua field
                     │
              If Valid ✓
                     │
        Save ke sessionStorage
                     │
                     ▼
┌─────────────────────────────────────────────────────────────┐
│       STEP 2: AKADEMIK (/daftar/akademik)                  │
│  - Progress bar: [2/4] ✓ ✓ 2 - 3 - 4                      │
│  - Form:                                                    │
│    • Nama Universitas (required)                            │
│    • Semester Saat Ini (required, number 1-16)              │
│    • IPK Sementara (required, decimal 0-4)                  │
│    • Nama Dosen Pembimbing (required)                       │
│  - Button: "Kembali", "Lanjutkan ke Step 3"               │
│  - Data tersimpan di sessionStorage (merge dengan step 1)  │
└────────────────────┬────────────────────────────────────────┘
                     │
              Click "Lanjutkan"
                     │
           Validate semua field
                     │
              If Valid ✓
                     │
        Save ke sessionStorage
                     │
                     ▼
┌─────────────────────────────────────────────────────────────┐
│    STEP 3: PILIH UNIT KERJA (/daftar/unit-kerja)          │
│  - Progress bar: [3/4] ✓ ✓ ✓ 3 - 4                        │
│  - Instruksi: "Pilih maksimal 2 unit kerja"               │
│                                                             │
│  Unit Kerja Utama (required):                              │
│  □ Reserse Kriminal (5 kuota)                              │
│  □ Keselamatan Lalu Lintas (8 kuota)                       │
│  □ Pembinaan Masyarakat (6 kuota)                          │
│  □ Narkoba (4 kuota)                                       │
│  □ Satuan Bhabinkamtibmas (10 kuota)                       │
│  □ Propam (3 kuota)                                        │
│  □ Resmob (7 kuota)                                        │
│  □ Intelijen (2 kuota)                                     │
│                                                             │
│  Unit Kerja Alternatif (optional):                         │
│  □ Tidak ada pilihan alternatif                            │
│  □ (Sama seperti di atas, tidak bisa sama dengan utama)    │
│                                                             │
│  Button: "Kembali", "Lanjutkan ke Step 4"                 │
│  - Validasi: Unit utama harus dipilih                      │
│             Unit alternatif ≠ unit utama                   │
└────────────────────┬────────────────────────────────────────┘
                     │
              Click "Lanjutkan"
                     │
           Validate pilihan
                     │
              If Valid ✓
                     │
        Save ke sessionStorage
                     │
                     ▼
┌─────────────────────────────────────────────────────────────┐
│      STEP 4: UPLOAD DOKUMEN (/daftar/dokumen)             │
│  - Progress bar: [4/4] ✓ ✓ ✓ ✓ 4                          │
│  - Info: "Pastikan semua dokumen sudah lengkap"           │
│                                                             │
│  1. Kartu Pelajar / KTM (required)                         │
│     Format: PDF, JPG, PNG | Max: 5MB                       │
│     Drag & drop / Click to upload                          │
│     Status: ✓ (setelah upload)                             │
│                                                             │
│  2. Surat Pengajuan Magang (required)                      │
│     Format: PDF, JPG, PNG | Max: 5MB                       │
│     Drag & drop / Click to upload                          │
│     Status: ✓ (setelah upload)                             │
│                                                             │
│  3. Curriculum Vitae / CV (required)                       │
│     Format: PDF, JPG, PNG | Max: 3MB                       │
│     Drag & drop / Click to upload                          │
│     Status: ✓ (setelah upload)                             │
│                                                             │
│  4. Proposal Magang (required)                             │
│     Format: PDF, JPG, PNG | Max: 5MB                       │
│     Drag & drop / Click to upload                          │
│     Status: ✓ (setelah upload)                             │
│                                                             │
│  Validasi:                                                  │
│  - Semua file harus sudah diupload                         │
│  - Format: PDF, JPG, PNG only                              │
│  - Ukuran tidak melebihi max                               │
│                                                             │
│  Button: "Kembali", "Kirim Pendaftaran"                   │
└────────────────────┬────────────────────────────────────────┘
                     │
          Click "Kirim Pendaftaran"
                     │
        Validate semua dokumen ada
                     │
              If Valid ✓
                     │
    Combine semua data dari step 1-4
                     │
   Submit ke Database (create registration)
                     │
        File upload ke cloud storage
                     │
              If Success ✓
                     │
    Clear sessionStorage
    Show success message
                     │
         Redirect ke Dashboard (3 detik)
                     │
                     ▼
┌─────────────────────────────────────────────────────────────┐
│            DASHBOARD (/dashboard)                           │
│  - Header dengan Logo Polda                                │
│  - Profil Pengguna:                                        │
│    • Nama: [nama dari akun]                                │
│    • Email: [email dari akun]                              │
│                                                             │
│  - Riwayat Pendaftaran:                                    │
│    Status: ✓ TERKIRIM                                      │
│    Unit Kerja Utama: [pilihan user]                        │
│    Tanggal Kirim: [tgl submit]                             │
│    Button: "Lihat Detail", "Lanjutkan Pengisian" (jika draft) │
│                                                             │
│  - Button: "Buat Pendaftaran Baru"                        │
│  - Info Box: Status akan diupdate berkala, notifikasi email │
└─────────────────────────────────────────────────────────────┘
```

### Scenario 2: Calon Peserta EXISTING (Sudah Punya Akun)

```
LANDING PAGE → Click "Daftar Sekarang"
    ↓
HALAMAN LOGIN → Enter email & password → Click "Masuk"
    ↓
(Redirect ke) STEP 1: IDENTITAS PRIBADI
    ↓
(Lanjut seperti Scenario 1)
```

---

## 📄 Halaman-Halaman

### 1. Landing Page (/) - PUBLIC

**URL:** `/`

**Komponen:**
- Navbar (dengan Logo Polda)
- Hero section
- Program info
- Unit kerja list
- Persyaratan
- Pengumuman
- Footer

**Button "Daftar Sekarang":**
- Navbar desktop: Link ke `/auth/login`
- Navbar mobile: Link ke `/auth/login`
- Hero section: Link ke `/auth/login`

---

### 2. Login Page (/auth/login) - PUBLIC

**URL:** `/auth/login`

**Form Fields:**
```
┌─────────────────┐
│ Logo Polda      │
├─────────────────┤
│ Masuk Akun      │ (title)
│ Masuk dengan    │ (subtitle)
│ akun Anda       │
├─────────────────┤
│ Email           │ [text input]
│ Password        │ [password input]
├─────────────────┤
│ [  Masuk  ]     │ (button, full width)
├─────────────────┤
│ atau            │ (divider)
├─────────────────┤
│ Belum punya     │
│ akun? Daftar    │ → Link ke /auth/register
│ Sekarang        │
└─────────────────┘
```

**Validasi:**
- Email required
- Password required

**API Call:**
- POST `/api/auth/login`

**Success:**
- Redirect ke `/daftar/identitas`

**Error:**
- Show alert message

---

### 3. Register Page (/auth/register) - PUBLIC

**URL:** `/auth/register`

**Form Fields:**
```
┌─────────────────┐
│ Logo Polda      │
├─────────────────┤
│ Daftar Akun     │ (title)
│ Baru            │
│ Buat akun untuk │ (subtitle)
│ melanjutkan      │
├─────────────────┤
│ Email           │ [text input]
│ Password        │ [password input]
│                 │ (min 6 char)
│ Konfirmasi      │ [password input]
│ Password        │
├─────────────────┤
│ [  Daftar  ]    │ (button, full width)
├─────────────────┤
│ atau            │ (divider)
├─────────────────┤
│ Sudah punya     │
│ akun? Masuk     │ → Link ke /auth/login
│ di sini         │
└─────────────────┘
```

**Validasi:**
- Email required + valid email format
- Password required + minimum 6 characters
- Confirm password harus sama dengan password

**API Call:**
- POST `/api/auth/register`

**Success:**
- Redirect ke `/auth/login`
- Message: "Registrasi berhasil. Silakan login."

**Error:**
- Show alert message
- Mungkin: email sudah terdaftar, password terlalu pendek

---

### 4-7. Form Pendaftaran (4 Step)

#### Step 1: Identitas Pribadi (/daftar/identitas)

**Progress:** [1/4] - Step 1 aktif

**Form Fields:**
```
┌────────────────────┐
│ Nama Lengkap       │ * [text input, full width]
├────────────────────┤
│ Email Aktif        │ * [email input, full width]
├────────────────────┤
│ Nomor Telepon      │ * [text input, full width]
├────────────────────┤
│ Alamat Lengkap     │ * [textarea, full width]
│                    │   (min-height: 96px)
├────────────────────┤
│ [ Kembali ]        │ [ Lanjutkan ke Step 2 ]
└────────────────────┘
```

**Validasi:**
- Semua field required
- Email harus valid format
- Minimal 1 karakter untuk text fields

**Action:**
- Click "Lanjutkan": Save ke sessionStorage, redirect ke `/daftar/akademik`
- Click "Kembali": Back to previous page

---

#### Step 2: Akademik (/daftar/akademik)

**Progress:** [2/4] - Step 2 aktif (Step 1 ✓)

**Form Fields:**
```
┌────────────────────┐
│ Nama Universitas   │ * [text input]
├────────────────────┤
│ Semester Saat Ini  │ * [number input 1-16]
├────────────────────┤
│ IPK Sementara      │ * [decimal input 0-4]
├────────────────────┤
│ Nama Dosen         │ * [text input]
│ Pembimbing         │
├────────────────────┤
│ [ Kembali ]        │ [ Lanjutkan ke Step 3 ]
└────────────────────┘
```

**Validasi:**
- Semua field required
- Semester: 1-16
- IPK: 0-4.00

**Action:**
- Click "Lanjutkan": Merge data dengan Step 1, save, redirect ke `/daftar/unit-kerja`

---

#### Step 3: Unit Kerja (/daftar/unit-kerja)

**Progress:** [3/4] - Step 3 aktif (Step 1-2 ✓)

**Instruksi:** "Pilih Unit Kerja (Maksimal 2 pilihan)"

**Unit Kerja Utama (Required):**
- Radio button list dengan 8 options
- Setiap option: Nama, Deskripsi, Kuota

**Unit Kerja Alternatif (Optional):**
- Radio button list dengan 9 options (1 "Tidak ada", 8 unit kerja)
- Option yang sama dengan Utama di-disable
- Setiap option: Nama, Deskripsi, Kuota

**Validasi:**
- Unit Utama harus dipilih
- Unit Alternatif ≠ Unit Utama
- Max 2 pilihan

**Action:**
- Click "Lanjutkan": Validate, save, redirect ke `/daftar/dokumen`

---

#### Step 4: Upload Dokumen (/daftar/dokumen)

**Progress:** [4/4] - Step 4 aktif (All previous ✓)

**4 Document Upload Areas:**

1. **Kartu Pelajar / KTM**
   - Format: PDF, JPG, PNG
   - Max: 5MB
   - Upload button with icon
   - Show file name after upload
   - Show checkmark ✓

2. **Surat Pengajuan Magang**
   - Format: PDF, JPG, PNG
   - Max: 5MB
   - Upload button with icon
   - Show file name after upload
   - Show checkmark ✓

3. **Curriculum Vitae (CV)**
   - Format: PDF, JPG, PNG
   - Max: 3MB
   - Upload button with icon
   - Show file name after upload
   - Show checkmark ✓

4. **Proposal Magang**
   - Format: PDF, JPG, PNG
   - Max: 5MB
   - Upload button with icon
   - Show file name after upload
   - Show checkmark ✓

**Validasi:**
- Semua 4 file harus diupload
- Format: PDF, JPG, PNG only
- Size limit check

**Action:**
- Click "Kirim Pendaftaran":
  1. Validate semua file ada
  2. Combine data Step 1-4
  3. Create registration di DB
  4. Upload files ke storage
  5. Update registration status → "submitted"
  6. Clear sessionStorage
  7. Show success message
  8. Redirect ke `/dashboard` (3 detik)

---

### 8. Dashboard (/dashboard) - PROTECTED

**URL:** `/dashboard`

**Header:**
- Logo Polda
- Title: "Dashboard Pendaftaran"
- Button: "Logout"

**Section 1: Profil Akun**
- Nama Akun
- Email

**Section 2: Riwayat Pendaftaran**
- Jika kosong: Alert "Belum ada pendaftaran"
- Jika ada:
  - Status badge (Draft, Terkirim, Diproses, Diterima, Ditolak)
  - Unit Kerja Utama
  - Tanggal Submit
  - Button: "Lihat Detail"
  - Button: "Lanjutkan Pengisian" (jika draft)

**Button: "Buat Pendaftaran Baru"**
- Link ke `/daftar/identitas`

**Info Box:**
- Reminder informasi penting

---

## 🗄️ Database Schema

### Table: users
```sql
id UUID PRIMARY KEY (references auth.users.id)
email TEXT NOT NULL UNIQUE
created_at TIMESTAMP DEFAULT NOW()
```

### Table: registrations
```sql
id UUID PRIMARY KEY
user_id UUID FOREIGN KEY (users.id)
nama_lengkap TEXT NOT NULL
email_aktif TEXT NOT NULL
nomor_telepon TEXT NOT NULL
alamat_lengkap TEXT NOT NULL
nama_universitas TEXT NOT NULL
semester_saat_ini INTEGER NOT NULL (1-16)
ipk_sementara DECIMAL(3,2) NOT NULL (0-4)
nama_dosen_pembimbing TEXT NOT NULL
unit_kerja_utama TEXT NOT NULL
unit_kerja_alternatif TEXT
status TEXT DEFAULT 'draft' (draft, submitted, reviewed, accepted, rejected)
created_at TIMESTAMP DEFAULT NOW()
updated_at TIMESTAMP DEFAULT NOW()
submitted_at TIMESTAMP
CONSTRAINT UNIQUE(user_id) -- Hanya 1 registration per user
```

### Table: documents
```sql
id UUID PRIMARY KEY
registration_id UUID FOREIGN KEY (registrations.id)
document_type TEXT (ktm, surat_pengajuan, cv, proposal)
file_url TEXT NOT NULL
file_name TEXT NOT NULL
file_size INTEGER NOT NULL
uploaded_at TIMESTAMP DEFAULT NOW()
```

---

## ✅ Testing Checklist

### Authentication Flow
- [ ] Register dengan email dan password baru
- [ ] Validasi password minimum 6 karakter
- [ ] Validasi password cocok
- [ ] Login dengan akun yang baru dibuat
- [ ] Redirect ke `/daftar/identitas` setelah login
- [ ] Try login dengan akun yang tidak terdaftar (error message)
- [ ] Try login dengan password salah (error message)

### Form Pendaftaran - Step 1
- [ ] Fill semua field
- [ ] Validasi email format
- [ ] Click "Lanjutkan" → redirect ke step 2
- [ ] Click "Kembali" → back
- [ ] Close browser, open again → session masih ada?

### Form Pendaftaran - Step 2
- [ ] Check progress bar (2/4 aktif)
- [ ] Fill semua field
- [ ] Validasi semester 1-16
- [ ] Validasi IPK 0-4
- [ ] Click "Lanjutkan" → redirect ke step 3
- [ ] Data step 1 masih ada?

### Form Pendaftaran - Step 3
- [ ] Check progress bar (3/4 aktif)
- [ ] Pilih unit kerja utama
- [ ] Pilih unit kerja alternatif
- [ ] Try select yang sama untuk utama & alternatif → validasi error
- [ ] Click "Lanjutkan" → redirect ke step 4
- [ ] Data step 1-2 masih ada?

### Form Pendaftaran - Step 4
- [ ] Check progress bar (4/4 aktif)
- [ ] Upload semua 4 dokumen
- [ ] Validasi format file
- [ ] Validasi ukuran file
- [ ] Try upload file yang terlalu besar → error
- [ ] Try upload file yang bukan PDF/JPG/PNG → error
- [ ] Click "Kirim Pendaftaran"
- [ ] Check semua data masuk ke DB
- [ ] Success message muncul
- [ ] Redirect ke dashboard

### Dashboard
- [ ] Profil terlihat benar
- [ ] Riwayat pendaftaran terlihat
- [ ] Status "Terkirim" ditampilkan
- [ ] Click "Lihat Detail" → show details
- [ ] Click "Buat Pendaftaran Baru" → redirect ke step 1
- [ ] Click "Logout" → back to login

### Responsive
- [ ] Desktop: Semua elemen terlihat baik
- [ ] Tablet: Layout responsif
- [ ] Mobile: Hamburger menu, stack layout
- [ ] Mobile: Form terlihat rapi

### UI/UX
- [ ] Logo Polda terlihat di semua halaman
- [ ] Font Poppins terlihat konsisten
- [ ] Warna sesuai (biru, emas, abu-abu)
- [ ] Button hover effects berfungsi
- [ ] Error messages jelas dan helpful
- [ ] Success messages muncul
- [ ] Loading states terlihat

---

## 🔗 API Endpoints

### Public
```
POST /api/auth/login
POST /api/auth/register
```

### Protected (requires auth)
```
POST /api/registrations (create)
GET /api/registrations (get user's)
PUT /api/registrations/:id (update)
POST /api/documents (upload)
```

---

## 📱 Responsive Breakpoints

- Mobile: < 768px (Tailwind `md:`)
- Tablet: 768px - 1024px (Tailwind `lg:`)
- Desktop: > 1024px

---

## 🎨 Color Usage

- **Primary (#0B2C4D):** Navbar, buttons, headings
- **Accent (#C9A24D):** Secondary buttons, highlights
- **Gray (#F2F2F2):** Background sections
- **White (#FFFFFF):** Card backgrounds
- **Dark (#1a1a1a):** Body text
- **Light Gray (#666666):** Secondary text

---

**Last Updated:** 2026-02-02
**Version:** 1.0.0
