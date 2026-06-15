import styles from './Pricing.module.css'

const FREE = ['10 generations per day','Full bpy code generation','Execute directly in Blender','Conversation memory','Community support']
const PRO  = ['Unlimited generations','Priority response speed','Advanced game-dev prompts','Early access to new features','Email support']

export default function Pricing() {
  return (
    <section className={styles.section} id="pricing">
      <div className={styles.inner}>
        <p className={styles.label}>Pricing</p>
        <h2 className={styles.h2}>Simple, <em>honest</em> pricing.</h2>
        <p className={styles.sub}>Start free. Upgrade when Savy saves you real time.</p>
        <div className={styles.cards}>
          <div className={styles.card}>
            <div className={styles.planRow}>
              <span className={styles.planName}>Free</span>
              <span className={styles.pill}>No card needed</span>
            </div>
            <div className={styles.price}>$0</div>
            <ul className={styles.feats}>{FREE.map((f,i)=><li key={i}>{f}</li>)}</ul>
            <a href="/download" className={`${styles.btn} ${styles.btnFree}`}>Download addon</a>
          </div>
          <div className={`${styles.card} ${styles.pro}`}>
            <div className={styles.planRow}>
              <span className={styles.planName}>Pro</span>
              <span className={`${styles.pill} ${styles.pillPro}`}>Most popular</span>
            </div>
            <div className={styles.price}>$12 <span>/ mo</span></div>
            <ul className={styles.feats}>{PRO.map((f,i)=><li key={i}>{f}</li>)}</ul>
            <a href="/checkout" className={`${styles.btn} ${styles.btnPro}`}>Get Pro →</a>
          </div>
        </div>
      </div>
    </section>
  )
}