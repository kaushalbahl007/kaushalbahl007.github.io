import React, { useState, useEffect, useRef } from 'react'
import { createRoot } from 'react-dom/client'
import { AnimatePresence, motion } from 'framer-motion'
import { BrowserRouter, Link, NavLink, Route, Routes, useParams, useLocation } from 'react-router-dom'
import { policies } from './policies'
import './styles.css'

const PLAY = 'https://play.google.com/store/apps/details?id='
const APPSTORE = 'https://apps.apple.com/app/'

const apps = [
  {
    id:'arrow-puzzle', name:'Arrow Puzzle Escape', type:'Game', tag:'Logic puzzle',
    pkg:'com.arrowspuzzle.escape', mark:'↗', color:'#ff9f0a', accent:'gold',
    icon:'/icons/arrow-puzzle.png',
    shots:['/shots/arrow-puzzle-1.jpg','/shots/arrow-puzzle-2.jpg','/shots/arrow-puzzle-3.jpg','/shots/arrow-puzzle-4.jpg'],
    description:'Fifty hand-crafted levels built around a single mechanic: clear directional arrows in exactly the right order to find your way out.',
    features:['50 handcrafted levels','Pure logic, no timers','Plays fully offline'],
    policyUrl:'https://kaushalbahl007.github.io/Privacy-policy-arrow-puzzle/',
  },
  {
    id:'flowpath', name:'Flow Path: Pipe Puzzle Game', type:'Game', tag:'Pipe puzzle',
    pkg:'com.flowpath.game', mark:'✦', color:'#7a9a86', accent:'green',
    icon:'/icons/flowpath.png',
    shots:['/shots/flowpath-1.png','/shots/flowpath-2.jpg','/shots/flowpath-3.jpg','/shots/flowpath-4.jpg'],
    description:'Connect matching colour dots with flowing pipes until every cell on the board fills — a calmer, more meditative take on the classic pipe genre.',
    features:['Relaxed, meditative pacing','Progress stored locally','Plays fully offline'],
    policyUrl:'https://kaushalbahl007.github.io/PATHFLOW-privacy-policy/',
  },
  {
    id:'ludo', name:'Ludo Indian Adition', type:'Game', tag:'Board game',
    pkg:'com.ludoindianedition', mark:'◉', color:'#c97260', accent:'red',
    icon:'/icons/ludo.png',
    shots:['/shots/ludo-1.png','/shots/ludo-2.png','/shots/ludo-3.png','/shots/ludo-4.png'],
    description:'A modern, vibrant take on the beloved Indian classic, built for smooth local multiplayer between two and four players on one device.',
    features:['Local multiplayer for 2–4 players','Classic rules, modern feel','Quick rounds'],
    policyUrl:'https://kaushalbahl007.github.io/privacy-policy/',
  },
  {
    id:'block-burst', name:'Block Burst: Wood Puzzle', type:'Game', tag:'Block puzzle',
    pkg:'com.benzenestudio.block_burst', mark:'▦', color:'#8d95a8', accent:'blue',
    icon:'/icons/block-burst.png',
    shots:['/shots/block-burst-1.png','/shots/block-burst-2.jpg','/shots/block-burst-3.jpg','/shots/block-burst-4.jpg'],
    description:'Place wooden blocks on an 8×8 grid and clear full rows and columns before the board fills up — calm on the surface, sharper the longer you play.',
    features:['Endless 8×8 gameplay','Optional one-time ad removal','Progress stored on device'],
    policyUrl:'https://kaushalbahl007.github.io/block_burst_privacy_policy/',
  },
  {
    id:'marble-ball-sort', name:'Marble Ball Sort: Tube Puzzle', type:'Game', tag:'Colour sorting',
    pkg:'com.tubesort.puzzle', mark:'●', color:'#cf9f57', accent:'gold',
    icon:'/icons/marble-ball-sort.png',
    shots:['/shots/marble-ball-sort-1.jpg','/shots/marble-ball-sort-2.jpg','/shots/marble-ball-sort-3.jpg','/shots/marble-ball-sort-4.jpg'],
    description:'Sort coloured marbles into matching tubes, one careful move at a time — 500 handcrafted levels across eight difficulty tiers.',
    features:['500 handcrafted levels','Eight difficulty tiers','Progress stored on device'],
    policyUrl:'https://kaushalbahl007.github.io/tube_sort_privacy_policy/',
  },
  {
    id:'snake-tangle', name:'Snake Tangle: Snake Game', type:'Game', tag:'Arcade',
    pkg:'com.snaketangle.app', mark:'⌁', color:'#30d158', accent:'green',
    icon:'/icons/snake-tangle.png',
    shots:['/shots/snake-tangle-1.jpg','/shots/snake-tangle-2.jpg','/shots/snake-tangle-3.jpg','/shots/snake-tangle-4.jpg'],
    description:'The classic reflex game, rebuilt with endless mode, challenge levels, time attack and daily challenges — fully offline, no wifi required.',
    features:['Endless, challenge and time attack','Daily challenges','Plays fully offline'],
    policyUrl:'https://kaushalbahl007.github.io/snakeTanglePolicy/',
  },
  {
    id:'docsnap', name:'DocSnap: PDF Scanner & Editor', type:'Utility', tag:'Documents',
    pkg:'com.docsnap.app', mark:'▤', color:'#cf9f57', accent:'gold',
    icon:'/icons/docsnap.png',
    shots:['/shots/docsnap-1.jpg','/shots/docsnap-2.jpg','/shots/docsnap-3.jpg','/shots/docsnap-4.jpg'],
    description:'Scan, sign, merge and edit PDFs entirely on-device — no watermark, no sign-up and no ads.',
    features:['Scan, sign, merge and edit PDFs','On-device OCR with ML Kit','No watermark, no sign-up'],
    policyUrl:'https://kaushalbahl007.github.io/docflow-privacy/',
  },
  {
    id:'jyotish', name:'Jyotish: Janam Kundli & Dasha', type:'Utility', tag:'Astrology',
    pkg:'in.jyotishapp.vedic', mark:'☼', color:'#c97260', accent:'red',
    icon:'/icons/jyotish.png',
    shots:['/shots/jyotish-1.jpg','/shots/jyotish-2.jpg','/shots/jyotish-3.jpg','/shots/jyotish-4.jpg'],
    description:'Birth charts, Vimshottari dashas, Panchang and kundli matching calculated fully offline — no birth details are uploaded to any server.',
    features:['Janam kundli and Vimshottari dasha','Panchang and kundli matching','Calculated fully on-device'],
    policyUrl:'https://kaushalbahl007.github.io/jyotish-privacy/',
  },
  {
    id:'lumina', name:'Lumina Beauty Photo Editor', type:'Utility', tag:'Photo editor',
    store:'both', appId:'6850825242', pkg:'com.studio.photo_editor_app',
    email:'kaushalbahl007@gmail.com',
    mark:'✦', color:'#d68ba7', accent:'red',
    icon:'/icons/lumina.png',
    shots:[
      '/shots/lumina/01_Hero_Edit_With_Light.jpg',
      '/shots/lumina/02_AI_Beauty_Glam.jpg',
      '/shots/lumina/03_Magic_Eraser.jpg',
      '/shots/lumina/04_Neon_Wings.jpg',
      '/shots/lumina/05_Cinema_Bokeh.jpg',
      '/shots/lumina/06_AI_Neural_Cutout.jpg',
      '/shots/lumina/07_Editorial_Collages.jpg',
      '/shots/lumina/08_Color_Splash.jpg',
      '/shots/lumina/09_Body_Ink_Studio.jpg',
      '/shots/lumina/10_Art_Retro_Styles.jpg',
    ],
    description:'A beauty photo editor for filters, cutouts, retouching and portrait adjustments, with photo editing performed on your device.',
    features:['On-device photo editing','No account or cloud photo uploads','Optional export metadata removal'],
  },
  {
    /* iOS-only. `store:'ios'` switches the badge and the id shown under it;
       appId is the numeric App Store id — fill it in once the listing is live. */
    id:'night-atlas', name:'Night Atlas', type:'Game', tag:'Word puzzle',
    store:'ios', appId:'', pkg:'com.benzenestudios.nightatlas',
    mark:'☾', color:'#7fae98', accent:'green',
    icon:'/icons/night-atlas.png',
    shots:['/shots/night-atlas-1.jpg','/shots/night-atlas-2.jpg','/shots/night-atlas-3.jpg','/shots/night-atlas-4.jpg'],
    description:'A word puzzle built for the quiet hours — daily challenges, streaks and a growing atlas of levels, all stored on your own device and never sent anywhere.',
    features:['Daily challenge and streaks','No accounts, no analytics, no servers','Optional premium subscription removes adverts'],
  },
  {
    /* Ships on both stores. `pkg` is the Play package and doubles as the id
       shown on the detail page; `appId` is the numeric App Store id. */
    id:'sudoku-haven', name:'Sudoku Haven', type:'Game', tag:'Number puzzle',
    store:'both', appId:'', pkg:'com.benzenestudio.niner',
    mark:'▦', color:'#4285f4', accent:'blue',
    icon:'/icons/sudoku-haven.png',
    shots:[],
    description:'Classic sudoku with hints that teach rather than spoil — pencil notes, daily streaks and nine difficulty levels, all stored on your own device.',
    features:['Hints that explain the reasoning','Daily challenge and streaks','No forced ads; rewarded video is always optional'],
  },
  {
    /* iOS-only. `store:'ios'` switches the badge and the id shown under it;
       appId is the numeric App Store id — fill it in once the listing is live. */
    id:'quietlog', name:'QuietLog: Decibel & Noise Meter', type:'Utility', tag:'Decibel & noise meter',
    store:'ios', appId:'', pkg:'com.benzenestudio.quietlog',
    email:'kaushalbahl007@gmail.com',
    mark:'∿', color:'#00e5a3', accent:'green',
    icon:'/icons/quietlog.png',
    shots:['/shots/quietlog-1.png','/shots/quietlog-2.png','/shots/quietlog-3.png','/shots/quietlog-4.png','/shots/quietlog-5.png'],
    description:'High-precision decibel and SPL measurements, real-time frequency analysis (RTA), noise audits, and legal dispute documentation — processed 100% locally on-device.',
    features:['100% local on-device SPL & FFT analysis','Acoustic Camera HUD & dispute dossiers','Encrypted local database, zero accounts'],
  },
  {
    id:'shiftpay', name:'ShiftPay: Rota & Overtime', type:'Utility', tag:'Shift planner',
    store:'ios', appId:'', pkg:'com.benzenestudio.shiftpay',
    mark:'◷', color:'#00a67d', accent:'green', icon:'/icons/shiftpay.png',
    shots:[
      '/shots/shiftpay-1.webp','/shots/shiftpay-2.webp','/shots/shiftpay-3.webp','/shots/shiftpay-4.webp',
      '/shots/shiftpay-5.webp','/shots/shiftpay-6.webp','/shots/shiftpay-7.webp','/shots/shiftpay-8.webp',
    ],
    shotAlt:[
      'Shift calendar with color-coded rotations','Estimated earnings and overtime before payday',
      'Timesheet comparing recorded and planned hours','On-device rota scanner for camera, photos and PDFs',
      'Timesheet report ready to export as a PDF','Payslip comparison with optional line items',
      'Annual earnings, hours and mileage summary','Shift calendar in dark mode',
    ],
    description:'Plan your shifts, track overtime and compare estimated earnings with your payslip. Work offline without an account.',
    features:['Scan rotas or add shifts by voice','Apply pay rules and overtime rates','Sync schedules through your private iCloud database'],
    faq:[
      ['Can I move my schedule to another device?', 'Enable iCloud sync on each device using the same iCloud account, or export a backup and import it on the other device.'],
      ['Can I use ShiftPay offline?', 'You can plan shifts and estimate earnings offline. iCloud sync and App Store purchases need an internet connection.'],
    ],
  },
  {
    id:'mileagepro', name:'MileagePro', type:'Utility', tag:'Mileage tracker',
    store:'ios', appId:'', pkg:'com.benzenestudio.mileagepro',
    mark:'↝', color:'#008579', accent:'green', icon:'/icons/mileagepro.png',
    shots:[
      '/shots/mileagepro-01.webp','/shots/mileagepro-02.webp','/shots/mileagepro-03.webp',
      '/shots/mileagepro-04.webp','/shots/mileagepro-05.webp','/shots/mileagepro-06.webp',
      '/shots/mileagepro-07.webp','/shots/mileagepro-08.webp','/shots/mileagepro-09.webp',
      '/shots/mileagepro-10.webp',
    ],
    shotAlt:[
      'MileagePro dashboard with business miles and estimated deductions',
      'Quick Review map with personal, commute and business choices',
      'Tax Audit Center flagging missing receipts and unclassified trips',
      'Report showing mileage, income and expenses',
      'Searchable trip log with distance and purpose',
      'Mileage Guardian checking GPS and odometer gaps',
      'Driver earnings per hour and break-even cost per mile',
      'Getting started with private, offline mileage tracking',
      'Tools for shifts, vehicles, saved places and tracking rules',
      'Expense log with fuel, parking and toll receipts',
    ],
    description:'Track drives automatically, sort business and personal trips with a swipe, and scan receipts offline. Your records stay on your iPhone by default.',
    features:['Check for missed trips and gaps in GPS records','See what you earn per mile and per hour','Preview and export PDF, CSV, ZIP and GPX reports'],
    faq:[
      ['How do I record drives automatically?', 'Enable automatic trip detection in MileagePro and set Location access to Always in iOS Settings so recording can continue with the screen locked.'],
      ['How do I move my records to another device?', 'Create an encrypted .mpbackup file and keep it and your password safe. MileagePro has no server copy of your records.'],
    ],
  },
  {
    id:'cutbench', name:'CutBench: Cut List Planner', type:'Utility', tag:'Woodworking',
    store:'ios', appId:'6853798406', pkg:'com.benzenestudio.cutbench',
    email:'support@benzenestudio.com',
    mark:'C', color:'#194c40', accent:'green', icon:'/icons/cutbench.png',
    shots:Array.from({length:10}, (_,i)=>`/shots/cutbench-${String(i+1).padStart(2,'0')}.webp`),
    shotAlt:[
      'CutBench home screen with recent projects and a wardrobe build in progress',
      'Plywood layout showing six parts, reusable offcuts and scrap',
      'Cut guide with a 900 mm measurement and the saw line highlighted',
      'Printable sheet showing the first two rough cuts for a panel saw',
      '3D wardrobe with open doors and drawers, ready to preview in AR',
      'Cut Studio showing the same plywood layout in 2D and 3D',
      'L-shaped kitchen design with cabinet finishes and hardware costs',
      'Cut list with available plywood sheets and a QR stock label',
      'PDF client quote with materials, tax and total cost',
      'Curved CNC toolpath preview and offline wood species guide',
    ],
    description:'Turn your parts list into a cutting plan for sheets and boards. See which offcuts you can reuse, preview the build in 3D and follow each cut offline on iPhone or iPad.',
    features:['Plan cuts around blade width and grain direction','Preview furniture at full size in AR','Print QR labels and share PDF quotes with clients'],
    faq:[
      ['Can I work offline?', 'Yes. You can plan projects and follow cut guides without an account or internet connection. Apple may need a connection for voice commands, depending on your device and settings.'],
      ['How do I take a plan to the lumber yard?', 'Open the store cut sheet and print or share the PDF. It shows the first rough cuts for the panel saw.'],
      ['How do I back up my projects?', 'Turn on private iCloud sync or save a backup to a folder in Files. If you encrypt a backup, keep the password safe. Benzene Studio cannot recover it.'],
    ],
  },
]

