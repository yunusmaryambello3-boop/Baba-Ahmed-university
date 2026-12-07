import {useState} from 'react'
import {useStore} from '../store/StoreContext.jsx'
import AdmissionLetter from '../components/AdmissionLetter.jsx'
export default function AdminDashboard(){
  const {applicants,updateApplicant}=useStore();
  const [filter,setFilter]=useState('All');
  const [q,setQ]=useState('');
  const [selected,setSelected]=useState(null);
  const filtered=applicants.filter(a=>(filter==='All'||a.status===filter)&&a.name.toLowerCase().includes(q.toLowerCase()));
  const count=(s)=>applicants.filter(a=>a.status===s).length;
  return <section className='section'><div className='container'><h2>Admin - Admissions Approval System</h2><p className='muted'>Review, approve or reject applications. Approving generates an admission letter.</p>
  <div className='grid4' style={{marginTop:16}}><div className='stat'><b>{applicants.length}</b><div>Total</div></div><div className='stat'><b>{count('Pending')}</b><div>Pending</div></div><div className='stat'><b>{count('Approved')}</b><div>Approved</div></div><div className='stat'><b>{count('Rejected')}</b><div>Rejected</div></div></div>
  <div style={{display:'flex',gap:10,marginTop:16}}><input placeholder='Search applicant...' value={q} onChange={e=>setQ(e.target.value)} style={{maxWidth:320}}/><select value={filter} onChange={e=>setFilter(e.target.value)} style={{maxWidth:200}}><option>All</option><option>Pending</option><option>Under Review</option><option>Approved</option><option>Rejected</option></select></div>
  <div className='card' style={{marginTop:16,padding:0,overflow:'auto'}}><table><thead><tr><th>ID</th><th>Name</th><th>Programme</th><th>JAMB</th><th>Status</th><th>Actions</th></tr></thead><tbody>{filtered.map(a=><tr key={a.id}><td>{a.id}</td><td><b>{a.name}</b><br/><span className='muted'>{a.email}</span></td><td>{a.programme}</td><td>{a.jamb}</td><td><span className={'badge badge-'+(a.status==='Approved'?'approved':a.status==='Rejected'?'rejected':a.status==='Under Review'?'review':'pending')}>{a.status}</span></td><td><div style={{display:'flex',gap:6}}><button className='btn' style={{padding:'7px 12px',background:'#027A48'}} onClick={()=>updateApplicant(a.id,'Approved')}>Approve</button><button className='btn' style={{padding:'7px 12px',background:'#B42318'}} onClick={()=>updateApplicant(a.id,'Rejected')}>Reject</button><button className='btn btn-outline' style={{padding:'7px 12px'}} onClick={()=>setSelected(a)}>View</button></div></td></tr>)}</tbody></table></div></div>
  {selected&&<AdmissionLetter applicant={selected} onClose={()=>setSelected(null)}/>}</section>
}