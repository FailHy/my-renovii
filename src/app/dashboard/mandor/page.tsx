import { getUserSession } from '@/lib/getUserSession'

export default async function MandorDashboard() {
  const user = await getUserSession()

  if (!user) {
    return <p className="text-center text-red-600 mt-10">Silakan login terlebih dahulu</p>
  }

  if (user.role !== 'mandor') {
    return <p className="text-center text-red-600 mt-10">Anda bukan mandor 😤</p>
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-green-600 to-green-800 text-white">
      <h1 className="text-4xl font-bold mb-4">Dashboard Mandor</h1>
      <p className="text-lg">Selamat datang, {user.nama} 👷‍♂️</p>
      <p className="text-green-200 mt-2">Email: {user.email}</p>
    </div>
  )
}
