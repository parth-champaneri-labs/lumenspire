"use client";
import { useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { businessEmails, enquiryServices, validateEnquiry } from "@/lib/enquiry";

export function ProjectEnquiry() {
  const busy = useRef(false);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy.current) return;
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    if (!validateEnquiry(data)) {
      setStatus("error"); setFeedback("Please enter a valid name, email, service and at least 10 characters about your project. If supplied, use a valid phone number."); return;
    }
    busy.current = true;
    setStatus("sending"); setFeedback("");
    try {
      const response = await fetch("/api/enquiry", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await response.json();
      if (!response.ok) { setStatus("error"); setFeedback(result.message || "Unable to submit. Please try again."); return; }
      form.reset();
      setStatus("success"); setFeedback("Thank you for your enquiry. Our team will review it and get back to you.");
    } catch {
      setStatus("error"); setFeedback("Unable to confirm submission. Please try again or email us directly.");
    } finally { busy.current = false; }
  }
  return <form data-clarity-mask="true" className="st-enquiry" onSubmit={submit} onChange={() => { if (!busy.current) { setStatus("idle"); setFeedback(""); } }}>
    <fieldset disabled={status === "sending"} style={{border:0,padding:0,margin:0,display:"grid",gap:16,minWidth:0}}>
      <label>Your name <input name="name" autoComplete="name" required minLength={2} maxLength={100}/></label>
      <label>Business name (optional)<input name="business" autoComplete="organization" maxLength={150}/></label>
      <label>Email address<input name="email" type="email" autoComplete="email" required maxLength={200}/></label>
      <label>Phone / WhatsApp (optional)<input name="phone" type="tel" autoComplete="tel" maxLength={30} placeholder="+91"/></label>
      <label>What do you need?<select name="service" required defaultValue=""><option value="" disabled>Select a service</option>{enquiryServices.map(service => <option key={service}>{service}</option>)}</select></label>
      <label>Tell us about your project<textarea name="details" rows={5} required minLength={10} maxLength={1500} placeholder="Your requirements, business challenge or idea"/></label>
      <div aria-hidden="true" style={{position:"absolute",left:-10000,width:1,height:1,overflow:"hidden"}}><label>Leave this field empty<input name="website" tabIndex={-1} autoComplete="off"/></label></div>
      <div><button type="submit" className="st-button" disabled={status === "sending"}>{status === "sending" ? "Submitting..." : "Submit enquiry"}</button></div>
      <p className="st-note">By submitting, you agree that we may use your details to reply to your enquiry. See our <Link href="/privacy">privacy policy</Link>. Please don&apos;t include confidential information.</p>
    </fieldset>
    {feedback && <div className="st-enquiry-result"><p role={status === "error" ? "alert" : "status"}>{feedback}</p>{status === "error" && <a href={`mailto:${businessEmails.sales}`}>Email us directly</a>}</div>}
  </form>;
}
