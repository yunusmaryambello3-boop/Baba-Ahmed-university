import {useState} from 'react'
import {useStore} from '../store/StoreContext.jsx'

export default function PaymentModal({item,amount,onClose}){
 const {pay}=useStore()
 const [method,setMethod]=useState('Card')
 const [card,setCard]=useState('')
 const [name,setName]=useState('')
 const [expiry,setExpiry]=useState('')
 const [cvv,setCvv]=useState('')
 const [ref,setRef]=useState(null)
 const [error,setError]=useState('')

 const submit=(event)=>{
  event.preventDefault()
  if(method==='Card'){
   const digits=card.replace(/\D/g,'')
   if(digits.length<12||digits.length>19){
    setError('Enter a card number with 12 to 19 digits.')
    return
   }
   if(!/^(0[1-9]|1[0-2])\/\d{2}$/.test(expiry)){
    setError('Enter the expiry date as MM/YY.')
    return
   }
   if(!/^\d{3,4}$/.test(cvv)){
    setError('Enter a 3 or 4 digit security code.')
    return
   }
  }
  setError('')
  setRef(pay(item,amount,method))
 }

 return <div className='modal-overlay' onClick={onClose}>
  <div className='modal' role='dialog' aria-modal='true' aria-labelledby='payment-title' onClick={event=>event.stopPropagation()}>
   <button className='modal-close' type='button' aria-label='Close payment form' onClick={onClose}>×</button>
   {ref
    ? <><h2 id='payment-title'>Payment Successful</h2><p>Item: <b>{item}</b><br/>Amount: <b>₦{amount.toLocaleString()}</b><br/>Reference: <b>{ref}</b><br/>Method: {method}<br/>Status: Paid</p><button className='btn' type='button' onClick={onClose}>Done</button></>
    : <><h2 id='payment-title'>Pay - {item}</h2><p>Amount: <b>₦{amount.toLocaleString()}</b></p>
     <form onSubmit={submit}>
      <label htmlFor='payment-method'>Payment Method</label>
      <select id='payment-method' value={method} onChange={event=>{setMethod(event.target.value);setError('')}}>
       <option>Card</option><option>Bank Transfer</option><option>Paystack</option>
      </select>
      {method==='Card'&&<>
       <label htmlFor='payment-card'>Card Number</label>
       <input id='payment-card' inputMode='numeric' autoComplete='cc-number' value={card} onChange={event=>setCard(event.target.value)} placeholder='5399 0000 0000 0000' required/>
       <label htmlFor='payment-name'>Cardholder Name</label>
       <input id='payment-name' autoComplete='cc-name' value={name} onChange={event=>setName(event.target.value)} placeholder='Full name' required/>
       <div className='payment-details'>
        <div><label htmlFor='payment-expiry'>Expiry date</label><input id='payment-expiry' inputMode='numeric' autoComplete='cc-exp' value={expiry} onChange={event=>setExpiry(event.target.value)} placeholder='MM/YY' required/></div>
        <div><label htmlFor='payment-cvv'>Security code</label><input id='payment-cvv' inputMode='numeric' autoComplete='cc-csc' value={cvv} onChange={event=>setCvv(event.target.value)} placeholder='CVV' required/></div>
       </div>
      </>}
      {method==='Bank Transfer'&&<p className='muted'>Transfer to: Baba Ahmad University - 0123456789 (GTBank). Use your Application ID as narration.</p>}
      {error&&<p className='form-error' role='alert'>{error}</p>}
      <div className='form-actions'><button className='btn' type='submit'>Pay ₦{amount.toLocaleString()}</button><button className='btn btn-outline' type='button' onClick={onClose}>Cancel</button></div>
     </form>
    </>}
  </div>
 </div>
}
