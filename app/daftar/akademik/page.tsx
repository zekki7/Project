'use client'

import React from "react"

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card } from '@/components/ui/card'
import { Alert, AlertDescription } from '@/components/ui/alert'

export default function AkademikPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    nama_universitas: '',
    semester_saat_ini: '',
    ipk_sementara: '',
    nama_dosen_pembimbing: '',
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    // Check if user has filled identitas step
    const data = sessionStorage.getItem('registrationData')
    if (!data) {
      router.push('/daftar/identitas')
    }
  }, [router])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleNext = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      // Combine with previous data
      const prevData = JSON.parse(sessionStorage.getItem('registrationData') || '{}')
      const combinedData = { ...prevData, ...formData }
      sessionStorage.setItem('registrationData', JSON.stringify(combinedData))
      router.push('/daftar/unit-kerja')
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
              ✓
            </div>
            <div className="flex-1 h-1 bg-primary"></div>
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary text-white font-bold">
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
          <p className="text-center text-sm text-text-light mt-2">Step 2: Informasi Akademik</p>
        </div>

        <Card className="p-8 shadow-lg border border-border">
          <h2 className="text-2xl font-bold text-primary mb-6">Informasi Akademik</h2>

          {error && (
            <Alert className="border-destructive bg-destructive/10 mb-6">
              <AlertDescription className="text-destructive">{error}</AlertDescription>
            </Alert>
          )}

          <form onSubmit={handleNext} className="space-y-6">
            <div>
              <Label htmlFor="nama_universitas" className="text-sm font-semibold">
                Nama Universitas <span className="text-destructive">*</span>
              </Label>
              <Input
                id="nama_universitas"
                name="nama_universitas"
                placeholder="Universitas ..."
                value={formData.nama_universitas}
                onChange={handleChange}
                required
                className="mt-2"
              />
            </div>

            <div>
              <Label htmlFor="semester_saat_ini" className="text-sm font-semibold">
                Semester Saat Ini <span className="text-destructive">*</span>
              </Label>
              <Input
                id="semester_saat_ini"
                name="semester_saat_ini"
                type="number"
                min="1"
                max="16"
                placeholder="Contoh: 5"
                value={formData.semester_saat_ini}
                onChange={handleChange}
                required
                className="mt-2"
              />
            </div>

            <div>
              <Label htmlFor="ipk_sementara" className="text-sm font-semibold">
                IPK Sementara <span className="text-destructive">*</span>
              </Label>
              <Input
                id="ipk_sementara"
                name="ipk_sementara"
                type="number"
                min="0"
                max="4"
                step="0.01"
                placeholder="Contoh: 3.50"
                value={formData.ipk_sementara}
                onChange={handleChange}
                required
                className="mt-2"
              />
            </div>

            <div>
              <Label htmlFor="nama_dosen_pembimbing" className="text-sm font-semibold">
                Nama Dosen Pembimbing / Pengampu <span className="text-destructive">*</span>
              </Label>
              <Input
                id="nama_dosen_pembimbing"
                name="nama_dosen_pembimbing"
                placeholder="Nama lengkap dosen"
                value={formData.nama_dosen_pembimbing}
                onChange={handleChange}
                required
                className="mt-2"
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
                {loading ? 'Memproses...' : 'Lanjutkan ke Step 3'}
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </main>
  )
}
