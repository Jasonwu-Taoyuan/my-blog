import { NextRequest, NextResponse } from 'next/server'
import { Prisma } from '@prisma/client'

import { auth } from '@/auth'
import { prisma } from '@/lib/prisma'

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const site = await prisma.learningSite.findUnique({ where: { id } })

    if (!site) {
      return NextResponse.json({ error: 'Learning site not found' }, { status: 404 })
    }

    return NextResponse.json(site)
  } catch (error) {
    console.error('GET /api/learning-sites/[id] error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch learning site' },
      { status: 500 }
    )
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth()
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { id } = await params
    const body = await request.json()
    const { title, subject, description, url, coverImageUrl, order } = body

    const data: Prisma.LearningSiteUpdateInput = {}

    if (title) data.title = String(title)
    if (subject) data.subject = String(subject)
    if (url) data.url = String(url)
    if (description !== undefined) data.description = description ? String(description) : null
    if (coverImageUrl !== undefined) data.coverImageUrl = coverImageUrl ? String(coverImageUrl) : null
    if (order !== undefined && order !== null) data.order = Number(order)

    const site = await prisma.learningSite.update({
      where: { id },
      data,
    })

    return NextResponse.json(site)
  } catch (error) {
    console.error('PATCH /api/learning-sites/[id] error:', error)
    return NextResponse.json(
      { error: 'Failed to update learning site' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth()
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { id } = await params
    await prisma.learningSite.delete({ where: { id } })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('DELETE /api/learning-sites/[id] error:', error)
    return NextResponse.json(
      { error: 'Failed to delete learning site' },
      { status: 500 }
    )
  }
}
