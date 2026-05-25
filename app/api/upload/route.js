export const dynamic = 'force-dynamic'
import { NextResponse } from 'next/server'
const DEFAULT_PASSWORD = 'Kohenmichael2!'
function getPassword() { return process.env.ADMIN_PASSWORD || DEFAULT_PASSWORD }

export async function POST(req) {
  const pass = req.headers.get('x-admin-password')
  if (pass !== getPassword()) return NextResponse.json({ error: 'Wrong admin password.' }, { status: 401 })
  try {
    if (!process.env.BLOB_READ_WRITE_TOKEN) return NextResponse.json({ error: 'Blob not connected.' }, { status: 500 })
    const form = await req.formData()
    const file = form.get('file')
    if (!file) return NextResponse.json({ error: 'No file uploaded.' }, { status: 400 })
    const { put } = await import('@vercel/blob')
    const blob = await put(`yard-loop/${Date.now()}-${file.name}`, file, { access: 'private', token: process.env.BLOB_READ_WRITE_TOKEN })
    return NextResponse.json({ url: blob.url })
  } catch(e) {
    return NextResponse.json({ error: 'Upload failed: ' + e.message }, { status: 500 })
  }
}
