import { useEffect, useRef, useState } from 'react'

function Flourish() {
  return <svg className="flourish" viewBox="0 0 260 58" fill="currentColor" aria-hidden="true">
    {[0,1].map(i=><g key={i} transform={i?'translate(260 0) scale(-1 1)':''}>
      <path d="M1 33l68-.8v1.6zM71 33l4-3 4 3-4 3zM81 33q15-3 32 6-21-5-32-6M110 34q-13-1-18-14 14 2 18 14M108 39q-12 10-20 4 9-6 20-4"/>
      <circle cx="85" cy="26" r="1.7"/><circle cx="104" cy="20" r="1.4"/>
    </g>)}
    <path d="M123 19l-3-10 7 4 3-9 3 9 7-4-3 10c19 6 11 33-7 33s-26-27-7-33Z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
    <path d="M126 23q-12 6-6 17-2-9 6-17"/>
    {[[132,28],[127,33],[137,33],[132,38],[127,43],[137,43],[142,38]].map(([x,y])=><ellipse key={`${x}-${y}`} cx={x} cy={y} rx="1.7" ry="2.1"/>)}
  </svg>
}

function Fruits(){
  return <div aria-hidden="true" className="pointer-events-none">
    <svg className="fruit melon" viewBox="0 0 100 100">
      <defs><radialGradient id="g" cx="30%" cy="25%" r="80%"><stop stopColor="#68944a"/><stop offset="1" stopColor="#143c27"/></radialGradient></defs>
      <ellipse cx="50" cy="50" rx="47" ry="40" fill="url(#g)"/>
      {[-40,-23,0,23,40].map(n=><path key={n} d={`M50 11 C${50+n*1.5-9} 17 ${50+n*1.5-9} 83 50 89 C${50+n*1.5+5} 70 ${50+n*1.5+5} 30 50 11`} fill="#b3ca61" opacity=".7"/>)}
      <path d="M50 13Q48 2 58 4" fill="none" stroke="#7a833c" strokeWidth="4"/>
    </svg>
    <svg className="fruit wedge" viewBox="0 0 100 66">
      <path d="M1 5a49 53 0 0 0 98 0" fill="#2e743e"/><path d="M6 5a44 46 0 0 0 88 0" fill="#f0e6ad"/><path d="M10 5a40 41 0 0 0 80 0" fill="#eb4144"/>
      {[20,32,44,56,68,80,34,50,66].map((x,i)=><path key={i} d="M0 0q-4 7 0 7t0-7" transform={`translate(${x} ${i<6?11:25}) rotate(${(50-x)*1.3})`} fill="#351e19"/>)}
    </svg>
    <svg className="fruit pom" viewBox="0 0 100 106">
      <defs><radialGradient id="r" cx="30%" cy="24%" r="78%"><stop stopColor="#ff6950"/><stop offset=".55" stopColor="#c5192d"/><stop offset="1" stopColor="#730e20"/></radialGradient></defs>
      <path d="M48 30Q15 34 9 6q30 0 39 24M52 29Q64 4 96 13 81 37 52 29" fill="#548042"/>
      <path d="M42 22 34 5l12 6L51 0l5 12 12-7-9 17c54 6 43 79-5 80C-3 107-9 29 42 22" fill="url(#r)"/><path d="M38 31Q14 39 19 59q5-17 19-28" fill="#fff" opacity=".5"/>
    </svg>
  </div>
}

function App() {
  const [ready,setReady]=useState(false)
  const [inside,setInside]=useState(false)
  const [full,setFull]=useState(false)
  const photo=useRef<HTMLImageElement>(null)
  useEffect(()=>{
    let active=true
    const loaded=document.readyState==='complete'?Promise.resolve():new Promise(resolve=>window.addEventListener('load',resolve,{once:true}))
    Promise.allSettled([loaded,photo.current?.decode(),document.fonts.ready,new Promise(r=>setTimeout(r,750))]).then(()=>{if(active)setReady(true)})
    const sync=()=>setFull(!!document.fullscreenElement)
    document.addEventListener('fullscreenchange',sync)
    return ()=>{active=false;document.removeEventListener('fullscreenchange',sync)}
  },[])
  function change(next:boolean){
    setInside(next)
    window.scrollTo(0,0)
    requestAnimationFrame(()=>document.querySelector('h1')?.focus({preventScroll:true}))
  }
  const screenLabel=full?'خروج از تمام‌صفحه':'نمایش تمام‌صفحه'
  return <main className={`relative isolate flex justify-center text-center ${inside?'greeting':'intro'}`}>
    <div className="backdrop" aria-hidden="true"><img ref={photo} src="./yalda.jpg" alt=""/><div className="table-photo"/></div>
    {document.fullscreenEnabled && <button className="round left-5 top-5" title={screenLabel} aria-label={screenLabel} onClick={()=>{(full?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>setFull(!!document.fullscreenElement))}}>
      <svg viewBox="0 0 24 24"><path d={full?'M3 8h5V3m8 0v5h5M3 16h5v5m8 0v-5h5':'M3 9V4h5m8 0h5v5M3 15v5h5m8 0h5v-5'}/></svg>
    </button>}
    {inside?<>
      <button className="round right-5 top-5" aria-label="بازگشت به آغاز" title="بازگشت به آغاز" onClick={()=>change(false)}><svg viewBox="0 0 24 24"><path d="M4 12h16m-7-7 7 7-7 7"/></svg></button>
      <section className="glass message" key="message">
        <Fruits/>
        <h1 tabIndex={-1}>به نام گرمای مهر و روشنایی دل‌ها</h1>
        <p>امشب، در بلندترین شب سال، کنار هم جمع شده‌ایم تا گرمای باهم‌بودن را جشن بگیریم.</p>
        <p>یلدا بهانه‌ای است برای خندیدن، خاطره ساختن، شنیدن صدای مهربانی و قدر دانستن لحظه‌هایی که در کنار یکدیگر می‌گذرانیم.</p>
        <p>امیدواریم زمستان پیش رو برای همه‌مان سرشار از سلامتی، آرامش، شادی و روزهای روشن باشد.</p>
        <strong>یلدایتان مبارک؛ دورهمی‌مان گرم و دل‌هایمان همیشه روشن!</strong>
      </section>
    </>:<section key="welcome" className="glass welcome">
      <Flourish/>
      <h1 tabIndex={-1}>یلدا مبارک</h1>
      <button className="push-btn" onClick={()=>change(true)}>ورود به دورهمی یلدا<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H4m7-7-7 7 7 7"/></svg></button>
    </section>}
    <div className={`loading ${ready?'done':''}`} aria-hidden={ready}><div role="status" aria-label="در حال بارگذاری" className="ld-bars"><i/><i/><i/><i/><i/></div></div>
  </main>
}
export default App
