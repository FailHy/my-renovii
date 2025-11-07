import { getUserSession } from '@/lib/getUserSession'

export default async function ClientDashboard() {
  const user = await getUserSession()

  if (!user) {
    return <p className="text-center text-red-600 mt-10">Silakan login terlebih dahulu</p>
  }

  if (user.role !== 'pelanggan') {
    return <p className="text-center text-red-600 mt-10">Anda bukan pengguna 👀</p>
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-purple-600 to-blue-800 text-white">
      <h1 className="text-4xl font-bold mb-4">Dashboard Pengguna</h1>
      <p className="text-lg">Selamat datang, {user.nama} 🙌</p>
      <p className="text-blue-200 mt-2">Email: {user.email}</p>
    </div>
  )
}
