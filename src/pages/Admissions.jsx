import {useState} from 'react'
import {useStore} from '../store/StoreContext.jsx'
import PaymentModal from '../components/PaymentModal.jsx'
import {FACULTIES} from '../data/data.js'
export default function Admissions(){
  const {submitApplication,myApplication,setPage}=useStore();
  const [step,setStep]=useState(1);
  const [form,setForm]=useState({name:'',email:'',phone:'',jamb:'',programme:'Computer Science',state:'FCT - Abuja'});
  const [showPay,setShowPay]=useState(false);
  const [submitted,setSubmitted]=useState(null);
  const [error,setError]=useState('');
  const next=()=>{
    if(step===1){
      if(!form.name.trim()||!form.email.trim()||!form.phone.trim()){
        setError('Enter your full name, email address, and phone number to continue.');
        return;
      }
      if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)){
        setError('Enter a valid email address to continue.');
        return;
      }
    }
    if(step===2){
      const jamb=Number(form.jamb);
      if(!form.jamb||!Number.isInteger(jamb)||jamb<0||jamb>400){
        setError('Enter a valid JAMB score between 0 and 400.');
        return;
      }
      if(!form.state.trim()){
        setError('Enter your state of origin to continue.');
        return;
      }
    }
    setError('');
    setStep(s=>Math.min(4,s+1));
  };
  const back=()=>setStep(s=>Math.max(1,s-1));
  const submit=()=>{const app=submitApplication(form);setSubmitted(app);setStep(5)}
  return <section className='section'><div className='container'><h2>Admissions 2026/2027</h2><p className='muted'>Application Fee: ₦25,000 • Requirements: 5 O-Level Credits incl. English & Maths + JAMB • Deadline: Jan 30, 2027</p>
  <div className='grid3' style={{marginTop:16}}><div className='card'><h3>1. Apply Online</h3><p className='muted'>Fill this form, choose programme, upload documents.</p></div><div className='card'><h3>2. Pay & Screening</h3><p className='muted'>Pay ₦25,000, attend screening / Post-UTME.</p></div><div className='card'><h3>3. Get Admission</h3><p className='muted'>Track status, receive letter, pay acceptance fee.</p></div></div>
  <div className='card application-form' style={{marginTop:20}}><div className='form-heading'><h3>{step===5?'Application Submitted':`Online Application Form - Step ${step} of 4`}</h3><button className='form-close' type='button' aria-label='Close application form' onClick={()=>setPage('home')}>×</button></div>
  {step===1&&<><label htmlFor='application-name'>Full Name</label><input id='application-name' autoComplete='name' required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder='e.g. Chiamaka Obi'/><label htmlFor='application-email'>Email</label><input id='application-email' type='email' autoComplete='email' required value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder='you@email.com'/><label htmlFor='application-phone'>Phone</label><input id='application-phone' type='tel' autoComplete='tel' required value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} placeholder='+234...'/></>}
  {step===2&&<><label htmlFor='application-jamb'>JAMB Score</label><input id='application-jamb' type='number' min='0' max='400' step='1' required value={form.jamb} onChange={e=>setForm({...form,jamb:e.target.value})} placeholder='e.g. 268'/><label htmlFor='application-state'>State of Origin</label><input id='application-state' required value={form.state} onChange={e=>setForm({...form,state:e.target.value})}/></>}
  {step===3&&<><label>Choose Programme</label><select value={form.programme} onChange={e=>setForm({...form,programme:e.target.value})}>{FACULTIES.flatMap(f=>f.programmes.map(p=><option key={p.name}>{p.name}</option>))}</select><label>Upload Documents (simulation)</label><input type='file'/><p className='muted'>WAEC Result, JAMB Result, Birth Certificate, Passport Photo</p></>}
  {step===4&&<><p><b>Name:</b> {form.name}<br/><b>Email:</b> {form.email}<br/><b>Programme:</b> {form.programme}<br/><b>JAMB:</b> {form.jamb}</p><p className='muted'>By submitting, you confirm all information is correct.</p></>}
  {step===5&&submitted&&<div><h3 style={{color:'#027A48'}}>✅ Application Submitted!</h3><p>Application ID: <b>{submitted.id}</b><br/>Status: <b>Pending</b><br/>Programme: {submitted.programme}</p><p className='muted'>Next: Pay Application Fee to complete your application.</p><button className='btn btn-gold' onClick={()=>setShowPay(true)}>Pay Application Fee ₦25,000</button></div>}
  {error&&step<5&&<p className='form-error' role='alert'>{error}</p>}
  {step<5&&<div className='form-actions'>{step>1&&<button type='button' className='btn btn-outline' onClick={()=>{setError('');back()}}>Back</button>}{step<4?<button type='button' className='btn' onClick={next}>Continue →</button>:<button type='button' className='btn btn-gold' onClick={submit}>Submit Application</button>}</div>}
  </div>
  {myApplication&&<div className='card' style={{marginTop:16}}><h3>Track Your Application</h3><p>ID: <b>{myApplication.id}</b> • Status: <span className='badge badge-pending'>{myApplication.status}</span> • Programme: {myApplication.programme}</p></div>}
  </div>{showPay&&<PaymentModal item='Application Fee' amount={25000} onClose={()=>setShowPay(false)}/>}</section>
}