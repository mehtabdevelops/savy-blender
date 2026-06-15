import styles from './Hero.module.css'

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.tagline}>
        <span className={styles.dot} />
        AI-powered Blender assistant — now in beta
      </div>

      {/* mixed-typography headline */}
      <h1 className={styles.h1}>
        <span className={styles.line1}>Stop writing</span>
        <span className={styles.line2}>
          <em className={styles.serifWord}>bpy</em>
          <span className={styles.byHand}> by hand.</span>
        </span>
      </h1>

      <p className={styles.sub}>
        Type what you want. Savy writes <span className={styles.monoInline}>production-ready</span> Blender
        Python and <em className={styles.subEm}>executes it</em> inside your scene — instantly.
      </p>

      <div className={styles.actions}>
        <a href="#pricing" className={styles.btnPrimary}>Download free addon</a>
        <a href="#demo" className={styles.btnGhost}>See it work →</a>
      </div>

      <div className={styles.proof}>
        <div className={styles.avatars}>
          {['JK','AM','RS','PL','+'].map((a,i) => <span key={i}>{a}</span>)}
        </div>
        <span>Joined by <strong>3,400+</strong> Blender artists</span>
      </div>

      <div className={styles.strip}>
        <div className={styles.stripTrack}>
          {['Blender 4.x','bpy API','Llama 3.3 70B','Game Dev','UE5 Pipeline','Rigging','Geometry Nodes','FBX Export','Materials','Animation',
            'Blender 4.x','bpy API','Llama 3.3 70B','Game Dev','UE5 Pipeline','Rigging','Geometry Nodes','FBX Export','Materials','Animation'].map((t,i) => (
            <span key={i} className={styles.stripItem}>{t}</span>
          ))}
        </div>
      </div>
    </section>
  )
}