import { NextRequest, NextResponse } from 'next/server'

const BACKEND_URL = process.env.BACKEND_URL || 'http://127.0.0.1:8000'

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const file = formData.get('file') as File
    const toneStyle = formData.get('toneStyle') as string
    const outputLength = formData.get('outputLength') as string
    const keepOriginalVoice = formData.get('keepOriginalVoice') === 'true'

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 })
    }

    // Step 1: Upload file to backend
    const uploadFormData = new FormData()
    uploadFormData.append('file', file)

    const uploadResponse = await fetch(`${BACKEND_URL}/upload`, {
      method: 'POST',
      body: uploadFormData,
    })

    if (!uploadResponse.ok) {
      throw new Error('Failed to upload file')
    }

    const { job_id } = await uploadResponse.json()

    // Step 2: Start processing
    // Convert output length to seconds
    let targetSeconds: number | null = null
    if (outputLength !== 'Original') {
      targetSeconds = parseInt(outputLength.replace('s', ''))
    }

    // For now, we'll use the existing video processing endpoint
    // In production, you'd want a dedicated audio endpoint
    const processFormData = new FormData()
    processFormData.append('job_id', job_id)
    processFormData.append('target_seconds', String(targetSeconds || 60))

    const processResponse = await fetch(`${BACKEND_URL}/process`, {
      method: 'POST',
      body: processFormData,
    })

    if (!processResponse.ok) {
      throw new Error('Failed to start processing')
    }

    return NextResponse.json({ job_id, status: 'processing' })
  } catch (error) {
    console.error('Error in polish API:', error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const jobId = searchParams.get('jobId')

  if (!jobId) {
    return NextResponse.json({ error: 'jobId required' }, { status: 400 })
  }

  try {
    const statusResponse = await fetch(`${BACKEND_URL}/status?job_id=${jobId}`)
    
    if (!statusResponse.ok) {
      throw new Error('Failed to get status')
    }

    const status = await statusResponse.json()
    return NextResponse.json(status)
  } catch (error) {
    console.error('Error getting status:', error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    )
  }
}

