import styles from './Features.module.css'

const FEATURES = [
  { icon: '⚡', title: 'Executes in Blender directly', desc: 'Generated code runs inside your active Blender session. No copy-pasting. One click.' },
  { icon: '🎮', title: 'Game-dev pipeline ready', desc: 'LOD generation, collision meshes, FBX/GLTF export — tuned for Unity and Unreal Engine 5.' },
  { icon: '🦴', title: 'Rigging & animation', desc: 'Armatures, weight painting, shape keys, NLA editor — hours of work in seconds.' },
  { icon: '🧠', title: 'Remembers your session', desc: 'Savy tracks context so you can refine, iterate, and build on previous steps naturally.' },
  { icon: '🔒', title: 'Runs on your machine', desc: 'Powered by a local model via Ollama. Your scene data never leaves your computer.' },
  { icon: '🎨', title: 'Materials & shaders', desc: 'PBR materials, Principled BSDF, node trees — written correctly, no API hallucinations.' },
]

export default function Features() {
  return (
    <section className={styles.section} id="features">
      <p className={styles.label}>Features</p>
      <h2 className={styles.h2}>Everything a Blender TD needs</h2>
      <p className={styles.sub}>Savy understands the bpy API deeply — production-ready scripts, not surface-level completions.</p>
      <div className={styles.grid}>
        {FEATURES.map((f, i) => (
          <div key={i} className={styles.card}>
            <div className={styles.icon}>{f.icon}</div>
            <h3>{f.title}</h3>
            <p>{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}