const SUPPORT_EMAIL = 'kaushalbahl007@gmail.com'
/* Links to a published listing — the developer profile URL isn't a stable/known id. */
const PLAY_DEV = PLAY + apps[0].pkg

/* ---------- Motion presets ---------- */
const ease = [0.16, 1, 0.3, 1]
const pageTransition = {
  initial:{ opacity:0, y:12 },
  animate:{ opacity:1, y:0, transition:{ duration:.5, ease } },
  exit:{ opacity:0, y:-8, transition:{ duration:.25, ease:'easeIn' } },
}
/* Scroll reveal via IntersectionObserver.
   The element is made visible on intersect OR on a short mount timeout,
   whichever comes first — so content can never be stranded at opacity 0 if
   the observer never fires (prerender, headless capture, odd viewports). */
function useReveal(){
  const ref = useRef(null)
  const [shown,setShown] = useState(false)
  useEffect(()=>{
    const el = ref.current
    if(!el || shown) return
    let io
    if(typeof IntersectionObserver !== 'undefined'){
      io = new IntersectionObserver(([e])=>{
        if(e.isIntersecting){ setShown(true); io.disconnect() }
      },{ rootMargin:'0px 0px -40px 0px' })
      io.observe(el)
    }
    // Safety net: reveal regardless if the observer hasn't fired.
    const t = setTimeout(()=>setShown(true), 1200)
    return ()=>{ io?.disconnect(); clearTimeout(t) }
  },[shown])
  return [ref, shown]
}

