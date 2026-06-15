'use client'
import { useState } from 'react'
import styles from './docs.module.css'

const SECTIONS = [
  { id: 'install',     label: 'Installation' },
  { id: 'connect',     label: 'Connect the server' },
  { id: 'firstprompt', label: 'Your first prompt' },
  { id: 'examples',    label: 'Example prompts' },
  { id: 'pro',         label: 'Free vs Pro' },
  { id: 'trouble',     label: 'Troubleshooting' },
]

function CodeBlock({ children }: { children: string }) {
  const [copied, setCopied] = useState(false)
  return (
    <div className={styles.code}>
      <button
        className={styles.copy}
        onClick={() => { navigator.clipboard.writeText(children); setCopied(true); setTimeout(() => setCopied(false), 1400) }}
      >{copied ? 'Copied ✓' : 'Copy'}</button>
      <pre>{children}</pre>
    </div>
  )
}

export default function Docs() {
  return (
    <main className={styles.wrap}>
      {/* Sidebar */}
      <aside className={styles.sidebar}>
        <a href="/" className={styles.back}>← Back to home</a>
        <div className={styles.navTitle}>Documentation</div>
        <nav className={styles.toc}>
          {SECTIONS.map(s => (
            <a key={s.id} href={`#${s.id}`}>{s.label}</a>
          ))}
        </nav>
      </aside>

      {/* Content */}
      <article className={styles.content}>
        <header className={styles.header}>
          <span className={styles.eyebrow}>Documentation</span>
          <h1 className={styles.title}>Getting started with <em>Savy</em>.</h1>
          <p className={styles.lead}>
            Install the addon, connect it to the Savy server, and start generating Blender Python by typing in plain English.
          </p>
        </header>

        <section id="install" className={styles.section}>
          <h2 className={styles.h2}><span className={styles.num}>01</span> Installation</h2>
          <p>Download the addon <code>.zip</code> from the <a href="/download" className={styles.link}>download page</a>. Then in Blender:</p>
          <ol className={styles.steps}>
            <li>Open <strong>Edit → Preferences → Add-ons</strong></li>
            <li>Click the dropdown arrow, choose <strong>Install from Disk</strong></li>
            <li>Select <code>savy_addon.zip</code></li>
            <li>Tick the checkbox to enable <strong>Savy AI Assistant</strong></li>
          </ol>
          <div className={styles.callout}>
            <strong>Note:</strong> press <kbd>N</kbd> in the 3D viewport to open the side panel — the <em>Savy</em> tab lives there.
          </div>
        </section>

        <section id="connect" className={styles.section}>
          <h2 className={styles.h2}><span className={styles.num}>02</span> Connect the server</h2>
          <p>Savy talks to a local server that runs the AI model. Start it once before using the addon:</p>
          <CodeBlock>{`cd savy-blender/backend
source venv/bin/activate
uvicorn main:app --reload`}</CodeBlock>
          <p>You should see <code>Uvicorn running on http://127.0.0.1:8000</code>. Leave this running while you work in Blender.</p>
        </section>

        <section id="firstprompt" className={styles.section}>
          <h2 className={styles.h2}><span className={styles.num}>03</span> Your first prompt</h2>
          <p>In the Savy panel, type a request and click <strong>Ask Savy</strong>. With <strong>Execute in Blender</strong> ticked, the generated code runs in your scene automatically.</p>
          <div className={styles.promptRow}>
            <span className={styles.promptChip}>create a red cube</span>
            <span className={styles.arrow}>→</span>
            <span className={styles.resultChip}>✓ Code executed</span>
          </div>
        </section>

        <section id="examples" className={styles.section}>
          <h2 className={styles.h2}><span className={styles.num}>04</span> Example prompts</h2>
          <p>Savy handles everything from primitives to full game-dev pipelines. Try these:</p>
          <div className={styles.exGrid}>
            {[
              'Add a blue sphere at location 3, 0, 0',
              'Rig a character spine with 3 bones',
              'Set the render engine to Cycles at 1920×1080',
              'Create a low-poly tree with geometry nodes',
              'Add a sun light pointing down at the scene',
              'Export the selected mesh as FBX for Unreal Engine 5',
            ].map((p, i) => <div key={i} className={styles.exCard}>{p}</div>)}
          </div>
        </section>

        <section id="pro" className={styles.section}>
          <h2 className={styles.h2}><span className={styles.num}>05</span> Free vs Pro</h2>
          <div className={styles.compare}>
            <div className={styles.compareCol}>
              <div className={styles.compareHead}>Free</div>
              <ul><li>10 generations per day</li><li>Full code generation</li><li>Execute in Blender</li><li>Community support</li></ul>
            </div>
            <div className={`${styles.compareCol} ${styles.compareProCol}`}>
              <div className={styles.compareHead}>Pro — $12/mo</div>
              <ul><li>Unlimited generations</li><li>Priority speed</li><li>Advanced game-dev prompts</li><li>Email support</li></ul>
            </div>
          </div>
          <a href="/#pricing" className={styles.link}>See full pricing →</a>
        </section>

        <section id="trouble" className={styles.section}>
          <h2 className={styles.h2}><span className={styles.num}>06</span> Troubleshooting</h2>
          <div className={styles.faq}>
            <details><summary>Status says &quot;Failed — check server&quot;</summary><p>The addon can&apos;t reach the server. Confirm <code>uvicorn</code> is running on port 8000 and that no firewall is blocking localhost.</p></details>
            <details><summary>The object is created but appears grey</summary><p>Materials only show in <strong>Material Preview</strong> mode. Press <kbd>Z</kbd> in the viewport and pick Material Preview.</p></details>
            <details><summary>Module not found when enabling the addon</summary><p>Restart Blender fully after install. If it persists, the addon may have been packaged with server files — re-download the latest <code>.zip</code>.</p></details>
          </div>
        </section>

        <footer className={styles.docFoot}>
          Still stuck? <a href="mailto:MehtabWrn@gmail.com" className={styles.link}>Email support</a> — crafted by <em>~Mehtab Warn</em>.
        </footer>
      </article>
    </main>
  )
}