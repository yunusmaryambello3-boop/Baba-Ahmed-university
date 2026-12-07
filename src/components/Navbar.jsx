import {useState} from 'react'
import {useStore} from '../store/StoreContext.jsx'
export default function Navbar(){
 const {page,setPage,role,setRole}=useStore()
 const [menuOpen,setMenuOpen]=useState(false)
 const links=[['home','Home'],['about','About'],['academics','Academics'],['admissions','Admissions'],['campus','Campus Life'],['news','News & Events'],['contact','Contact']]
 return <><div className="topbar"><div className="container"><span>Plot 12, CBD, Abuja • admissions@ccuabuja.edu.ng</span><span>+234 800 000 0000 • 2026/2027 Admissions Open</span></div></div>
 <header className="navbar"><div className="container"><a className="logo" onClick={()=>{setPage('home');setMenuOpen(false)}}><span className="logo-mark">B</span><span>Baba Ahmad University<small>ABUJA • EST. 2012</small></span></a>
 <nav className={`nav${menuOpen?' mobile-open':''}`} aria-label="Main navigation">{links.map(([k,l])=><button type="button" key={k} className={page===k?'active':''} aria-current={page===k?'page':undefined} onClick={()=>{setPage(k);setMenuOpen(false)}}>{l}</button>)}</nav>
 <button className="nav-toggle" type="button" aria-label={menuOpen?'Close navigation':'Open navigation'} aria-expanded={menuOpen} onClick={()=>setMenuOpen(!menuOpen)}>{menuOpen?'×':'☰'}</button>
 <div style={{display:'flex',gap:8,alignItems:'center'}}><select aria-label="Portal" value={role} onChange={e=>{setRole(e.target.value); if(e.target.value==='applicant')setPage('applicant'); if(e.target.value==='student')setPage('student'); if(e.target.value==='visitor')setPage('home')}} style={{width:140,margin:0}}><option value="visitor">Visitor</option><option value="applicant">Applicant</option><option value="student">Student</option></select><button className="btn btn-gold" onClick={()=>setPage('admissions')}>Apply Now</button></div></div></header></>
}