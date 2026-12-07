import {useState} from 'react'
import {FACULTIES,fmt} from '../data/data.js'
import {useStore} from '../store/StoreContext.jsx'
export default function Academics(){
  const {setPage}=useStore();
  const [q,setQ]=useState('');const [level,setLevel]=useState('All');const [fac,setFac]=useState('All');
  const all=FACULTIES.flatMap(f=>f.programmes.map(p=>({...p,faculty:f.name,facultyId:f.id})));
  const filtered=all.filter(p=>(fac==='All'||p.facultyId===fac)&&(level==='All'||p.level===level)&&p.name.toLowerCase().includes(q.toLowerCase()));
  return <section className='section'><div className='container'><h2>Academics & Programmes</h2><p className='muted'>Search and filter real programmes, fees and requirements.</p><div className='filter-row'><input placeholder='Search e.g. Computer Science, Law, Nursing...' value={q} onChange={e=>setQ(e.target.value)}/><select value={level} onChange={e=>setLevel(e.target.value)}><option>All</option><option>Undergraduate</option><option>Postgraduate</option></select><select value={fac} onChange={e=>setFac(e.target.value)}><option value='All'>All Faculties</option>{FACULTIES.map(f=><option key={f.id} value={f.id}>{f.name}</option>)}</select></div>
  <div className='grid3' style={{marginTop:20}}>{filtered.map(p=><div key={p.name} className='card'><span className='badge badge-review'>{p.faculty}</span><h3>{p.name}</h3><p className='muted'>{p.level} • {p.duration}<br/>Tuition: <b style={{color:'#0A1931'}}>{fmt(p.tuition)} / semester</b><br/>Req: {p.req}</p><button className='btn' onClick={()=>setPage('admissions')}>Apply for this →</button></div>)}</div>{filtered.length===0&&<p>No programmes match your search.</p>}</div></section>
}