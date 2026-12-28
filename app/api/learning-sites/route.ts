import { NextRequest, NextResponse } from 'next/server'
import { Prisma } from '@prisma/client'

import { auth } from '@/auth'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    const sites = await prisma.learningSite.findMany({
      orderBy: [{ subject: 'asc' }, { order: 'asc' }, { createdAt: 'desc' }],
    })

    return NextResponse.json({ sites })
  } catch (error) {
    console.error('GET /api/learning-sites error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch learning sites' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await auth()
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { title, subject, description, url, coverImageUrl, order } = body

    if (!title || !subject || !url) {
      return NextResponse.json(
        { error: 'title, subject and url are required' },
        { status: 400 }
      )
    }

    const data: Prisma.LearningSiteCreateInput = {
      title: String(title),
      subject: String(subject),
      url: String(url),
    }

    if (description) data.description = String(description)
    if (coverImageUrl) data.coverImageUrl = String(coverImageUrl)
    if (order !== undefined && order !== null) data.order = Number(order)

    const site = await prisma.learningSite.create({ data })

    return NextResponse.json(site)
  } catch (error) {
    console.error('POST /api/learning-sites error:', error)
    return NextResponse.json(
      { error: 'Failed to create learning site' },
      { status: 500 }
    )
  }
}
