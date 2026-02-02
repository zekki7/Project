'use client'

import React from "react"

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card } from '@/components/ui/card'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Textarea } from '@/components/ui/textarea'

export default function IdentitasPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    nama_lengkap: '',
    email_aktif: '',
    nomor_telepon: '',
    alamat_lengkap: '',
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleNext = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      // Simpan ke session/localStorage untuk step berikutnya
      sessionStorage.setItem('registrationData', JSON.stringify(formData))
      router.push('/daftar/akademik')
    } catch (err) {
      setError('Terjadi kesalahan. Silakan coba lagi.')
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
              1
            </div>
            <div className="flex-1 h-1 bg-primary"></div>
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-muted text-text-light font-bold">
              2
            </div>
            <div className="flex-1 h-1 bg-muted"></div>
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-muted text-text-light font-bold">
              3
            </div>
            <div className="flex-1 h-1 bg-muted"></div>
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-muted text-text-light font-bold">
              4
            </div>
          </div>
          <p className="text-center text-sm text-text-light mt-2">Step 1: Identitas Pribadi</p>
        </div>

        <Card className="p-8 shadow-lg border border-border">
          <h2 className="text-2xl font-bold text-primary mb-6">Informasi Identitas Pribadi</h2>

          {error && (
            <Alert className="border-destructive bg-destructive/10 mb-6">
              <AlertDescription className="text-destructive">{error}</AlertDescription>
            </Alert>
          )}

          <form onSubmit={handleNext} className="space-y-6">
            <div>
              <Label htmlFor="nama_lengkap" className="text-sm font-semibold">
                Nama Lengkap <span className="text-destructive">*</span>
              </Label>
              <Input
                id="nama_lengkap"
                name="nama_lengkap"
                placeholder="Masukkan nama lengkap Anda"
                value={formData.nama_lengkap}
                onChange={handleChange}
                required
                className="mt-2"
              />
            </div>

            <div>
              <Label htmlFor="email_aktif" className="text-sm font-semibold">
                Email Aktif <span className="text-destructive">*</span>
              </Label>
              <Input
                id="email_aktif"
                name="email_aktif"
                type="email"
                placeholder="nama@email.com"
                value={formData.email_aktif}
                onChange={handleChange}
                required
                className="mt-2"
              />
            </div>

            <div>
              <Label htmlFor="nomor_telepon" className="text-sm font-semibold">
                Nomor Telepon <span className="text-destructive">*</span>
              </Label>
              <Input
                id="nomor_telepon"
                name="nomor_telepon"
                placeholder="08xx xxxx xxxx"
                value={formData.nomor_telepon}
                onChange={handleChange}
                required
                className="mt-2"
              />
            </div>

            <div>
              <Label htmlFor="alamat_lengkap" className="text-sm font-semibold">
                Alamat Lengkap <span className="text-destructive">*</span>
              </Label>
              <Textarea
                id="alamat_lengkap"
                name="alamat_lengkap"
                placeholder="Jalan, Nomor, Kelurahan, Kecamatan, Kabupaten, Provinsi, Kode Pos"
                value={formData.alamat_lengkap}
                onChange={handleChange}
                required
                className="mt-2 min-h-24"
              />
            </div>

            <div className="flex gap-4 pt-6">
              <Button
                type="button"
                variant="outline"
                onClick={() => router.back()}
                className="flex-1"
              >
                Kembali
              </Button>
              <Button
                type="submit"
                disabled={loading}
                className="flex-1 bg-primary hover:bg-primary/90"
              >
                {loading ? 'Memproses...' : 'Lanjutkan ke Step 2'}
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </main>
  )
}
