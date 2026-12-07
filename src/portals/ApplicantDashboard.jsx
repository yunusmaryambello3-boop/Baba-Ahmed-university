import {useState} from 'react'
import {useStore} from '../store/StoreContext.jsx'
import PaymentModal from '../components/PaymentModal.jsx'
import AdmissionLetter from '../components/AdmissionLetter.jsx'
export default function ApplicantDashboard(){
  const {myApplication,applicants}=useStore();
  const app=myApplication||applicants[0];
  const [pay,setPay]=useState(false);
  const [showLetter,setShowLetter]=useState(false);
  return <section className='section'><div className='container'><h2>Applicant Dashboard</h2><p className='muted'>Welcome, {app.name}. Track your admission below.</p><div className='card' style={{marginTop:16}}><h3>Application: {app.id}</h3><p>Programme: <b>{app.programme}</b><br/>JAMB: {app.jamb}<br/>Status: <span className={'badge badge-'+(app.status==='Approved'?'approved':app.status==='Rejected'?'rejected':'pending')}>{app.status}</span></p><div style={{display:'flex',gap:10,marginTop:12}}><button className='btn' onClick={()=>setPay(true)}>Pay Application Fee ₦25,000</button>{app.status==='Approved'&&<button className='btn btn-gold' onClick={()=>setShowLetter(true)}>View Admission Letter</button>}</div></div><div className='card' style={{marginTop:16}}><h3>Timeline</h3><p>✅ Application Submitted<br/>{app.status!=='Pending'?'✅':'⏳'} Under Review<br/>{app.status==='Approved'?'✅ Admission Approved':app.status==='Rejected'?'❌ Application Rejected':'⏳ Awaiting Decision'}</p></div></div>{pay&&<PaymentModal item='Application Fee' amount={25000} onClose={()=>setPay(false)}/>}{showLetter&&<AdmissionLetter applicant={app} onClose={()=>setShowLetter(false)}/>}</section>
}