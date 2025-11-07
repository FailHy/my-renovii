// src/app/api/portfolio/route.ts
import { NextResponse } from 'next/server'
import { db } from '@/db'
import { portfolios, projeks } from '@/db/schema'
import { eq, desc } from 'drizzle-orm'

// TAMBAHKAN INI - Disable caching
export const dynamic = 'force-dynamic'
export const revalidate = 0

export async function GET() {
  try {
    const allPortfolios = await db
      .select({
        id: portfolios.id,
        name: portfolios.name,
        client: portfolios.client,
        location: portfolios.location,
        category: portfolios.category,
        duration: portfolios.duration,
        completedDate: portfolios.completedDate,
        description: portfolios.description,
        imageUrl: portfolios.imageUrl,
        status: portfolios.status,
        createdAt: portfolios.createdAt,
        projek: {
          id: projeks.id,
          nama: projeks.nama,
          alamat: projeks.alamat,
          imageUrl: projeks.gambar
        },
      })
      .from(portfolios)
      .leftJoin(projeks, eq(portfolios.proyekId, projeks.id))
      .where(eq(portfolios.status, true))
      .orderBy(desc(portfolios.createdAt))

    return NextResponse.json(allPortfolios)
  } catch (error) {
    console.error('Error fetching portfolios:', error)
    return NextResponse.json({ error: 'Failed to fetch portfolios' }, { status: 500 })
  }
}