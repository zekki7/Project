'use client'

import React from "react"

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Card } from '@/components/ui/card'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Upload, CheckCircle2, AlertCircle } from 'lucide-react'

const REQUIRED_DOCUMENTS = [
  {
    id: 'ktm',
    name: 'Kartu Pelajar / KTM',
    description: 'Foto atau scan kartu pelajar yang masih berlaku',
    maxSize: 5,
  },
  {
    id: 'surat_pengajuan',
    name: 'Surat Pengajuan Magang',
    description: 'Surat resmi dari universitas pengajuan magang',
    maxSize: 5,
  },
  {
    id: 'cv',
    name: 'Curriculum Vitae (CV)',
    description: 'CV pribadi dalam format PDF',
    maxSize: 3,
  },
  {
    id: 'proposal',
    name: 'Proposal Magang',
    description: 'Proposal kerja magang selama di Polda',
    maxSize: 5,
  },
]

export default function DokumenPage() {
  const router = useRouter()
  const [files, setFiles] = useState<Record<string, File | null>>({
    ktm: null,
    surat_pengajuan: null,
    cv: null,
    proposal: null,
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  useEffect(() => {
    const data = sessionStorage.getItem('registrationData')
    if (!data) {
      router.push('/daftar/identitas')
    }
  }, [router])

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, docId: string) => {
    const file = e.target.files?.[0]
    if (!file) return

    // Validasi format
    const allowedFormats = ['application/pdf', 'image/jpeg', 'image/png']
    if (!allowedFormats.includes(file.type)) {
      setError(`File ${docId} harus berformat PDF, JPG, atau PNG`)
      return
    }

    // Validasi ukuran (dalam MB)
    const doc = REQUIRED_DOCUMENTS.find((d) => d.id === docId)
    const maxSizeBytes = (doc?.maxSize || 5) * 1024 * 1024
    if (file.size > maxSizeBytes) {
      setError(`File ${docId} terlalu besar. Maksimal ${doc?.maxSize}MB`)
      return
    }

    setFiles((prev) => ({ ...prev, [docId]: file }))
    setError('')
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    // Check all documents
    const allFilled = REQUIRED_DOCUMENTS.every((doc) => files[doc.id])
    if (!allFilled) {
      setError('Semua dokumen harus diunggah')
      return
    }

    setLoading(true)

    try {
      const registrationData = JSON.parse(sessionStorage.getItem('registrationData') || '{}')

      // Simulasi upload dan submit
      // Dalam implementasi real, upload ke server/storage dulu
      console.log('Registration Data:', registrationData)
      console.log('Files:', files)

      // Simulasi submit
      await new Promise((resolve) => setTimeout(resolve, 1500))

      setSuccess('Pendaftaran berhasil dikirim! Silakan tunggu konfirmasi dari Polda Jawa Tengah.')
      sessionStorage.removeItem('registrationData')

      setTimeout(() => {
        router.push('/')
      }, 3000)
    } catch (err) {
      setError('Terjadi kesalahan saat mengirim pendaftaran. Silakan coba lagi.')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-secondary to-background">
      {/* Header */}
      <div className="bg-primary text-primary-foreground py-6 px-4">
        <div className="max-w-4xl mx-auto flex items-center gap-4">
          <Image
            src="/logo-polda.png"
            alt="Logo Polda"
            width={60}
            height={60}
            className="object-contain"
          />
          <div>
            <h1 className="text-2xl font-bold">Pendaftaran Magang</h1>
            <p className="text-primary-foreground/80">Polda Jawa Tengah</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 py-12">
        {/* Progress */}
        <div className="mb-8">
          <div className="flex items-center gap-2">
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary text-white font-bold">
              ✓
            </div>
            <div className="flex-1 h-1 bg-primary"></div>
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary text-white font-bold">
              ✓
            </div>
            <div className="flex-1 h-1 bg-primary"></div>
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary text-white font-bold">
              ✓
            </div>
            <div className="flex-1 h-1 bg-primary"></div>
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary text-white font-bold">
              4
            </div>
          </div>
          <p className="text-center text-sm text-text-light mt-2">Step 4: Upload Dokumen & Kirim Pendaftaran</p>
        </div>

        <Card className="p-8 shadow-lg border border-border">
          <h2 className="text-2xl font-bold text-primary mb-6">Upload Dokumen Persyaratan</h2>

          {error && (
            <Alert className="border-destructive bg-destructive/10 mb-6">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription className="text-destructive">{error}</AlertDescription>
            </Alert>
          )}

          {success && (
            <Alert className="border-green-600 bg-green-50 mb-6">
              <CheckCircle2 className="h-4 w-4 text-green-600" />
              <AlertDescription className="text-green-600">{success}</AlertDescription>
            </Alert>
          )}

          <form onSubmit={handleSubmit} className="space-y-8">
            {REQUIRED_DOCUMENTS.map((doc) => (
              <div key={doc.id} className="border border-border rounded-lg p-6 space-y-4">
                <div className="flex items-start justify-between">
                  <div>
                    <Label className="text-lg font-semibold text-primary block mb-1">
                      {doc.name} <span className="text-destructive">*</span>
                    </Label>
                    <p className="text-sm text-text-light">{doc.description}</p>
                    <p className="text-xs text-text-light mt-1">
                      Format: PDF, JPG, PNG | Maksimal: {doc.maxSize}MB
                    </p>
                  </div>
                  {files[doc.id] && <CheckCircle2 className="h-6 w-6 text-green-600 flex-shrink-0" />}
                </div>

                <div className="relative">
                  <input
                    type="file"
                    id={doc.id}
                    onChange={(e) => handleFileChange(e, doc.id)}
                    accept=".pdf,.jpg,.jpeg,.png"
                    className="hidden"
                    disabled={loading}
                  />
                  <label
                    htmlFor={doc.id}
                    className={`block w-full p-4 border-2 border-dashed rounded-lg text-center cursor-pointer transition-colors ${
                      files[doc.id]
                        ? 'border-green-600 bg-green-50'
                        : 'border-border hover:border-primary hover:bg-secondary'
                    }`}
                  >
                    <Upload className="h-8 w-8 mx-auto mb-2 text-primary" />
                    <div className="font-semibold text-primary">
                      {files[doc.id] ? files[doc.id]?.name : 'Klik untuk upload atau drag & drop'}
                    </div>
                    <div className="text-xs text-text-light mt-1">
                      {files[doc.id] ? 'File sudah dipilih' : 'Pilih file dari komputer Anda'}
                    </div>
                  </label>
                </div>
              </div>
            ))}

            <div className="flex gap-4 pt-6">
              <Button
                type="button"
                variant="outline"
                onClick={() => router.back()}
                className="flex-1"
                disabled={loading}
              >
                Kembali
              </Button>
              <Button
                type="submit"
                disabled={loading}
                className="flex-1 bg-primary hover:bg-primary/90"
              >
                {loading ? 'Mengirim...' : 'Kirim Pendaftaran'}
              </Button>
            </div>
          </form>
        </Card>

        {/* Info Box */}
        <Card className="mt-6 p-6 bg-primary/10 border border-primary/20">
          <p className="text-sm text-primary font-semibold mb-2">💡 Informasi Penting:</p>
          <ul className="text-sm text-text-dark space-y-1 list-disc list-inside">
            <li>Pastikan semua dokumen sudah lengkap sebelum mengirim</li>
            <li>Data yang sudah dikirim tidak dapat diubah</li>
            <li>Anda akan menerima konfirmasi melalui email</li>
            <li>Seleksi akan dilakukan dalam waktu 2 minggu</li>
          </ul>
        </Card>
      </div>
    </main>
  )
}
