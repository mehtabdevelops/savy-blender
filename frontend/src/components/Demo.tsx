import styles from './Demo.module.css'

export default function Demo() {
  return (
    <section className={styles.section} id="demo">
      <div className={styles.label}>See it in action</div>
      <h2 className={styles.h2}>From prompt<br/><em>to Blender scene.</em></h2>

      <div className={styles.window}>
        {/* Top bar */}
        <div className={styles.bar}>
          <span className={styles.dot} style={{background:'#FF5F57'}}/>
          <span className={styles.dot} style={{background:'#FFBD2E'}}/>
          <span className={styles.dot} style={{background:'#28CA41'}}/>
          <span className={styles.barTitle}>Savy AI — Blender Addon</span>
          <span className={styles.connPill}><span className={styles.connDot}/>Connected to Blender</span>
        </div>

        <div className={styles.split}>
          {/* LEFT — chat */}
          <div className={styles.chatPane}>
            <div className={styles.msg}>
              <div className={styles.avU}>You</div>
              <div className={styles.bubble}>Create a game-ready character rig with spine, arms and leg bones</div>
            </div>

            <div className={styles.msg}>
              <div className={styles.avS}>S</div>
              <div className={styles.bubble}>
                {"Here's a complete game-ready armature:"}
                <div className={styles.code}>
                  <div className={styles.codeBar}>
                    <span>rig_setup.py</span>
                    <span className={styles.codeLang}>python</span>
                  </div>
                  <pre className={styles.codeBody}>
<span className={styles.kw}>import</span> bpy{'\n\n'}
<span className={styles.cm}># Add armature and enter edit mode</span>{'\n'}
bpy.ops.object.<span className={styles.fn}>armature_add</span>(){'\n'}
rig = bpy.context.active_object{'\n'}
rig.name = <span className={styles.st}>&quot;GameRig&quot;</span>{'\n'}
bpy.ops.object.<span className={styles.fn}>mode_set</span>(mode=<span className={styles.st}>&apos;EDIT&apos;</span>){'\n\n'}
<span className={styles.cm}># Spine root bone</span>{'\n'}
spine = rig.data.edit_bones[<span className={styles.st}>&quot;Bone&quot;</span>]{'\n'}
spine.name = <span className={styles.st}>&quot;spine_01&quot;</span>{'\n'}
spine.head = (<span className={styles.nm}>0</span>, <span className={styles.nm}>0</span>, <span className={styles.nm}>0.9</span>){'\n'}
spine.tail = (<span className={styles.nm}>0</span>, <span className={styles.nm}>0</span>, <span className={styles.nm}>1.1</span>)
                  </pre>
                </div>
              </div>
            </div>

            <div className={styles.inputRow}>
              <input className={styles.input} placeholder="Ask Savy anything about Blender…" readOnly/>
              <button className={styles.send}>Ask →</button>
            </div>
          </div>

          {/* RIGHT — viewport mock */}
          <div className={styles.viewPane}>
            <div className={styles.viewBar}>
              <span>Blender — Viewport</span>
              <span className={styles.execBadge}>✓ Executed</span>
            </div>
            <div className={styles.viewport}>
              <svg viewBox="0 0 200 220" className={styles.rigSvg}>
                {/* ground grid hint */}
                <line x1="20" y1="200" x2="180" y2="200" className={styles.axis}/>
                <line x1="100" y1="200" x2="100" y2="20" className={styles.axisFaint}/>
                {/* spine */}
                <line x1="100" y1="190" x2="100" y2="120" className={styles.bone}/>
                <line x1="100" y1="120" x2="100" y2="70" className={styles.bone}/>
                {/* arms */}
                <line x1="100" y1="85" x2="55" y2="115" className={styles.bone}/>
                <line x1="100" y1="85" x2="145" y2="115" className={styles.bone}/>
                {/* legs */}
                <line x1="100" y1="190" x2="70" y2="215" className={styles.bone}/>
                <line x1="100" y1="190" x2="130" y2="215" className={styles.bone}/>
                {/* head */}
                <circle cx="100" cy="52" r="14" className={styles.head}/>
                {/* joints */}
                {[[100,190],[100,120],[100,85],[55,115],[145,115],[70,215],[130,215],[100,70]].map((p,i)=>(
                  <circle key={i} cx={p[0]} cy={p[1]} r="5" className={styles.joint}/>
                ))}
              </svg>
              <div className={styles.viewLabel}>GameRig — 8 bones</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}