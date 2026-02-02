import { Navbar } from '@/components/navbar'
import { Hero } from '@/components/hero'
import { Program } from '@/components/program'
import { UnitKerja } from '@/components/unit-kerja'
import { Persyaratan } from '@/components/persyaratan'
import { Pengumuman } from '@/components/pengumuman'
import { Footer } from '@/components/footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <Program />
      <UnitKerja />
      <Persyaratan />
      <Pengumuman />
      <Footer />
    </main>
  )
}
