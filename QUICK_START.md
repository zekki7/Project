# Quick Start Guide - Polda Jateng Magang Portal

## 🚀 Jalankan Project

```bash
# 1. Install dependencies
npm install

# 2. Run dev server
npm run dev

# 3. Buka browser
# http://localhost:3000
```

## 📍 URL Penting

| Halaman | URL | Akses |
|---------|-----|-------|
| Landing Page | `/` | Public |
| Register Akun | `/auth/register` | Public |
| Login | `/auth/login` | Public |
| Form Step 1 | `/daftar/identitas` | Protected |
| Form Step 2 | `/daftar/akademik` | Protected |
| Form Step 3 | `/daftar/unit-kerja` | Protected |
| Form Step 4 | `/daftar/dokumen` | Protected |
| Dashboard | `/dashboard` | Protected |

## 🎯 User Flow

```
Landing Page
    ↓
"Daftar Sekarang" → /auth/login
    ↓
"Daftar Akun Baru" → /auth/register
    ↓
Isi email & password → Submit
    ↓
Login dengan akun baru
    ↓
/daftar/identitas (Step 1)
    ↓
/daftar/akademik (Step 2)
    ↓
/daftar/unit-kerja (Step 3)
    ↓
/daftar/dokumen (Step 4)
    ↓
Submit → /dashboard (Success)
```

## 📝 Form Fields

### Step 1: Identitas Pribadi
- Nama Lengkap
- Email Aktif
- Nomor Telepon
- Alamat Lengkap

### Step 2: Akademik
- Nama Universitas
- Semester Saat Ini (1-16)
- IPK Sementara (0-4)
- Nama Dosen Pembimbing

### Step 3: Unit Kerja (Max 2)
- Unit Kerja Utama (wajib)
- Unit Kerja Alternatif (opsional)

8 Pilihan: Reserse, Lakalantas, Binmas, Narkoba, Sabhara, Propam, Resmob, Intel

### Step 4: Dokumen
- Kartu Pelajar / KTM (5MB)
- Surat Pengajuan Magang (5MB)
- CV (3MB)
- Proposal Magang (5MB)

Format: PDF, JPG, PNG

## 🎨 Desain

| Elemen | Nilai |
|--------|-------|
| Primary Color | #0B2C4D (Dark Blue) |
| Accent Color | #C9A24D (Gold) |
| Font | Poppins (Google Fonts) |
| Background | #FFFFFF (White) |
| Text | #1a1a1a (Dark) |

## 🔧 Struktur Folder Penting

```
/app
  /auth          → Login & Register pages
  /daftar        → Form Step 1-4
  /dashboard     → Dashboard pengguna
  /api/auth      → Authentication API

/components
  /navbar.tsx    → Navigation bar dengan logo
  /hero.tsx      → Hero section
  /program.tsx   → Program info
  /unit-kerja.tsx → Unit kerja list
  /persyaratan.tsx → Requirements
  /pengumuman.tsx → Announcements
  /footer.tsx    → Footer

/public
  /logo-polda.png → Logo Polda Jawa Tengah
```

## 📊 Database Tables

| Table | Purpose |
|-------|---------|
| users | Akun pengguna (extends Supabase auth) |
| registrations | Data pendaftaran peserta |
| documents | File dokumen yang diupload |

## ✅ Fitur Sudah Diterapkan

✓ Font Poppins di semua tempat
✓ Logo Polda Jawa Tengah di navbar & pages
✓ Next.js 16 (App Router)
✓ Authentication system (login/register)
✓ Multi-step form (4 steps)
✓ Document upload validation
✓ Responsive design
✓ Dashboard untuk tracking status

## 🔐 Key Security Points

- Password: minimum 6 karakter
- Email validation
- File format validation (PDF, JPG, PNG)
- File size validation
- Session-based data handling (dev)
- TODO: Supabase Auth integration
- TODO: RLS policies
- TODO: Bcrypt password hashing

## 📱 Responsive Breakpoints

- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🧪 Test Checklist

- [ ] Register akun baru
- [ ] Login dengan akun baru
- [ ] Fill semua 4 step form
- [ ] Upload 4 dokumen
- [ ] Submit pendaftaran
- [ ] View di dashboard
- [ ] Test mobile responsive
- [ ] Test error messages

## 📚 Documentation Files

| File | Konten |
|------|--------|
| SETUP.md | Setup lengkap & features |
| ALUR_LENGKAP.md | Alur detil & UI breakdown |
| REVISI_SUMMARY.md | Summary revisi & checklist |
| QUICK_START.md | File ini |

## 🚨 Penting (TODO untuk Production)

1. **Connect ke Supabase:**
   - Setup auth
   - Setup database schema
   - Setup storage for documents

2. **Security:**
   - Implement bcrypt password hashing
   - Setup RLS policies
   - HTTPS only
   - Secure cookies

3. **Features:**
   - Email verification
   - Email notifications
   - Admin dashboard
   - Document review system

## 💡 Tips Development

### Jalankan Project
```bash
npm run dev
```

### Format Code
```bash
npm run format
```

### Check Types
```bash
npm run type-check
```

### Build untuk Production
```bash
npm run build
npm start
```

## 🔗 Related Files

- **Logo:** `/public/logo-polda.png`
- **Database Schema:** `/scripts/create-tables.sql`
- **API Routes:** `/app/api/auth/`
- **Auth Pages:** `/app/auth/`
- **Form Pages:** `/app/daftar/`
- **Dashboard:** `/app/dashboard/`

## 📞 Support

Untuk setup Supabase lebih lanjut:
1. Buka supabase.com
2. Create project baru
3. Copy SUPABASE_URL & ANON_KEY
4. Paste ke .env.local
5. Run SQL schema dari `/scripts/create-tables.sql`

---

**Quick Start Version:** 1.0.0
**Last Updated:** 2026-02-02
