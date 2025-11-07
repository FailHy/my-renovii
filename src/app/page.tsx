import Link from 'next/link'
import Image from 'next/image' // Impor Next/Image untuk Portofolio
import { Eye, Building2, Shield, ArrowRight, MessageSquare, User } from 'lucide-react'
import { db } from '@/db'
// Kita ambil semua skema yang relevan untuk landing page
import { portfolios, testimonis, artikels } from '@/db/schema' 
import { eq, desc } from 'drizzle-orm'

export const dynamic = 'force-dynamic'

// --- FUNGSI PENGAMBILAN DATA (Kita ambil semua) ---

async function getPortfolios() {
  try {
  const data = await db
      .select()
      .from(portfolios)
      .where(eq(portfolios.status, true))
      .orderBy(desc(portfolios.createdAt))
      .limit(6);
    return data;
  } catch (error) {
    console.error('Error fetching portfolios:', error);
    return [];
  }
}

async function getTestimonis() {
  try {
const data = await db
      .select()
      .from(testimonis)
      // Catatan: Anda tidak bisa menggunakan .with() di sini.
      // Anda perlu query terpisah untuk mendapatkan data user.
      .orderBy(desc(testimonis.posting))
      .limit(3);
    return data;
  } catch (error) {
    console.error('Error fetching testimonis:', error);
    return [];
  }
}

// async function getArtikels() {
//   try {
//     const data = await db
//       .select()
//       .from(artikels)
//       .where(eq(artikels.status, true))
//       .orderBy(desc(artikels.createdAt))
//       .limit(3);
//     return data;
//   } catch (error) {
//     console.error('Error fetching artikels:', error);
//     return [];
//   }
// }

// --- KOMPONEN HALAMAN UTAMA (VERSI IMPROVISASI) ---

