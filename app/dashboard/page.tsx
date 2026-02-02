'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { ArrowRight, LogOut, FileText } from 'lucide-react'

export default function DashboardPage() {
  const [user] = useState({
    email: 'mahasiswa@example.com',
    name: 'Nama Mahasiswa',
  })

  const [registrations] = useState([
    {
      id: 1,
      status: 'submitted',
      unitKerjaUtama: 'Reserse Kriminal',
      tglSubmit: '2024-01-15',
      tglUpdate: '2024-01-15',
    },
  ])

  const getStatusBadge = (status: string) => {
    const badges: Record<string, { bg: string; text: string; label: string }> = {
      draft: { bg: 'bg-yellow-100', text: 'text-yellow-800', label: 'Draft' },
      submitted: { bg: 'bg-blue-100', text: 'text-blue-800', label: 'Terkirim' },
      reviewed: { bg: 'bg-purple-100', text: 'text-purple-800', label: 'Sedang Diproses' },
      accepted: { bg: 'bg-green-100', text: 'text-green-800', label: 'Diterima' },
      rejected: { bg: 'bg-red-100', text: 'text-red-800', label: 'Ditolak' },
    }
    const badge = badges[status] || badges.draft
    return badge
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-secondary to-background">
      {/* Header */}
      <div className="bg-primary text-primary-foreground py-6 px-4 shadow-lg">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Image
              src="/logo-polda.png"
              alt="Logo Polda"
              width={50}
              height={50}
              className="object-contain"
            />
            <div>
              <h1 className="text-2xl font-bold">Dashboard Pendaftaran</h1>
              <p className="text-primary-foreground/80">Polda Jawa Tengah</p>
            </div>
          </div>
          <Button variant="outline" className="flex items-center gap-2 bg-transparent" onClick={() => console.log('logout')}>
            <LogOut size={18} />
            Logout
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* User Info Card */}
        <Card className="p-6 mb-8 border border-border">
          <h2 className="text-lg font-bold text-primary mb-4">Profil Akun</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <p className="text-sm text-text-light mb-1">Nama Akun</p>
              <p className="font-semibold text-primary">{user.name}</p>
            </div>
            <div>
              <p className="text-sm text-text-light mb-1">Email</p>
              <p className="font-semibold text-primary">{user.email}</p>
            </div>
          </div>
        </Card>

        {/* Registrations */}
        <Card className="p-6 border border-border">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-bold text-primary">Riwayat Pendaftaran</h2>
            <Link href="/daftar/identitas">
              <Button className="flex items-center gap-2 bg-primary hover:bg-primary/90">
                <FileText size={18} />
                Buat Pendaftaran Baru
              </Button>
            </Link>
          </div>

          {registrations.length === 0 ? (
            <Alert>
              <AlertDescription>
                Anda belum memiliki pendaftaran. Klik tombol di atas untuk membuat pendaftaran baru.
              </AlertDescription>
            </Alert>
          ) : (
            <div className="space-y-4">
              {registrations.map((reg) => {
                const badge = getStatusBadge(reg.status)
                return (
                  <div key={reg.id} className="p-4 border border-border rounded-lg hover:bg-secondary transition-colors">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h3 className="font-semibold text-primary text-lg">{reg.unitKerjaUtama}</h3>
                        <p className="text-sm text-text-light">
                          Diajukan pada {new Date(reg.tglSubmit).toLocaleDateString('id-ID')}
                        </p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-sm font-semibold ${badge.bg} ${badge.text}`}>
                        {badge.label}
                      </span>
                    </div>
                    <div className="flex gap-3">
                      <Button variant="outline" size="sm" className="flex items-center gap-2 bg-transparent">
                        <FileText size={16} />
                        Lihat Detail
                      </Button>
                      {reg.status === 'draft' && (
                        <Button size="sm" className="bg-primary hover:bg-primary/90 flex items-center gap-2">
                          <ArrowRight size={16} />
                          Lanjutkan Pengisian
                        </Button>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </Card>

        {/* Info Box */}
        <Card className="mt-8 p-6 bg-primary/10 border border-primary/20">
          <p className="text-sm text-primary font-semibold mb-2">💡 Informasi Penting:</p>
          <ul className="text-sm text-text-dark space-y-1 list-disc list-inside">
            <li>Anda hanya dapat membuat satu pendaftaran yang aktif</li>
            <li>Status pendaftaran akan diperbarui secara berkala</li>
            <li>Notifikasi akan dikirim ke email Anda</li>
            <li>Hubungi Polda Jateng jika ada pertanyaan</li>
          </ul>
        </Card>
      </div>
    </main>
  )
}