function Rise({delay=0, as:Tag='div', className, children, ...rest}){
  const [ref,shown] = useReveal()
  return (
    <Tag ref={ref}
      className={className}
      style={{
        opacity: shown ? 1 : 0,
        transform: shown ? 'none' : 'translateY(26px)',
        transition:`opacity .7s ${delay}s cubic-bezier(.16,1,.3,1), transform .7s ${delay}s cubic-bezier(.16,1,.3,1)`,
      }}
      {...rest}>
      {children}
    </Tag>
  )
}

const playUrl = (app) => PLAY + app.pkg

/* Real Play Store artwork. The glyph sits underneath as a backdrop so the tile
   still reads correctly while the image decodes (or if it never arrives) —
   we don't swap it out on error, which previously blanked icons whenever the
   CDN rate-limited a burst of requests. */
function AppIcon({app, large=false}){
  return (
    <div className={`app-icon ${large ? 'large' : ''}`} style={{'--accent-c':app.color}}>
      <span aria-hidden="true">{app.mark}</span>
      {app.icon && <img src={app.icon} alt={`${app.name} app icon`} decoding="async"/>}
    </div>
  )
}

/* Official Play triangle, drawn inline so it stays crisp and needs no request. */
const PlayGlyph = () => (
  <svg className="play-glyph" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
    <path fill="#00D3FF" d="M47 18 322 293l-77 77L47 172a35 35 0 0 1-10-25V43c0-10 4-19 10-25z"/>
    <path fill="#00F076" d="M47 18a35 35 0 0 1 36-3l312 172-73 73L47 18z"/>
    <path fill="#FFCE00" d="M395 187c24 13 24 47 0 60l-73 40-73-73 73-73 73 46z"/>
    <path fill="#FF3A44" d="M83 497a35 35 0 0 1-36-3l275-275 73 73-312 205z"/>
  </svg>
)

