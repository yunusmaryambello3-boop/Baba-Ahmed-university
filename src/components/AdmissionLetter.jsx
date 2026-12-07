export default function AdmissionLetter({applicant,onClose}){
  if(!applicant) return null;
  return <div className='modal-overlay' onClick={onClose}><div className='modal' role='dialog' aria-modal='true' aria-labelledby='admission-letter-title' onClick={event=>event.stopPropagation()}>
    <button className='modal-close' type='button' aria-label='Close admission letter' onClick={onClose}>×</button>
    <div style={{textAlign:'center'}}><h2 id='admission-letter-title' style={{color:'#173b32'}}>BABA AHMAD UNIVERSITY ABUJA</h2><p>Office of the Registrar • Admissions</p><hr/></div>
    <p>Ref: {applicant.id}<br/>Date: {new Date().toLocaleDateString()}</p>
    <p>Dear <b>{applicant.name}</b>,</p>
    <p>Congratulations! You have been offered provisional admission into <b>{applicant.programme}</b> for the 2026/2027 Academic Session.</p>
    <p>Please pay your Acceptance Fee of ₦100,000 within 14 days to confirm your admission and proceed to registration. Your Matric Number will be issued after registration.</p>
    <p>Welcome to Baba Ahmad University.</p>
    <p><b>Registrar</b><br/>Baba Ahmad University Abuja</p>
    <button className='btn' type='button' onClick={onClose}>Close</button>
  </div></div>
}
