import styles from './Footer.module.css'

export default function Footer() {
  return (
    <>
      <section className={styles.cta}>
        <p className={styles.label}>Get started today</p>
        <h2 className={styles.h2}>Ready to build<br/><em>faster in Blender?</em></h2>
        <a href="/download" className={styles.btn}>Download free addon →</a>
      </section>

      <footer className={styles.footer}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <div className={styles.logo}>Savy<span>.</span></div>
            <p className={styles.tagline}>The AI assistant built for Blender developers.</p>
          </div>

          <div className={styles.cols}>
            <div className={styles.col}>
              <span className={styles.colHead}>Product</span>
              <a href="#features">Features</a>
              <a href="#pricing">Pricing</a>
              <a href="/download">Download</a>
              <a href="/docs">Docs</a>
            </div>
            <div className={styles.col}>
              <span className={styles.colHead}>Connect</span>
              <a href="https://github.com/mehtabdevelops" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
              <a href="https://www.linkedin.com/in/mehtab-warn-6568a130a" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
              <a href="mailto:MehtabWrn@gmail.com">Email</a>
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <div className={styles.copy}>© 2026 Savy. All rights reserved.</div>
          <div className={styles.made}>
            Crafted by <a href="https://www.linkedin.com/in/mehtab-warn-6568a130a" target="_blank" rel="noopener noreferrer"><em>~Mehtab Warn</em></a>
          </div>
          <div className={styles.social}>
            <a href="https://github.com/mehtabdevelops" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className={styles.iconBtn}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.7.5.5 5.7.5 12c0 5.1 3.3 9.4 7.9 10.9.6.1.8-.2.8-.5v-2c-3.2.7-3.9-1.4-3.9-1.4-.5-1.3-1.3-1.7-1.3-1.7-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.7 1.3 3.4 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.3c0 .3.2.6.8.5A11.5 11.5 0 0 0 23.5 12C23.5 5.7 18.3.5 12 .5z"/></svg>
            </a>
            <a href="https://www.linkedin.com/in/mehtab-warn-6568a130a" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className={styles.iconBtn}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14zM7.12 20.45H3.55V9h3.57v11.45zM22.22 0H1.77C.8 0 0 .77 0 1.73v20.54C0 23.23.8 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>
            </a>
            <a href="mailto:MehtabWrn@gmail.com" aria-label="Email" className={styles.iconBtn}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m2 6 10 7L22 6"/></svg>
            </a>
          </div>
        </div>
      </footer>
    </>
  )
}