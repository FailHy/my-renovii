// src/app/components/ProjectCard.tsx
import Link from 'next/link'
import { Eye, Calendar } from 'lucide-react'
import Image from 'next/image'


interface ProjectCardProps {
  id: string
  nama: string
  client: string
  status: string
  progress: number
  lastUpdate: Date
  alamat: string
  imageUrl?: string
}

export default function ProjectCard({
  id,
  nama,
  client,
  status,
  progress,
  lastUpdate,
  alamat,
  imageUrl
}: ProjectCardProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Selesai':
        return 'bg-green-100 text-green-700'
      case 'Dalam Progress':
        return 'bg-blue-100 text-blue-700'
      case 'Perencanaan':
        return 'bg-yellow-100 text-yellow-700'
      case 'Dibatalkan':
        return 'bg-red-100 text-red-700'
      default:
        return 'bg-gray-100 text-gray-700'
    }
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
        {imageUrl && (
            <div className="relative w-full h-48 mb-4">
                <Image
                src={imageUrl}
                alt={nama}
                fill
                className="object-cover rounded-t-lg"
                sizes="(max-width: 768px) 100vw, 50vw"
                />
            </div>
            )}
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-xl font-semibold text-gray-800">{nama}</h3>
        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(status)}`}>
          {status}
        </span>
      </div>
      
      <p className="text-gray-600 mb-2">
        <span className="font-semibold">Client:</span> {client}
      </p>
      <p className="text-gray-600 mb-4 text-sm">
        <span className="font-semibold">Lokasi:</span> {alamat}
      </p>
      
      <div className="mb-4">
        <div className="flex justify-between text-sm mb-1">
          <span className="text-gray-600">Progress</span>
          <span className="font-semibold text-blue-600">{progress}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>
      
      <div className="flex items-center text-sm text-gray-500 mb-4">
        <Calendar className="h-4 w-4 mr-1" />
        <span>Update: {new Date(lastUpdate).toLocaleDateString('id-ID')}</span>
      </div>
      
      <Link
        href={`/dashboard/projects/${id}`}
        className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition flex items-center justify-center space-x-2"
      >
        <Eye className="h-4 w-4" />
        <span>Lihat Detail</span>
      </Link>
    </div>
  )
}