/* Apple logo, drawn inline to match PlayGlyph (no request, scales crisply). */
const AppleGlyph = () => (
  <svg className="play-glyph" viewBox="0 0 384 512" aria-hidden="true" focusable="false">
    <path fill="currentColor" d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9m-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3"/>
  </svg>
)

/* Which stores an app is on. `store` may be 'ios', 'play' (the default) or
   'both'; an app on both gets a badge each. */
const storesFor = (app) =>
  app.store === 'both' ? ['ios','play'] : [app.store === 'ios' ? 'ios' : 'play']

/* Without a numeric App Store id yet, point at the store's search for the app
   name rather than a URL that would 404. */
const storeUrl = (app, kind) =>
  kind === 'ios'
    ? (app.appId ? `${APPSTORE}id${app.appId}` : `https://apps.apple.com/search?term=${encodeURIComponent(app.name)}`)
    : playUrl(app)

const StoreButton = ({app, kind}) => {
  const ios = kind === 'ios'
  return (
    <a className={`store-button ${ios ? 'apple' : ''}`} href={storeUrl(app, kind)}
       target="_blank" rel="noopener noreferrer"
       aria-label={`Get ${app.name} on the ${ios ? 'App Store' : 'Google Play'}`}>
      {ios ? <AppleGlyph/> : <PlayGlyph/>}
      <span><small>{ios ? 'Download on the' : 'Get it on'}</small><strong>{ios ? 'App Store' : 'Google Play'}</strong></span>
    </a>
  )
}

/* One badge per store the app ships on. */
const StoreButtons = ({app}) =>
  storesFor(app).map(kind => <StoreButton app={app} kind={kind} key={kind}/>)

