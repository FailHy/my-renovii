// src/app/api/projects/[id]/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/db'
import { projeks, users, milestones } from '@/db/schema'
import { eq } from 'drizzle-orm'

// GET single project by ID
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const [project] = await db
      .select()
      .from(projeks)
      .where(eq(projeks.id, params.id))

    if (!project) {
      return NextResponse.json({ error: 'Project not found' }, { status: 404 })
    }

    // Get milestones
    const projectMilestones = await db
      .select()
      .from(milestones)
      .where(eq(milestones.proyekId, params.id))

    // Get user
    const [user] = await db
      .select()
      .from(users)
      .where(eq(users.id, project.userId))

    return NextResponse.json({
      ...project,
      user,
      milestones: projectMilestones,
    })
  } catch (error) {
    console.error('Error fetching project:', error)
    return NextResponse.json({ error: 'Failed to fetch project' }, { status: 500 })
  }
}

// PUT update project
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json()
    
    const [updatedProject] = await db
      .update(projeks)
      .set({
        nama: body.nama,
        deskripsi: body.deskripsi,
        status: body.status,
        progress: body.progress,
        alamat: body.alamat,
        telpon: body.telpon,
        selesai: body.selesai ? new Date(body.selesai) : null,
        lastUpdate: new Date(),
        updatedAt: new Date(),
      })
      .where(eq(projeks.id, params.id))
      .returning()

    return NextResponse.json(updatedProject)
  } catch (error) {
    console.error('Error updating project:', error)
    return NextResponse.json({ error: 'Failed to update project' }, { status: 500 })
  }
}

// DELETE project
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await db.delete(projeks).where(eq(projeks.id, params.id))
    return NextResponse.json({ message: 'Project deleted successfully' })
  } catch (error) {
    console.error('Error deleting project:', error)
    return NextResponse.json({ error: 'Failed to delete project' }, { status: 500 })
  }
}