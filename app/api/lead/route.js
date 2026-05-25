export const dynamic = 'force-dynamic'
import { NextResponse } from 'next/server'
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
  const body = await req.json().catch(()=>({}))
  const lead = { id:crypto.randomUUID(), date:new Date().toISOString(), status:body.status||'New', notes:body.notes||'', ...body }
  try {
    if(!process.env.BLOB_READ_WRITE_TOKEN) return NextResponse.json({ ok:true, lead, note:'Blob not connected.' })
    const { put } = await import('@vercel/blob')
    const leads = await readLeads()
    const blob = new Blob([JSON.stringify([lead,...leads])], { type:'application/json' })
    await put(LEADS_KEY, blob, { access:'private', addRandomSuffix:false, allowOverwrite:true, token:process.env.BLOB_READ_WRITE_TOKEN })
    try {
      const host = req.headers.get('host') || 'localhost:3000'
      const proto = host.includes('localhost') ? 'http' : 'https'
      fetch(`${proto}://${host}/api/notify`, {
        method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(lead)
      }).catch(()=>{})
    } catch {}
    return NextResponse.json({ ok:true, lead })
  } catch {
    return NextResponse.json({ ok:true, lead, note:'Lead accepted, save failed.' })
  }
}