/* ---------- Theme ---------- */
function useTheme(){
  const [theme,setTheme] = useState(() => {
    const saved = typeof localStorage !== 'undefined' && localStorage.getItem('bz-theme')
    if(saved) return saved
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  })
  useEffect(()=>{
    document.documentElement.setAttribute('data-theme', theme)
    document.querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', theme === 'dark' ? '#000000' : '#fbfbfd')
    try{ localStorage.setItem('bz-theme', theme) }catch{}
  },[theme])
  return [theme, ()=>setTheme(t => t === 'dark' ? 'light' : 'dark')]
}

/* Reading-progress bar under the header. Uses a CSS scroll-driven animation
   where supported and falls back to a passive scroll listener elsewhere. */
function ScrollProgress(){
  const ref = useRef(null)
  useEffect(()=>{
    if(CSS?.supports?.('animation-timeline: scroll()')) return  // CSS handles it
    const el = ref.current
    if(!el) return
    let raf = 0
    const update = () => {
      raf = 0
      const h = document.documentElement
      const max = h.scrollHeight - h.clientHeight
      el.style.transform = `scaleX(${max > 0 ? h.scrollTop / max : 0})`
    }
    const onScroll = () => { if(!raf) raf = requestAnimationFrame(update) }
    update()
    addEventListener('scroll', onScroll, { passive:true })
    addEventListener('resize', onScroll, { passive:true })
    return ()=>{ removeEventListener('scroll', onScroll); removeEventListener('resize', onScroll); cancelAnimationFrame(raf) }
  },[])
  return <div className="scroll-progress" ref={ref}/>
}

function ScrollToTop(){
  const { pathname } = useLocation()
  useEffect(()=>{ window.scrollTo({ top:0, behavior:'instant' in window ? 'instant' : 'auto' }) },[pathname])
  return null
}

/* ---------- Chrome ---------- */
function Header(){
  const [open,setOpen] = useState(false)
  const [theme,toggleTheme] = useTheme()
  const { pathname } = useLocation()
  const links = [['/apps','Apps'],['/games','Games'],['/utilities','Utilities'],['/support','Support'],['/privacy','Privacy']]
  useEffect(()=>{ setOpen(false) },[pathname])
  return (
    <header>
      <Link className="brand" to="/">
        <span className="brand-mark">B</span><span>BENZENE<br/>STUDIO</span>
      </Link>
      <nav className={open?'open':''}>
        {links.map(([to,label]) => <NavLink key={to} to={to}>{label}</NavLink>)}
        <Link className="nav-contact" to="/contact">Contact <b>↗</b></Link>
      </nav>
      <div style={{display:'flex',alignItems:'center'}}>
        <button className="theme-toggle" onClick={toggleTheme}
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}>
          {theme === 'dark' ? '☀' : '☾'}
        </button>
        <button className={`menu ${open?'open':''}`} onClick={()=>setOpen(!open)}
          aria-label="Toggle menu" aria-expanded={open}><span/><span/></button>
      </div>
    </header>
  )
}

function Footer(){
  return (
    <footer>
      <div className="footer-brand">
        <Link className="brand" to="/"><span className="brand-mark">B</span><span>BENZENE<br/>STUDIO</span></Link>
        <p>Small apps. Good games.<br/>Built with care.</p>
      </div>
      <div><h5>Explore</h5><Link to="/apps">All apps</Link><Link to="/games">Games</Link><Link to="/utilities">Utilities</Link><Link to="/about">About</Link></div>
      <div><h5>Help</h5><Link to="/support">Support</Link><Link to="/privacy">Privacy center</Link><Link to="/terms">Terms of use</Link><Link to="/delete-data">Data deletion</Link></div>
      <div><h5>Connect</h5><a href={`mailto:${SUPPORT_EMAIL}`}>Email us</a><a href={PLAY_DEV} target="_blank" rel="noopener noreferrer">Google Play</a><Link to="/contact">Contact</Link></div>
      <small className="copyright">© 2026 Kaushal Kumar · Benzene Studio</small>
    </footer>
  )
}

function PageIntro({eyebrow,title,body}){
  return (
    <section className="page-intro">
      <motion.p className="eyebrow" initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{duration:.5,ease}}>{eyebrow}</motion.p>
      <motion.h1 initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:.7,delay:.06,ease}}>{title}</motion.h1>
      {body && <motion.p initial={{opacity:0}} animate={{opacity:1}} transition={{duration:.6,delay:.18,ease}}>{body}</motion.p>}
    </section>
  )
}

function AppCard({app, index=0}){
  return (
    <Rise delay={Math.min(index,6)*.05}>
      <Link to={`/apps/${app.id}`} className="app-card">
        <AppIcon app={app}/>
        <div>
          <span className="card-type">{app.type} · {app.tag}</span>
          <h3>{app.name}</h3>
          <p>{app.description}</p>
        </div>
        <b className="arrow">↗</b>
      </Link>
    </Rise>
  )
}

/* ---------- Pages ---------- */
const pad = (n) => String(n).padStart(2,'0')


