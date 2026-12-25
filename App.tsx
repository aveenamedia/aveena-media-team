
import { useState } from 'react'

export default function App() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [logged, setLogged] = useState(false)

  if (!logged) return (
    <main style={{background:'#090909',color:'white',minHeight:'100vh',display:'grid',placeItems:'center',fontFamily:'Arial'}}>
      <div style={{background:'#171717',padding:30,borderRadius:18,width:'80%',maxWidth:380}}>
        <h1>AVEENA <span style={{color:'#d6ad55'}}>MEDIA</span></h1>
        <p>OFFICIAL TEAM PORTAL</p>
        <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} style={input}/>
        <input placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} style={input}/>
        <button style={button} onClick={()=>setLogged(true)}>SOO GAL</button>
      </div>
    </main>
  )

  return (
    <main style={{background:'#090909',color:'white',minHeight:'100vh',padding:20,fontFamily:'Arial'}}>
      <h1>AVEENA <span style={{color:'#d6ad55'}}>MEDIA</span></h1>
      <h2>Maamulka kooxda</h2>
      <section style={panel}>
        <h2>Xubnaha kooxda</h2>
        <p>Maamulka xubnaha iyo shaqaalaha dubbing-ka.</p>
        <button style={button}>Ku dar xubin</button>
      </section>
      <section style={panel}>
        <h2>Shaqooyinka</h2>
        <p>K-Drama · Anime · Cartoon · Movies · Editing</p>
        <button style={button}>Ku dar shaqo</button>
      </section>
      <section style={panel}>
        <h2>Dhibcaha</h2>
        <p>Maamulka dhibcaha xubnaha.</p>
      </section>
      <button style={button} onClick={()=>setLogged(false)}>Ka bax</button>
    </main>
  )
}

const input = {
  display:'block',width:'100%',padding:14,margin:'12px 0',
  background:'#090909',color:'white',border:'1px solid #555',borderRadius:8
} as const

const button = {
  background:'#d6ad55',color:'#090909',padding:13,
  border:0,borderRadius:8,fontWeight:'bold'
} as const

const panel = {
  background:'#171717',padding:20,margin:'18px 0',
  border:'1px solid #594725',borderRadius:12
} as const
