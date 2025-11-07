// src/app/api/projects/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/db'
import { projeks, users, milestones } from '@/db/schema'
import { eq, desc } from 'drizzle-orm'

// GET all projects
export async function GET() {
  try {
    const allProjects = await db
      .select({
        id: projeks.id,
        nama: projeks.nama,
        deskripsi: projeks.deskripsi,
        status: projeks.status,
        progress: projeks.progress,
        alamat: projeks.alamat,
        telpon: projeks.telpon,
        mulai: projeks.mulai,
        selesai: projeks.selesai,
        lastUpdate: projeks.lastUpdate,
        createdAt: projeks.createdAt,
        user: {
          id: users.id,
          nama: users.nama,
          email: users.email,
          telpon: users.telpon,
        },
      })
      .from(projeks)
      .leftJoin(users, eq(projeks.userId, users.id))
      .orderBy(desc(projeks.createdAt))

    return NextResponse.json(allProjects)
  } catch (error) {
    console.error('Error fetching projects:', error)
    return NextResponse.json({ error: 'Failed to fetch projects' }, { status: 500 })
  }
}

// POST create new project
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    const [newProject] = await db
      .insert(projeks)
      .values({
        userId: body.userId,
        nama: body.nama,
        deskripsi: body.deskripsi,
        alamat: body.alamat,
        telpon: body.telpon,
        status: body.status || 'Perencanaan',
        progress: body.progress || 0,
        mulai: new Date(body.mulai),
        selesai: body.selesai ? new Date(body.selesai) : null,
      })
      .returning()

    return NextResponse.json(newProject, { status: 201 })
  } catch (error) {
    console.error('Error creating project:', error)
    return NextResponse.json({ error: 'Failed to create project' }, { status: 500 })
  }
}