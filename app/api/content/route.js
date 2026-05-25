export const dynamic = 'force-dynamic'
import { NextResponse } from 'next/server'
import { defaultContent } from '../../defaultContent'

const KEY = 'yard-loop-cms.json'
const DEFAULT_PASSWORD = 'Kohenmichael2!'
function getPassword(){ return process.env.ADMIN_PASSWORD || DEFAULT_PASSWORD }
function hasBlob(){ return !!process.env.BLOB_READ_WRITE_TOKEN }

async function readFromBlob(){
  try {
    const { list, download } = await import('@vercel/blob')
    const { blobs } = await list({ prefix: KEY, token: process.env.BLOB_READ_WRITE_TOKEN })
    if(!blobs?.length) return null
    const res = await download(blobs[0].url, { token: process.env.BLOB_READ_WRITE_TOKEN })
    return await res.json()
  } catch(e) { console.error('readFromBlob error:', e); return null }
}

async function writeToBlob(data){
  const { put } = await import('@vercel/blob')
  const blob = new Blob([JSON.stringify(data)], { type: 'application/json' })
  await put(KEY, blob, { access: 'private', addRandomSuffix: false, allowOverwrite: true, token: process.env.BLOB_READ_WRITE_TOKEN })
}

export async function GET(){
  if(!hasBlob()) return NextResponse.json(defaultContent)
  const saved = await readFromBlob()
  return NextResponse.json(saved || defaultContent)
}

export async function POST(req){
  const pass = req.headers.get('x-admin-password')
  if(pass !== getPassword()) return NextResponse.json({ error:'Wrong admin password.' },{ status:401 })
  const body = await req.json()
  try {
    if(!hasBlob()) return NextResponse.json({ error:'Vercel Blob is not connected.' },{ status:500 })
    await writeToBlob(body)
    return NextResponse.json({ ok:true })
  } catch(e) {
    return NextResponse.json({ error:'Save failed: ' + e.message },{ status:500 })
  }
}
