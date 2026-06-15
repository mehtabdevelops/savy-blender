'use client'
import { useEffect, useRef, useState } from 'react'
import styles from './Widgets.module.css'

const MESSAGES = [
  { user: 'create a red cube', savy: 'Done — red cube added ✓' },
  { user: 'rig a spine armature', savy: '3 bones created ✓' },
  { user: 'export for UE5', savy: 'FBX exported ✓' },
  { user: 'add Cycles render', savy: 'Render engine set ✓' },
]

function ChatWidget() {
  const [msgIdx, setMsgIdx] = useState(0)
  const [typing, setTyping] = useState(true)
  const [userMsg, setUserMsg] = useState(MESSAGES[0].user)
  const [savyMsg, setSavyMsg] = useState('')

  useEffect(() => {
    const timer = setInterval(() => {
      setTyping(true)
      setSavyMsg('')
      const next = (msgIdx + 1) % MESSAGES.length
      setMsgIdx(next)
      setUserMsg(MESSAGES[next].user)
      setTimeout(() => {
        setTyping(false)
        setSavyMsg(MESSAGES[next].savy)
      }, 1600)
    }, 3200)
    setTimeout(() => { setTyping(false); setSavyMsg(MESSAGES[0].savy) }, 1600)
    return () => clearInterval(timer)
  }, [msgIdx])

  return (
    <div className={styles.widget}>
      <div className={styles.label}>Savy AI</div>
      <div className={styles.chatCol}>
        <div className={`${styles.bubble} ${styles.bubbleU}`}>{userMsg}</div>
        <div className={`${styles.bubble} ${styles.bubbleS}`}>
          {typing ? (
            <span className={styles.dots}>
              <span className={styles.dot} />
              <span className={styles.dot} />
              <span className={styles.dot} />
            </span>
          ) : savyMsg}
        </div>
      </div>
    </div>
  )
}

function ArcWidget() {
  const [count, setCount] = useState(0)
  const arcRef = useRef<SVGCircleElement>(null)
  const TOTAL = 289.03
  const TARGET = 7

  useEffect(() => {
    let c = 0
    const timer = setInterval(() => {
      if (c <= TARGET) {
        setCount(c)
        if (arcRef.current) {
          arcRef.current.style.strokeDashoffset = String(TOTAL - (TOTAL * c / 10))
        }
        c++
      } else {
        clearInterval(timer)
      }
    }, 200)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className={styles.widget}>
      <div className={styles.label}>Today</div>
      <div className={styles.arcWrap}>
        <div className={styles.arcInner}>
          <svg width="120" height="120" viewBox="0 0 120 120">
            <circle cx="60" cy="60" r="46" fill="none" stroke="#F0EEE9" strokeWidth="10" />
            <circle
              ref={arcRef}
              cx="60" cy="60" r="46"
              fill="none" stroke="#E85D04" strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={TOTAL}
              strokeDashoffset={TOTAL}
              transform="rotate(-90 60 60)"
              style={{ transition: 'stroke-dashoffset 0.45s ease' }}
            />
          </svg>
          <div className={styles.arcText}>
            <div className={styles.arcNum}>{count}</div>
            <div className={styles.arcSmall}>generations</div>
          </div>
        </div>
        <div className={styles.arcFooter}>of 10 free today</div>
      </div>
    </div>
  )
}

function StatsWidget() {
  const [artists, setArtists] = useState(0)
  const [scripts, setScripts] = useState(0)
  const [time, setTime] = useState(0)

  useEffect(() => {
    function countUp(setter: (v: number) => void, end: number, dur: number) {
      let s = 0
      const step = end / (dur / 16)
      const t = setInterval(() => {
        s = Math.min(s + step, end)
        setter(Math.round(s))
        if (s >= end) clearInterval(t)
      }, 16)
    }
    const delay = setTimeout(() => {
      countUp(setArtists, 3400, 1800)
      countUp(setScripts, 89, 2000)
      countUp(setTime, 73, 1600)
    }, 500)
    return () => clearTimeout(delay)
  }, [])

  return (
    <div className={styles.widget}>
      <div className={styles.label}>Community</div>
      <div className={styles.stat4}>
        <div className={styles.sbox}><div className={styles.snum}>{artists.toLocaleString()}+</div><div className={styles.slbl}>artists</div></div>
        <div className={styles.sbox}><div className={styles.snum}>{scripts}K+</div><div className={styles.slbl}>scripts run</div></div>
        <div className={styles.sbox}><div className={styles.snum}>{time}%</div><div className={styles.slbl}>time saved</div></div>
        <div className={styles.sbox}><div className={styles.snum}>4.9★</div><div className={styles.slbl}>rating</div></div>
      </div>
    </div>
  )
}

const PIPE_STEPS = [
  { icon: '🎙️', label: 'You type' },
  { icon: '🧠', label: 'LLM thinks' },
  { icon: '⚡', label: 'Code runs' },
  { icon: '🎮', label: 'Blender' },
]

function PipelineWidget() {
  const [active, setActive] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setActive(p => (p + 1) % 4), 850)
    return () => clearInterval(t)
  }, [])

  return (
    <div className={styles.widget}>
      <div className={styles.label}>How Savy works</div>
      <div className={styles.pipeRow}>
        {PIPE_STEPS.map((step, i) => (
          <div key={i} className={styles.pipeGroup}>
            <div className={styles.pstep}>
              <div className={`${styles.picon} ${active === i ? styles.piconOn : ''}`}>{step.icon}</div>
              <div className={styles.pdot} style={{ opacity: active === i ? 1 : 0.2 }} />
              <div className={styles.plbl}>{step.label}</div>
            </div>
            {i < PIPE_STEPS.length - 1 && <div className={styles.parr} />}
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Widgets() {
  return (
    <div className={styles.section}>
      <div className={styles.grid}>
        <ChatWidget />
        <ArcWidget />
        <StatsWidget />
        <PipelineWidget />
      </div>
    </div>
  )
}