export default async function HomePage() {
  // Panggil semua data secara paralel untuk performa
  const [portfolioList, testimoniList
    // artikelList
  ] = await Promise.all([
    getPortfolios(),
    getTestimonis(),
    // getArtikels(),
  ]);

  return (
    // Kita gunakan <section> untuk semantik HTML yang lebih baik
    <div className="bg-white">
      {/* 1. Hero Section */}
      <section className="bg-gradient-to-r from-blue-700 to-blue-900 text-white">
        {/* Padding lebih besar untuk "ruang napas" */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-24 md:py-32">
          {/* Hirarki font lebih kuat: font-extrabold dan tracking-tight */}
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl">
            Pantau Progres Renovasi Tanpa Cemas
          </h1>
          {/* Sub-headline dibuat lebih ringan (blue-100) dan diberi batas lebar */}
          <p className="mt-6 text-xl text-blue-100 max-w-3xl mx-auto">
            Bersama Renovi, setiap progres, material, dan biaya tercatat transparan. 
            Lihat proyek Anda selesai tepat waktu.
          </p>
          {/* Tombol CTA dengan style yang lebih modern */}
          <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href="/login"
              // Tombol primer: Efek hover lebih halus
              className="inline-block bg-white text-blue-700 px-8 py-3 rounded-md font-semibold 
                         shadow-md hover:bg-gray-50 transform transition hover:-translate-y-0.5"
            >
              Mulai Proyek Anda
            </Link>
            <Link
              href="#portfolio"
              // Tombol sekunder: "Ghost button" lebih elegan
              className="inline-block bg-transparent text-white px-8 py-3 rounded-md font-semibold 
                         border-2 border-white hover:bg-white hover:text-blue-700 transition"
            >
              Lihat Portfolio
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Features Section */}
      <section className="bg-white py-24"> {/* Latar putih bersih */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            {/* Ukuran font konsisten: 3xl/4xl untuk semua judul section */}
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Mengapa Memilih Renovi?
            </h2>
            {/* Teks paragraf (prose) menggunakan leading-relaxed agar lebih mudah dibaca */}
            <p className="mt-4 text-lg text-gray-600 leading-relaxed">
              Kami menggabungkan keahlian konstruksi dengan teknologi modern 
              untuk memberikan Anda kendali penuh dan ketenangan pikiran.
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Kartu Fitur: P-8, rounded-xl, dan shadow-lg untuk tampilan lebih premium */}
            <div className="bg-white p-8 rounded-xl shadow-lg text-center">
              {/* Ikon: Latar biru solid dengan ikon putih (kontras tinggi) */}
              <div className="bg-blue-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Eye className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-gray-900">Pantau Real-time</h3>
              <p className="text-gray-600 leading-relaxed">
                Lihat progres proyek Anda kapan saja, di mana saja dengan dashboard online.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg text-center">
              <div className="bg-blue-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Building2 className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-gray-900">Tim Profesional</h3>
              <p className="text-gray-600 leading-relaxed">
                Didukung tim berpengalaman dengan track record terpercaya.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg text-center">
              <div className="bg-blue-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Shield className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-gray-900">100% Transparan</h3>
              <p className="text-gray-600 leading-relaxed">
                Update rutin progress, biaya material, dan dokumentasi lengkap.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Stats Section */}
      <section className="bg-blue-700 text-white py-20"> {/* Warna brand yang konsisten */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-5xl font-bold mb-2">150+</div>
              <div className="text-blue-100 opacity-90">Proyek Selesai</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">98%</div>
              <div className="text-blue-100 opacity-90">Kepuasan Client</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">10+</div>
              <div className="text-blue-100 opacity-90">Tahun Pengalaman</div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Portfolio Section */}
      <section id="portfolio" className="bg-gray-50 py-24"> {/* Latar abu-abu sangat muda */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Portfolio Kami
            </h2>
            <p className="mt-4 text-lg text-gray-600 leading-relaxed">
              Proyek-proyek yang telah kami selesaikan dengan sukses.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {portfolioList.map((project) => (
              <div
                key={project.id}
                className="bg-white rounded-lg shadow-md overflow-hidden 
                           group hover:shadow-xl transition-shadow duration-300"
              >
                {/* Gambar Portofolio: aspect-video untuk rasio konsisten */}
                <div className="relative aspect-video bg-gray-200">
                  {project.imageUrl ? (
                    <Image
                      src={project.imageUrl}
                      alt={project.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex items-center justify-center h-full">
                      <Building2 className="h-20 w-20 text-gray-400" />
                    </div>
                  )}
                </div>
                {/* Konten Kartu */}
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    {/* Kategori Tag */}
                    <span className="inline-block px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-semibold">
                      {project.category}
                    </span>
                    <span className="text-sm text-gray-500">{project.completedDate}</span>
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-gray-900 group-hover:text-blue-600 transition-colors">
                    {project.name}
                  </h3>
                  <p className="text-sm text-gray-600 mb-2">
                    <span className="font-semibold text-gray-700">Client:</span> {project.client}
                  </p>
                  <p className="text-sm text-gray-600">
                    <span className="font-semibold text-gray-700">Lokasi:</span> {project.location}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-16">
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 bg-blue-600 text-white px-8 py-3 
                         rounded-md font-semibold hover:bg-blue-700 transition"
            >
              Lihat Semua Portfolio
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Testimoni Section (Ditambahkan Kembali) */}
      <section id="testimoni" className="bg-white py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl text-center mb-16">
            Apa Kata Klien Kami
          </h2>
          <div className="space-y-12">
            {testimoniList.map((item) => (
              <blockquote key={item.id} className="text-center">
                <MessageSquare className="w-12 h-12 text-blue-200 mx-auto mb-4" />
                <p className="text-2xl font-medium text-gray-800 italic mb-6">
                  "{item.komentar}"
                </p>
                <footer className="flex items-center justify-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center">
                    <User className="w-6 h-6 text-gray-500" />
                  </div>
                  <p className="font-semibold text-gray-700">
                    {item.userId || 'Klien Renovi'}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CTA (Call to Action) Section */}
      {/* CTA dibuat kontras tinggi dengan latar biru tua */}
      <section className="bg-blue-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Siap Memulai Proyek Renovasi Anda?
          </h2>
          <p className="text-blue-100 mt-4 text-lg leading-relaxed">
            Konsultasikan kebutuhan renovasi Anda dengan tim profesional kami.
            Dapatkan estimasi biaya transparan hari ini.
          </p>
          <Link
            href="/kontak"
            className="mt-8 inline-block bg-white text-blue-700 px-10 py-3 rounded-md 
                       font-semibold shadow-md hover:bg-gray-50 transition"
          >
            Hubungi Kami Sekarang
          </Link>
        </div>
      </section>
    </div>
  )
}