function Home(){
  const featured = [apps[0], apps[4], apps[6]]
  const games = apps.filter(a=>a.type==='Game').length
  const utils = apps.filter(a=>a.type==='Utility').length
  return (
    <>
      <section className="hero">
        <div className="glow glow-one"/><div className="glow glow-two"/>
        <motion.p className="eyebrow" initial={{opacity:0,y:14}} animate={{opacity:1,y:0}} transition={{duration:.6,ease}}>Independent app studio</motion.p>
        <motion.h1 initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{duration:.85,delay:.08,ease}}>
          Small apps.<br/><em>Good games.</em><br/>Built with care.
        </motion.h1>
        <motion.p className="hero-copy" initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{duration:.75,delay:.24,ease}}>
          Puzzle games, useful tools and privacy-conscious apps, thoughtfully made by one independent developer.
        </motion.p>
        <motion.div className="hero-actions" initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{duration:.75,delay:.36,ease}}>
          <Link className="button primary" to="/apps">Explore apps <b>↓</b></Link>
          <a className="button ghost" href="#all-apps">Browse all {apps.length} <b>↘</b></a>
        </motion.div>
      </section>
      <div className="hero-rule"/>

      <section className="stats">
        {[[apps.length,'Apps'],[games,'Games'],[utils,'Utilities'],[1,'Developer']].map(([num,label],i)=>
          <Rise delay={i*.07} key={label}><b>{pad(num)}</b><span>{label}</span></Rise>
        )}
      </section>

      <section id="featured" className="section">
        <Rise className="section-top" >
          <div>
            <p className="eyebrow">A few favorites</p>
            <h2>Built to be<br/><em>enjoyed.</em></h2>
          </div>
          <Link to="/apps" className="text-link">View all apps <b>→</b></Link>
        </Rise>
        <div className="featured-grid">
          {featured.map((app,index)=>
            <Rise as="article" delay={index*.1} className={`featured-card ${app.accent}`} key={app.id} >
              <div className="card-halo"/>
              <AppIcon app={app} large/>
              <span className="card-type">{app.type}</span>
              <h3>{app.name}</h3>
              <p>{app.description}</p>
              <div><StoreButtons app={app}/><Link to={`/apps/${app.id}`} className="mini-link">Details ↗</Link></div>
            </Rise>
          )}
        </div>
      </section>

      {/* Every app, right on the home page — no navigation needed to find one. */}
      <section id="all-apps" className="section catalog">
        <Rise className="section-top">
          <div>
            <p className="eyebrow">The whole catalog</p>
            <h2>All {apps.length} apps,<br/><em>one tap away.</em></h2>
          </div>
        </Rise>

        {['Game','Utility'].map(kind=>{
          const list = apps.filter(a=>a.type===kind)
          return (
            <div key={kind} className="catalog-group">
              <Rise className="catalog-label">
                <h3>{kind==='Game' ? 'Games' : 'Utilities'}</h3>
                <span>{list.length}</span>
              </Rise>
              <div className="mini-grid">
                {list.map((app,i)=>
                  <Rise key={app.id} delay={Math.min(i,5)*.05} className="mini-card">
                    {/* Card links to details; the Play badge is a sibling so the
                        two anchors never nest (invalid HTML). */}
                    <Link to={`/apps/${app.id}`} className="mini-card-main">
                      <AppIcon app={app}/>
                      <div className="mini-card-text">
                        <strong>{app.name}</strong>
                        <span>{app.tag}</span>
                      </div>
                    </Link>
                    {/* The compact tile shows a single badge: the app's first
                        store, so a dual-store app doesn't crowd the row. */}
                    {(() => {
                      const kind = storesFor(app)[0]
                      return (
                        <a className={`mini-get ${kind==='ios' ? 'apple' : ''}`}
                           href={storeUrl(app, kind)}
                           target="_blank" rel="noopener noreferrer"
                           aria-label={`Get ${app.name} on the ${kind==='ios' ? 'App Store' : 'Google Play'}`}>
                          {kind==='ios' ? <AppleGlyph/> : <PlayGlyph/>}
                        </a>
                      )
                    })()}
                  </Rise>
                )}
              </div>
            </div>
          )
        })}
      </section>

      <Rise as="section" className="statement" >
        <p className="eyebrow">Our approach</p>
        <h2>Less noise.<br/><em>More delight.</em></h2>
        <p>We make focused products that feel good to use—without the clutter, accounts or complexity you don’t need.</p>
        <Link className="text-link" to="/about">About Benzene Studio <b>→</b></Link>
      </Rise>

      <Rise as="section" className="privacy-banner" >
        <span className="privacy-seal">✦</span>
        <div>
          <p className="eyebrow">Privacy, plainly</p>
          <h2>Your data deserves<br/>a little respect.</h2>
        </div>
        <p>Every app has a clear, app-specific privacy policy. No guesswork. No legal fog.</p>
        <Link className="button light" to="/privacy">Privacy center <b>→</b></Link>
      </Rise>
    </>
  )
}

