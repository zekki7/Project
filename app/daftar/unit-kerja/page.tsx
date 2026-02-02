'use client'

import React from "react"

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Card } from '@/components/ui/card'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'

const UNIT_KERJA_OPTIONS = [
  {
    id: 'reserse',
    name: 'Reserse Kriminal',
    description: 'Unit yang menangani investigasi kejahatan',
    kuota: 5,
  },
  {
    id: 'lakalantas',
    name: 'Keselamatan Lalu Lintas',
    description: 'Unit yang menangani keselamatan dan ketertiban lalu lintas',
    kuota: 8,
  },
  {
    id: 'binmas',
    name: 'Pembinaan Masyarakat',
    description: 'Unit yang menjalin hubungan dengan masyarakat',
    kuota: 6,
  },
  {
    id: 'narkoba',
    name: 'Narkoba',
    description: 'Unit khusus yang menangani penyalahgunaan narkoba',
    kuota: 4,
  },
  {
    id: 'sabhara',
    name: 'Satuan Bhabinkamtibmas',
    description: 'Unit keamanan dan ketertiban di lingkungan',
    kuota: 10,
  },
  {
    id: 'propam',
    name: 'Propam (Pengawasan Internal)',
    description: 'Unit pengawasan intern dan disiplin',
    kuota: 3,
  },
  {
    id: 'resmob',
    name: 'Resmob (Mobile Brigade)',
    description: 'Unit pengerahan cepat untuk operasi khusus',
    kuota: 7,
  },
  {
    id: 'intel',
    name: 'Intelijen',
    description: 'Unit intelijen kepolisian',
    kuota: 2,
  },
]

export default function UnitKerjaPage() {
  const router = useRouter()
  const [selected, setSelected] = useState<{
    utama: string | null
    alternatif: string | null
  }>({
    utama: null,
    alternatif: null,
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const data = sessionStorage.getItem('registrationData')
    if (!data) {
      router.push('/daftar/identitas')
    }
  }, [router])

  const handleNext = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!selected.utama) {
      setError('Pilih minimal satu unit kerja')
      return
    }

    if (selected.utama === selected.alternatif) {
      setError('Unit kerja utama dan alternatif tidak boleh sama')
      return
    }

    setLoading(true)
    setError('')

    try {
      const prevData = JSON.parse(sessionStorage.getItem('registrationData') || '{}')
      const combinedData = {
        ...prevData,
        unit_kerja_utama: selected.utama,
        unit_kerja_alternatif: selected.alternatif,
      }
      sessionStorage.setItem('registrationData', JSON.stringify(combinedData))
      router.push('/daftar/dokumen')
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
              ✓
            </div>
            <div className="flex-1 h-1 bg-primary"></div>
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary text-white font-bold">
              3
            </div>
            <div className="flex-1 h-1 bg-muted"></div>
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-muted text-text-light font-bold">
              4
            </div>
          </div>
          <p className="text-center text-sm text-text-light mt-2">Step 3: Pilihan Unit Kerja (Maksimal 2)</p>
        </div>

        <Card className="p-8 shadow-lg border border-border">
          <h2 className="text-2xl font-bold text-primary mb-6">Pilih Unit Kerja</h2>

          {error && (
            <Alert className="border-destructive bg-destructive/10 mb-6">
              <AlertDescription className="text-destructive">{error}</AlertDescription>
            </Alert>
          )}

          <form onSubmit={handleNext} className="space-y-8">
            {/* Unit Kerja Utama */}
            <div>
              <Label className="text-lg font-semibold text-primary mb-4 block">
                Unit Kerja Utama <span className="text-destructive">*</span>
              </Label>
              <RadioGroup value={selected.utama || ''} onValueChange={(value) => setSelected((prev) => ({ ...prev, utama: value }))}>
                <div className="grid md:grid-cols-2 gap-4">
                  {UNIT_KERJA_OPTIONS.map((unit) => (
                    <div key={unit.id} className="flex items-start space-x-3 p-4 border border-border rounded-lg hover:bg-secondary transition-colors cursor-pointer">
                      <RadioGroupItem value={unit.id} id={`utama-${unit.id}`} className="mt-1" />
                      <Label htmlFor={`utama-${unit.id}`} className="flex-1 cursor-pointer">
                        <div className="font-semibold text-primary">{unit.name}</div>
                        <div className="text-sm text-text-light">{unit.description}</div>
                        <div className="text-xs text-text-light mt-1">Kuota: {unit.kuota} mahasiswa</div>
                      </Label>
                    </div>
                  ))}
                </div>
              </RadioGroup>
            </div>

            {/* Unit Kerja Alternatif */}
            <div>
              <Label className="text-lg font-semibold text-primary mb-4 block">
                Unit Kerja Alternatif (Opsional)
              </Label>
              <RadioGroup value={selected.alternatif || ''} onValueChange={(value) => setSelected((prev) => ({ ...prev, alternatif: value }))}>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="flex items-start space-x-3 p-4 border border-border rounded-lg hover:bg-secondary transition-colors cursor-pointer">
                    <RadioGroupItem value="" id="tidak-ada-alternatif" className="mt-1" />
                    <Label htmlFor="tidak-ada-alternatif" className="flex-1 cursor-pointer">
                      <div className="font-semibold text-primary">Tidak ada pilihan alternatif</div>
                    </Label>
                  </div>
                  {UNIT_KERJA_OPTIONS.map((unit) => (
                    <div key={unit.id} className="flex items-start space-x-3 p-4 border border-border rounded-lg hover:bg-secondary transition-colors cursor-pointer">
                      <RadioGroupItem value={unit.id} id={`alternatif-${unit.id}`} disabled={unit.id === selected.utama} className="mt-1" />
                      <Label htmlFor={`alternatif-${unit.id}`} className={`flex-1 cursor-pointer ${unit.id === selected.utama ? 'opacity-50' : ''}`}>
                        <div className="font-semibold text-primary">{unit.name}</div>
                        <div className="text-sm text-text-light">{unit.description}</div>
                        <div className="text-xs text-text-light mt-1">Kuota: {unit.kuota} mahasiswa</div>
                      </Label>
                    </div>
                  ))}
                </div>
              </RadioGroup>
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
                {loading ? 'Memproses...' : 'Lanjutkan ke Step 4'}
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </main>
  )
}
