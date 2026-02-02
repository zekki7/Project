-- Create users table (extends auth)
CREATE TABLE IF NOT EXISTS public.users (
  id UUID NOT NULL PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(email)
);

-- Create registrations table
CREATE TABLE IF NOT EXISTS public.registrations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  
  -- Identitas Pribadi
  nama_lengkap TEXT NOT NULL,
  email_aktif TEXT NOT NULL,
  nomor_telepon TEXT NOT NULL,
  alamat_lengkap TEXT NOT NULL,
  
  -- Akademik
  nama_universitas TEXT NOT NULL,
  semester_saat_ini INTEGER NOT NULL,
  ipk_sementara DECIMAL(3,2) NOT NULL,
  nama_dosen_pembimbing TEXT NOT NULL,
  
  -- Pilihan Unit Kerja
  unit_kerja_utama TEXT NOT NULL,
  unit_kerja_alternatif TEXT,
  
  -- Status & Timestamps
  status TEXT DEFAULT 'draft', -- draft, submitted, reviewed, accepted, rejected
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  submitted_at TIMESTAMP WITH TIME ZONE,
  
  CONSTRAINT max_two_units CHECK (
    CASE WHEN unit_kerja_alternatif IS NOT NULL THEN 2 ELSE 1 END <= 2
  ),
  UNIQUE(user_id) -- Hanya satu registrasi per user
);

-- Create documents table
CREATE TABLE IF NOT EXISTS public.documents (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  registration_id UUID NOT NULL REFERENCES public.registrations(id) ON DELETE CASCADE,
  
  -- Dokumen types
  document_type TEXT NOT NULL, -- ktm, surat_pengajuan, cv, proposal
  file_url TEXT NOT NULL,
  file_name TEXT NOT NULL,
  file_size INTEGER NOT NULL,
  uploaded_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.registrations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.documents ENABLE ROW LEVEL SECURITY;

-- Policies for users table
CREATE POLICY "Users can view their own data" 
  ON public.users FOR SELECT 
  USING (auth.uid() = id);

CREATE POLICY "Users can update their own data" 
  ON public.users FOR UPDATE 
  USING (auth.uid() = id);

-- Policies for registrations table
CREATE POLICY "Users can view their own registrations" 
  ON public.registrations FOR SELECT 
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own registrations" 
  ON public.registrations FOR INSERT 
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own registrations" 
  ON public.registrations FOR UPDATE 
  USING (auth.uid() = user_id);

-- Policies for documents table
CREATE POLICY "Users can view their own documents" 
  ON public.documents FOR SELECT 
  USING (
    registration_id IN (
      SELECT id FROM public.registrations 
      WHERE user_id = auth.uid()
    )
  );

CREATE POLICY "Users can insert their own documents" 
  ON public.documents FOR INSERT 
  WITH CHECK (
    registration_id IN (
      SELECT id FROM public.registrations 
      WHERE user_id = auth.uid()
    )
  );
