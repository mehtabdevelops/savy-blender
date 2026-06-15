'use client'
import { useEffect, useState } from 'react'
import { useAuth, useUser } from '@clerk/nextjs'
import styles from './dashboard.module.css'

const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'

type Status = { plan: string; used: number; limit: number | null; remaining: number | null }

export default function Dashboard() {
  const { getToken } = useAuth()
  const { user } = useUser()
  const [status, setStatus] = useState<Status | null>(null)
  const [loading, setLoading] = useState(true)
  const [err, setErr] = useState('')

  useEffect(() => {
    (async () => {
      try {
        const token = await getToken()
        const res = await fetch(`${API}/status`, { headers: { Authorization: `Bearer ${token}` } })
        if (!res.ok) throw new Error('Could not load status')
        setStatus(await res.json())
      } catch (e: any) {
        setErr(e.message || 'Error')
      } finally {
        setLoading(false)
      }
    })()
  }, [getToken])

  const isPro = status?.plan === 'pro'
  const used = status?.used ?? 0
  const limit = status?.limit ?? 10
  const pct = isPro ? 100 : Math.min(100, (used / (limit || 10)) * 100)

  return (
    <main className={styles.wrap}>
      <a href="/" className={styles.back}>← Back to home</a>

      <header className={styles.header}>
        <div>
          <span className={styles.eyebrow}>Dashboard</span>
          <h1 className={styles.title}>Welcome back, <em>{user?.firstName || 'artist'}</em>.</h1>
        </div>
        <span className={`${styles.planBadge} ${isPro ? styles.planPro : ''}`}>
          {isPro ? '★ Pro' : 'Free plan'}
        </span>
      </header>

      {loading && <div className={styles.loading}>Loading your account…</div>}
      {err && <div className={styles.error}>{err} — is the backend running on :8000?</div>}

      {status && (
        <div className={styles.grid}>
          {/* Usage card */}
          <div className={styles.card}>
            <div className={styles.cardLabel}>Today&apos;s usage</div>
            {isPro ? (
              <>
                <div className={styles.bigNum}>{used}</div>
                <div className={styles.sub}>generations today — <em>unlimited</em> on Pro</div>
              </>
            ) : (
              <>
                <div className={styles.bigNum}>{used}<span className={styles.of}>/ {limit}</span></div>
                <div className={styles.bar}><div className={styles.barFill} style={{ width: `${pct}%` }} /></div>
                <div className={styles.sub}>{status.remaining} generations left today</div>
              </>
            )}
          </div>

          {/* Plan card */}
          <div className={styles.card}>
            <div className={styles.cardLabel}>Your plan</div>
            <div className={styles.planName}>{isPro ? 'Pro — $12/mo' : 'Free'}</div>
            <ul className={styles.feats}>
              {isPro
                ? ['Unlimited generations','Priority speed','Advanced prompts','Email support'].map((f,i)=><li key={i}>{f}</li>)
                : ['10 generations / day','Full code generation','Execute in Blender','Community support'].map((f,i)=><li key={i}>{f}</li>)}
            </ul>
            {!isPro && <a href="/checkout" className={styles.upgrade}>Upgrade to Pro →</a>}
          </div>

          {/* Download card */}
          <div className={`${styles.card} ${styles.cardWide}`}>
            <div className={styles.cardLabel}>Blender addon</div>
            <div className={styles.dlRow}>
              <div>
                <div className={styles.dlTitle}>Savy AI Assistant {isPro ? '— Pro' : ''}</div>
                <div className={styles.sub}>Install in Blender → Preferences → Add-ons → Install from Disk</div>
              </div>
              <a href="/download" className={styles.dlBtn}>Download .zip</a>
            </div>
          </div>
        </div>
      )}
    </main>
  )
}