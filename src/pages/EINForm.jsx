import { useLocation } from 'react-router-dom'
import React,{useState} from 'react'
export default function EINForm(){
  const [status,setStatus]=useState(null)
  async function submit(e){
    e.preventDefault()
    const form=new FormData(e.target)
    const res=await fetch('/api/send-ein',{method:'POST',body:form})
    if(!res.ok){ setStatus('Failed to submit'); return; }
    // then create Stripe Checkout session
    const params=new URLSearchParams(window.location.search);
    const entity=params.get('entity')||'LLC';
    const state=params.get('state')||'New York';
    const cs=await fetch('/api/create-checkout-session',{method:'POST', body:new URLSearchParams({entity,state})});
    if(!cs.ok){ setStatus('Failed to start checkout'); return; }
    const data=await cs.json();
    if(data.url){ window.location.href = data.url; }
    else if(data.id && window.Stripe){
      const stripe = Stripe('pk_test_xxx'); // placeholder if Stripe.js is present
      await stripe.redirectToCheckout({ sessionId: data.id });
    } else {
      setStatus('Checkout session missing URL');
    }
  }
  return <div className="max-w-xl mx-auto px-6 py-12">
    <h1 className="text-2xl font-bold">Request EIN (Free)</h1>
    <p className="text-gray-600 mt-1">We’ll file your EIN at no additional charge.</p>
    <form onSubmit={submit} className="mt-6 grid gap-3">
      <label className="block"><span className="text-sm">Responsible Party Full Name</span><input required name="rp_name" className="w-full border rounded p-2"/></label>
      <label className="block"><span className="text-sm">SSN / ITIN</span><input required name="ssn" className="w-full border rounded p-2"/></label>
      <label className="block"><span className="text-sm">Business Legal Name</span><input required name="legal_name" className="w-full border rounded p-2"/></label>
      <label className="block"><span className="text-sm">Alternative Name</span><input name="alt_name" className="w-full border rounded p-2"/></label>
      <label className="block"><span className="text-sm">Business Address</span><input required name="address" className="w-full border rounded p-2"/></label>
      <label className="block"><span className="text-sm">Phone</span><input required name="phone" className="w-full border rounded p-2"/></label>
      <label className="block"><span className="text-sm">Entity Type</span>
        <select name="entity" className="w-full border rounded p-2">
          <option>LLC</option><option>C‑Corp</option><option>S‑Corp</option><option>Partnership</option>
        </select></label>
      <label className="block"><span className="text-sm">Number of Members / Shareholders</span><input required name="members" type="number" min="1" className="w-full border rounded p-2"/></label>
      <button className="bg-brand-teal text-brand-navy font-semibold px-6 py-3 rounded-xl">Submit EIN Request</button>
    </form>
    {status && <div className="mt-3">{status}</div>}
  </div>
}