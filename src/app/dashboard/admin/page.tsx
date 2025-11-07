import { getUserSession } from '@/lib/getUserSession'

export default async function AdminDashboard() {
  const user = await getUserSession()

  if (!user) {
    return <p className="text-center text-red-600 mt-10">Akses ditolak. Silakan login dulu.</p>
  }

  if (user.role !== 'admin') {
    return <p className="text-center text-red-600 mt-10">Anda bukan admin 😠</p>
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-blue-600 to-blue-900 text-white">
      <h1 className="text-4xl font-bold mb-4">Dashboard Admin</h1>
      <p className="text-lg">Selamat datang, {user.nama} 👑</p>
      <p className="text-blue-200 mt-2">Email: {user.email}</p>
    </div>
  )
}
