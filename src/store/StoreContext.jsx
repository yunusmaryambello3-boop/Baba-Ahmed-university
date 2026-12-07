import React,{createContext,useContext,useState} from 'react'
import {INITIAL_APPLICANTS} from '../data/data.js'
const Ctx=createContext(null)
export const useStore=()=>useContext(Ctx)
export function StoreProvider({children}){
 const [role,setRole]=useState('visitor')
 const [page,setPage]=useState('home')
 const [applicants,setApplicants]=useState(INITIAL_APPLICANTS)
 const [myApplication,setMyApplication]=useState(null)
 const [toast,setToast]=useState('')
 const [payments,setPayments]=useState([{id:'PAY-001',item:'Application Fee',amount:25000,date:'2026-11-02',ref:'BAU-PAY-8812',status:'Paid'}])
 const [balance,setBalance]=useState(650000)
 const [selectedCourses,setSelectedCourses]=useState([])
 const [crfStatus,setCrfStatus]=useState('Not Submitted')
 const [matric,setMatric]=useState('BAU/2024/CSC/0142')
 const showToast=(m)=>{setToast(m);setTimeout(()=>setToast(''),3500)}
 const totalUnits=selectedCourses.reduce((s,c)=>s+c.units,0)
 const pay=(item,amount,method)=>{const ref='BAU-PAY-'+Math.floor(1000+Math.random()*9000);setPayments(p=>[{id:ref,item,amount,date:new Date().toISOString().slice(0,10),ref,status:'Paid'},...p]);if(item.includes('Tuition'))setBalance(b=>Math.max(0,b-amount));showToast(`Payment successful - ${item} - Ref ${ref}`);return ref}
 const submitApplication=(data)=>{const id='BAU/2026/'+Math.floor(2000+Math.random()*8000);const app={id,...data,status:'Pending',date:new Date().toISOString().slice(0,10),jamb:data.jamb||0};setMyApplication(app);setApplicants(a=>[app,...a]);showToast('Application submitted: '+id);return app}
 const updateApplicant=(id,status)=>{setApplicants(a=>a.map(x=>x.id===id?{...x,status}:x));showToast(`Applicant ${id} -> ${status}`)}
 const submitCRF=()=>{if(totalUnits<15){showToast('Minimum 15 units required');return}if(totalUnits>24){showToast('Maximum 24 units allowed');return}setCrfStatus('Submitted - Pending Advisor Approval');showToast('CRF submitted successfully')}
 return <Ctx.Provider value={{role,setRole,page,setPage,applicants,myApplication,payments,balance,pay,submitApplication,updateApplicant,toast,showToast,selectedCourses,setSelectedCourses,totalUnits,crfStatus,setCrfStatus,submitCRF,matric,setMatric}}>{children}</Ctx.Provider>
}