function AppListing({filter}){
  const shown = filter ? apps.filter(a=>a.type===filter) : apps
  return (
    <>
      <PageIntro
        eyebrow={filter ? `${filter} collection` : 'The full collection'}
        title={filter==='Game' ? 'Good games, no fuss.' : filter==='Utility' ? 'Useful by design.' : 'Apps with a point.'}
        body={filter==='Game' ? 'Small, satisfying games for a quick break or a longer unwind.'
          : filter==='Utility' ? 'Focused tools that get out of your way.'
          : `${apps.length} focused products, all built with the same care.`}/>
      <section className="app-grid">
        {shown.map((a,i)=><AppCard app={a} index={i} key={a.id}/>)}
      </section>
    </>
  )
}

function AppPage(){
  const { id } = useParams()
  const app = apps.find(a=>a.id===id) || apps[0]
  return (
    <>
      <section className={`app-hero ${app.accent}`}>
        <div className="app-hero-glow" style={{'--accent-c':app.color}}/>
        <motion.div initial={{opacity:0,scale:.85,rotate:-8}} animate={{opacity:1,scale:1,rotate:0}} transition={{duration:.8,ease}}>
          <AppIcon app={app} large/>
        </motion.div>
        <motion.div initial={{opacity:0,y:22}} animate={{opacity:1,y:0}} transition={{duration:.75,delay:.12,ease}}>
          <p className="eyebrow">{app.type} · {app.tag}</p>
          <h1>{app.name}</h1>
          <p>{app.description}</p>
          <div className="hero-row">
            <StoreButtons app={app}/>
            <span className="pkg">{app.pkg}</span>
          </div>
        </motion.div>
      </section>

      <section className="detail-grid">
        <Rise >
          <p className="eyebrow">Made with intention</p>
          <h2>Simple to start.<br/><em>Hard to put down.</em></h2>
        </Rise>
        <Rise as="ul" delay={.1} >
          {app.features.map(f=><li key={f}><span>✦</span>{f}</li>)}
        </Rise>
      </section>

      {/* Hidden until artwork exists — an empty strip reads as a broken page. */}
      {(app.shots?.length ?? 0) > 0 && <section className="screens">
        <Rise >
          <p className="eyebrow">A closer look</p>
          <h2>Made to feel right.</h2>
        </Rise>
        <div className="screen-row" role="region" aria-label={`${app.name} screenshots`} tabIndex={0}>
          {app.shots.map((src,n)=>
            <Rise delay={Math.min(n,3)*.1} className="phone-screen" key={src}>
              <img src={src} alt={app.shotAlt?.[n] ?? `${app.name} screenshot ${n+1}`} loading="lazy" decoding="async"/>
            </Rise>
          )}
        </div>
      </section>}

      <section className="app-links">
        <Rise >
          <span>Privacy</span>
          <h3>Clear and specific.</h3>
          <p>Read how this app handles information.</p>
          <Link to={`/privacy/${app.id}`}>Read privacy policy →</Link>
        </Rise>
        <Rise delay={.1} >
          <span>Support</span>
          <h3>Need a hand?</h3>
          <p>Questions, feedback, or a bug to report.</p>
          <Link to={`/support/${app.id}`}>Get support →</Link>
        </Rise>
      </section>
    </>
  )
}

function Support({privacy=false}){
  const { id } = useParams()
  const app = id && apps.find(a=>a.id===id)
  const policy = app ? policies[app.id] : null

  if(app) return (
    <>
      <PageIntro
        eyebrow={privacy ? 'Privacy policy' : 'Support'}
        title={`${app.name}.`}
        body={privacy ? `The full privacy policy for ${app.name}, last updated ${policy.updated}.` : `Here’s how we can help with ${app.name}.`}/>
      {/* Animate on mount, not on scroll: this block sits in the initial viewport,
          and legal copy must never depend on an observer firing to become visible. */}
      <motion.section className="legal"
        initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:.6,delay:.15,ease}}>
        {privacy ? <>
          <div className="policy-meta">
            <div><span>App</span><strong>{app.name}</strong></div>
            <div><span>Package</span><strong>{app.pkg}</strong></div>
            <div><span>Last updated</span><strong>{policy.updated}</strong></div>
          </div>
          {/* Rendered verbatim from the published policy — see src/policies.js */}
          {policy.sections.map((sec,si)=>{
            const blocks = []
            let list = null
            sec.body.forEach(([kind,text,link],bi)=>{
              if(kind === 'li'){
                if(!list){ list = []; blocks.push({t:'ul', items:list}) }
                list.push(<li key={bi}>{text}{link && <> <a href={link.href}>{link.label}</a>.</>}</li>)
              } else if(kind === 'lab'){
                list = null
                blocks.push({t:'p', node:<h4 className="policy-sub" key={bi}>{text}</h4>})
              } else {
                list = null
                blocks.push({t:'p', node:<p key={bi}>{text}</p>})
              }
            })
            return (
              <React.Fragment key={si}>
                {(si > 0 || sec.h !== 'Privacy Policy') && <h3>{sec.h}</h3>}
                {blocks.map((b,i)=> b.t === 'ul'
                  ? <ul className="policy-list" key={i}>{b.items}</ul>
                  : b.node)}
              </React.Fragment>
            )
          })}
          {!policy.includesContact && <>
            <h3>Contact</h3>
            <p>
              For privacy questions or data-deletion requests relating to {app.name}, email{' '}
              <a href={`mailto:${app.email || SUPPORT_EMAIL}`}>{app.email || SUPPORT_EMAIL}</a>.
            </p>
          </>}
          {app.policyUrl && <p className="policy-source">
            <a href={app.policyUrl} target="_blank" rel="noopener noreferrer">View the original published policy ↗</a>
          </p>}
        </> : <>
          <h2>Common questions</h2>
          <div className="faq">
            <details open><summary>How do I report a problem?<b>+</b></summary><p>Email us with the app name, your device model, and a brief description of what happened.</p></details>
            {app.faq ? app.faq.map(([question,answer])=>
              <details key={question}><summary>{question}<b>+</b></summary><p>{answer}</p></details>
            ) : <>
            <details><summary>Can I restore my progress?<b>+</b></summary><p>Progress in {app.name} is stored locally on your device, so it does not transfer between devices and is removed if you uninstall the app.</p></details>
            <details><summary>Does the app require internet access?<b>+</b></summary><p>Most Benzene Studio games play fully offline. A connection is only needed to serve ads or download updates.</p></details>
            </>}
          </div>
          <p className="support-email">Still need help? <a href={`mailto:${app.email || SUPPORT_EMAIL}`}>{app.email || SUPPORT_EMAIL} ↗</a></p>
          <p className="policy-source"><Link to={`/privacy/${app.id}`}>Read the {app.name} privacy policy →</Link></p>
        </>}
      </motion.section>
    </>
  )

  return (
    <>
      <PageIntro
        eyebrow={privacy ? 'Privacy center' : 'Support center'}
        title={privacy ? 'Privacy, in plain sight.' : 'How can we help?'}
        body={privacy ? 'Every app has its own policy, published in full here. Choose an app to read it.' : 'Choose an app to find answers or get in touch.'}/>
      <section className="choice-grid">
        {apps.map((a,i)=>
          <Rise key={a.id} delay={Math.min(i,6)*.05}>
            <Link to={`/${privacy?'privacy':'support'}/${a.id}`}>
              <AppIcon app={a}/><span>{a.name}</span><b>→</b>
            </Link>
          </Rise>
        )}
      </section>
    </>
  )
}

