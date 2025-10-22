'use client';

import { useEffect, useState } from 'react';

const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';

type Company = { ticker: string; name?: string; cik?: string };

export default function Page() {
  const [ticker, setTicker] = useState('MSFT');
  const [company, setCompany] = useState<Company | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function fetchCompany(t: string) {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API}/api/companies/${t}`);
      if (!res.ok) throw new Error('API error');
      const data = await res.json();
      setCompany(data);
    } catch (e: any) {
      setError(e.message || 'Failed');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { fetchCompany(ticker); }, []);

  return (
    <div style={{maxWidth: 900, margin: '40px auto', padding: 16}}>
      <h1 style={{fontSize: 28, marginBottom: 8}}>🐕‍💼 Guard Dog</h1>
      <p style={{color:'#9ca3af', marginBottom: 24}}>Pointed to: <code>{API}</code></p>

      <div style={{display:'flex', gap:8, marginBottom: 16}}>
        <input value={ticker} onChange={e=>setTicker(e.target.value)} placeholder="Ticker e.g. MSFT" style={{padding:10, borderRadius:10, border:'1px solid #27272a', background:'#18181b', color:'#e5e7eb'}}/>
        <button onClick={()=>fetchCompany(ticker)} style={{padding:'10px 14px', borderRadius:10, background:'#f59e0b', color:'#111827', fontWeight:600}}>Fetch Company</button>
      </div>

      {loading && <div>Loading…</div>}
      {error && <div style={{color:'#ef4444'}}>Error: {error}</div>}
      {company && (
        <div style={{padding:16, border:'1px solid #27272a', borderRadius:16, background:'#0b0b0d'}}>
          <div style={{fontSize:20, fontWeight:700}}>{company.ticker}</div>
          <div style={{color:'#9ca3af'}}>{company.name || '—'}</div>
        </div>
      )}
    </div>
  )
}
