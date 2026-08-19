"use client";
import { useState } from "react";
import { ArrowUpRight, Mail, MessageSquare, User } from "lucide-react";

export default function ContactForm(){
const [loading,setLoading]=useState(false); const [message,setMessage]=useState("");
async function handleSubmit(event:React.FormEvent<HTMLFormElement>){
event.preventDefault(); setLoading(true); setMessage("");
const form=event.currentTarget; const data=Object.fromEntries(new FormData(form).entries());
try{const response=await fetch("/api/contact",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(data)});
const result=await response.json(); if(!response.ok) throw new Error(result.error||"Unable to send.");
form.reset(); setMessage("Message sent — thank you! I’ll get back to you soon.");
}catch(error){setMessage(error instanceof Error?error.message:"Something went wrong. Please email me directly.");}finally{setLoading(false);}
}
return <form className="contactForm" onSubmit={handleSubmit}>
<div className="formHeading"><span>CONTACT MITHUL</span><h3>Tell me what you&apos;re thinking.</h3></div>
<label><User size={17}/><input name="name" placeholder="Your name" required/></label>
<label><Mail size={17}/><input name="email" type="email" placeholder="Your email address" required/></label>
<label className="textareaLabel"><MessageSquare size={17}/><textarea name="message" placeholder="Your message..." rows={6} required/></label>
<button type="submit" disabled={loading}>{loading?"Sending...":"Send message"}<ArrowUpRight size={18}/></button>
<p className="formMessage">{message}</p>
</form>}