function SimplePage({type}){
  const content = {
    about:['About Benzene Studio','Built by one developer.','Kaushal Kumar is a frontend engineer, app developer and game developer creating small, focused applications. The goal is not to build everything. It is to build something useful, make it feel good, and keep it simple.'],
    contact:['Contact','Let’s talk.','Questions, bug reports, business enquiries, feedback, or app support—we’d love to hear from you.'],
    terms:['Terms of use','The simple version.','By using Benzene Studio apps or this website, you agree to use them lawfully and responsibly. Apps, artwork and content are protected by applicable intellectual-property laws. Features and services may change over time.'],
    delete:['Data deletion','Your data, your control.','Most Benzene Studio apps store data locally on your device. To remove it, open Android Settings → Apps → choose the app → Storage → Clear data. If you have questions about a particular app, contact us.'],
  }[type]
  return (
    <>
      <PageIntro eyebrow={content[0]} title={content[1]} body={content[2]}/>
      <motion.section className="simple-content"
        initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:.6,delay:.15,ease}}>
        {type==='contact' && <>
          <a className="big-email" href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL} ↗</a>
          <p>We typically respond to support emails as soon as we can.</p>
        </>}
        {type==='about' && <div className="quote">“The best products make one thing feel effortless.”</div>}
        {type==='terms' && <>
          <h2>Using our apps</h2>
          <p>Our apps are provided as-is, with no guarantee of uninterrupted availability. Purchases, advertising and third-party services are governed by their respective providers and store policies.</p>
          <h2>Questions</h2>
          <p>Contact <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a> with questions about these terms.</p>
        </>}
        {type==='delete' && <a className="button primary" href={`mailto:${SUPPORT_EMAIL}`}>Contact support <b>→</b></a>}
      </motion.section>
    </>
  )
}

/* ---------- Shell ---------- */
function AnimatedRoutes(){
  const location = useLocation()
  return (
    <AnimatePresence mode="wait">
      <motion.div key={location.pathname} {...pageTransition}>
        <Routes location={location}>
          <Route path="/" element={<Home/>}/>
          <Route path="/apps" element={<AppListing/>}/>
          <Route path="/games" element={<AppListing filter="Game"/>}/>
          <Route path="/utilities" element={<AppListing filter="Utility"/>}/>
          <Route path="/apps/:id" element={<AppPage/>}/>
          <Route path="/support" element={<Support/>}/>
          <Route path="/support/:id" element={<Support/>}/>
          <Route path="/privacy" element={<Support privacy/>}/>
          <Route path="/privacy/:id" element={<Support privacy/>}/>
          <Route path="/about" element={<SimplePage type="about"/>}/>
          <Route path="/contact" element={<SimplePage type="contact"/>}/>
          <Route path="/terms" element={<SimplePage type="terms"/>}/>
          <Route path="/delete-data" element={<SimplePage type="delete"/>}/>
        </Routes>
      </motion.div>
    </AnimatePresence>
  )
}

function App(){
  return (
    <BrowserRouter>
      <ScrollToTop/>
      <Header/>
      <ScrollProgress/>
      <main><AnimatedRoutes/></main>
      <Footer/>
    </BrowserRouter>
  )
}

createRoot(document.getElementById('root')).render(<App/>)
