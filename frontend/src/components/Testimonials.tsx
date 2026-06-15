import styles from './Testimonials.module.css'

const TESTIMONIALS = [
  { text: '<strong>Cut my rigging time in half.</strong> I asked Savy to set up a Mixamo-compatible rig and it nailed the bone naming conventions on the first try.', initials: 'AK', name: 'Arjun K.', role: 'Character Artist, indie studio' },
  { text: 'The <strong>UE5 export settings alone are worth it</strong>. I used to spend 20 minutes tweaking FBX options. Now I just ask Savy.', initials: 'ML', name: 'Maria L.', role: 'Technical Artist, game dev' },
  { text: "Finally an AI that <strong>actually understands bpy</strong>. Other tools give me broken code. Savy gives me scripts that run.", initials: 'TN', name: 'Tomas N.', role: 'Blender TD, VFX studio' },
  { text: 'I used it to <strong>generate 40 LOD meshes</strong> for a game level in under 10 minutes. The automation is insane.', initials: 'SR', name: 'Sana R.', role: 'Environment Artist' },
  { text: 'The geometry nodes scripts are <strong>genuinely impressive</strong>. Asked for a procedural building generator and got a working node tree.', initials: 'JP', name: 'Jake P.', role: 'Arch-viz Artist' },
  { text: '<strong>Best $12 I\'ve spent</strong> on a Blender tool. The free tier got me hooked, the pro tier made me a believer.', initials: 'DM', name: 'Diego M.', role: 'Freelance 3D Artist' },
]

export default function Testimonials() {
  return (
    <section className={styles.section} id="testimonials">
      <div className={styles.inner}>
        <p className={styles.label}>Reviews</p>
        <h2 className={styles.h2}>What 3D artists are saying</h2>
        <div className={styles.grid}>
          {TESTIMONIALS.map((t, i) => (
            <div key={i} className={styles.card}>
              <p className={styles.text} dangerouslySetInnerHTML={{ __html: t.text }} />
              <div className={styles.author}>
                <div className={styles.avatar}>{t.initials}</div>
                <div>
                  <div className={styles.name}>{t.name}</div>
                  <div className={styles.role}>{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
