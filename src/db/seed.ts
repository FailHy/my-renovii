import { config } from 'dotenv'
config({ path: '.env' })
import { db } from './index'
import { users, projeks, milestones, bahanHarians, portfolios, testimonis, artikels } from './schema'

async function seed() {
  console.log('🌱 Starting seed...')

  // Create Users
  const [admin] = await db.insert(users).values({
    nama: 'Admin Renovi',
    email: 'admin@renovi.com',
    password: 'admin123',
    alamat: 'Jakarta',
    telpon: '081234567890',
    role: 'admin',
  }).returning()

  const [mandor1] = await db.insert(users).values({
    nama: 'Ahmad Mandor',
    email: 'mandor1@renovi.com',
    password: 'mandor123',
    alamat: 'Bogor',
    telpon: '081234567891',
    role: 'mandor',
  }).returning()

  const [pelanggan1] = await db.insert(users).values({
    nama: 'Budi Santoso',
    email: 'budi@example.com',
    password: 'pelanggan123',
    alamat: 'Jl. Merdeka No. 123, Jakarta',
    telpon: '081234567892',
    role: 'pelanggan',
  }).returning()

  const [pelanggan2] = await db.insert(users).values({
    nama: 'Siti Aminah',
    email: 'siti@example.com',
    password: 'pelanggan123',
    alamat: 'Jl. Sudirman No. 456, Bandung',
    telpon: '081234567893',
    role: 'pelanggan',
  }).returning()

  console.log('✅ Users created')

  // Create Projects
  const [project1] = await db.insert(projeks).values({
    userId: pelanggan1.id,
    nama: 'Renovasi Rumah Pak Budi',
    deskripsi: 'Renovasi total rumah 2 lantai dengan konsep modern minimalis',
    alamat: 'Jl. Merdeka No. 123, Jakarta',
    telpon: pelanggan1.telpon!,
    status: 'Dalam Progress',
    progress: 65,
    mulai: new Date('2024-01-15'),
    selesai: new Date('2024-07-15'),
  }).returning()

  const [project2] = await db.insert(projeks).values({
    userId: pelanggan2.id,
    nama: 'Pembangunan Ruko Ibu Siti',
    deskripsi: 'Pembangunan ruko 3 lantai untuk usaha retail',
    alamat: 'Jl. Sudirman No. 456, Bandung',
    telpon: pelanggan2.telpon!,
    status: 'Dalam Progress',
    progress: 40,
    mulai: new Date('2024-02-01'),
    selesai: new Date('2024-08-01'),
  }).returning()

  console.log('✅ Projects created')

  // Create Milestones for project1
  await db.insert(milestones).values([
    {
      userId: mandor1.id,
      proyekId: project1.id,
      nama: 'Pekerjaan Pondasi',
      deskripsi: 'Penggalian dan pemasangan pondasi rumah',
      status: 'Selesai',
      progress: 100,
      mulai: new Date('2024-01-15'),
      selesai: new Date('2024-02-15'),
    },
    {
      userId: mandor1.id,
      proyekId: project1.id,
      nama: 'Pemasangan Dinding',
      deskripsi: 'Pemasangan dinding bata dan plesteran',
      status: 'Dalam Progress',
      progress: 80,
      mulai: new Date('2024-02-16'),
    },
    {
      userId: mandor1.id,
      proyekId: project1.id,
      nama: 'Pemasangan Atap',
      deskripsi: 'Pemasangan rangka dan genteng atap',
      status: 'Dalam Progress',
      progress: 50,
      mulai: new Date('2024-03-01'),
    },
    {
      userId: mandor1.id,
      proyekId: project1.id,
      nama: 'Finishing Interior',
      deskripsi: 'Pengecatan dan pemasangan lantai',
      status: 'Belum Dimulai',
      progress: 0,
      mulai: new Date('2024-06-01'),
    },
  ])

  // Create Milestones for project2
  await db.insert(milestones).values([
    {
      userId: mandor1.id,
      proyekId: project2.id,
      nama: 'Persiapan Lahan',
      deskripsi: 'Pembersihan dan pematangan lahan',
      status: 'Selesai',
      progress: 100,
      mulai: new Date('2024-02-01'),
      selesai: new Date('2024-02-10'),
    },
    {
      userId: mandor1.id,
      proyekId: project2.id,
      nama: 'Pekerjaan Struktur',
      deskripsi: 'Pembuatan struktur beton bertulang',
      status: 'Dalam Progress',
      progress: 60,
      mulai: new Date('2024-02-11'),
    },
  ])

  console.log('✅ Milestones created')

  // Create Bahan Harian
  await db.insert(bahanHarians).values([
    {
      userId: mandor1.id,
      proyekId: project1.id,
      nama: 'Semen Portland',
      deskripsi: 'Semen untuk pondasi',
      status: 'Digunakan',
      harga: 65000,
      kuantitas: 50,
      satuan: 'sak',
      mulai: new Date('2024-01-15'),
    },
    {
      userId: mandor1.id,
      proyekId: project1.id,
      nama: 'Bata Merah',
      deskripsi: 'Bata untuk dinding',
      status: 'Digunakan',
      harga: 1000,
      kuantitas: 5000,
      satuan: 'buah',
      mulai: new Date('2024-02-16'),
    },
  ])

  console.log('✅ Bahan Harian created')

  // Create Portfolio Projects
  const completedProjects = [
    {
      userId: admin.id,
      nama: 'Renovasi Villa Pak Hendra',
      deskripsi: 'Renovasi total villa 2 lantai',
      alamat: 'Puncak, Bogor',
      telpon: '081234567894',
      status: 'Selesai',
      progress: 100,
      mulai: new Date('2024-09-01'),
      selesai: new Date('2025-03-01'),
      portfolio: {
        name: 'Renovasi Villa Pak Hendra',
        client: 'Hendra Wijaya',
        location: 'Puncak, Bogor',
        category: 'Renovasi Residensial',
        duration: '6 Bulan',
        completedDate: 'Maret 2025',
        description: 'Renovasi total villa 2 lantai dengan konsep modern minimalis',
      },
    },
    {
      userId: admin.id,
      nama: 'Pembangunan Gedung Perkantoran',
      deskripsi: 'Gedung kantor 8 lantai',
      alamat: 'Sudirman, Jakarta',
      telpon: '081234567895',
      status: 'Selesai',
      progress: 100,
      mulai: new Date('2024-01-01'),
      selesai: new Date('2025-01-01'),
      portfolio: {
        name: 'Pembangunan Gedung Perkantoran',
        client: 'PT Teknologi Nusantara',
        location: 'Sudirman, Jakarta',
        category: 'Konstruksi Komersial',
        duration: '12 Bulan',
        completedDate: 'Januari 2025',
        description: 'Pembangunan gedung kantor 8 lantai dengan fasilitas lengkap',
      },
    },
  ]

  for (const cp of completedProjects) {
    const [project] = await db.insert(projeks).values({
      userId: cp.userId,
      nama: cp.nama,
      deskripsi: cp.deskripsi,
      alamat: cp.alamat,
      telpon: cp.telpon,
      status: cp.status,
      progress: cp.progress,
      mulai: cp.mulai,
      selesai: cp.selesai,
    }).returning()

    await db.insert(portfolios).values({
      proyekId: project.id,
      ...cp.portfolio,
    })
  }

  console.log('✅ Portfolio created')

  // Create Articles
  await db.insert(artikels).values([
    {
      judul: 'Tips Memilih Material Berkualitas',
      konten: 'Panduan lengkap memilih material untuk renovasi...',
      author: admin.nama,
      authorId: admin.id,
      alamat: 'Tips & Trik',
    },
    {
      judul: '5 Tren Desain Interior 2025',
      konten: 'Tren desain terkini untuk rumah modern...',
      author: admin.nama,
      authorId: admin.id,
      alamat: 'Desain & Inspirasi',
    },
  ])

  console.log('✅ Articles created')
  console.log('🎉 Seeding completed!')
}

seed().catch(console.error)