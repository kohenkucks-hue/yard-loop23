export const dynamic = 'force-dynamic'
import { NextResponse } from 'next/server'
const DEFAULT_PASSWORD = 'Kohenmichael2!'
function getPassword(){ return process.env.ADMIN_PASSWORD || DEFAULT_PASSWORD }
const LEADS_KEY = 'yard-loop-leads.json'

async function readLeads(){
  try {
    const { list, download } = await import('@vercel/blob')
    const { blobs } = await list({ prefix: LEADS_KEY, token: process.env.BLOB_READ_WRITE_TOKEN })
    if(!blobs?.length) return []
    const res = await download(blobs[0].url, { token: process.env.BLOB_READ_WRITE_TOKEN })
    return await res.json()
  } catch { return [] }
}

export async function POST(req){
  const pass = req.headers.get('x-admin-password')
  if(pass !== getPassword()) return NextResponse.json({ error:'Wrong password.' },{ status:401 })
  const { id, patch } = await req.json()
  const leads = await readLeads()
  const updated = leads.map(l => l.id===id ? {...l,...patch} : l)
  const { put } = await import('@vercel/blob')
  const blob = new Blob([JSON.stringify(updated)], { type:'application/json' })
  await put(LEADS_KEY, blob, { access:'private', addRandomSuffix:false, allowOverwrite:true, token:process.env.BLOB_READ_WRITE_TOKEN })
  return NextResponse.json({ ok:true })
}
