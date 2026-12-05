"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
const links = [["Home","/"],["Services","/services"],["Our Work","/projects"],["About","/about"],["Careers","/careers"]];
export function StudioHeader(){
 const path=usePathname(); const [open,setOpen]=useState(false);
 return <header className="st-header"><div className="st-wrap st-nav"><Link href="/" onClick={()=>setOpen(false)} aria-label="Lumenspire home"><Image src="/brand/lumenspire-navbar.svg" alt="Lumenspire" width={528} height={120} className="st-logo" priority/></Link><button type="button" className="st-toggle" aria-label={open?"Close navigation menu":"Open navigation menu"} aria-expanded={open} aria-controls="studio-nav" onClick={()=>setOpen(!open)}>{open?<X size={24} strokeWidth={1.8} aria-hidden="true"/>:<Menu size={24} strokeWidth={1.8} aria-hidden="true"/>}</button><nav id="studio-nav" aria-label="Main navigation" className={open?"st-links open":"st-links"}>{links.map(([label,href])=><Link key={href} href={href} aria-current={(href==="/"?path===href:path.startsWith(href))?"page":undefined} onClick={()=>setOpen(false)}>{label}</Link>)}<Link className="st-button" href="/contact" onClick={()=>setOpen(false)}>Let&apos;s talk <span aria-hidden="true">↗</span></Link></nav></div></header>;
}
export function StudioFooter(){
 return <footer className="st-footer"><div className="st-wrap st-footer-grid"><div><strong className="st-footer-brand">Lumenspire</strong><p>Software engineering for real business needs.</p></div><nav aria-label="Footer navigation">{links.map(([label,href])=><Link key={href} href={href}>{label}</Link>)}<Link href="/contact">Contact</Link><Link href="/privacy">Privacy policy</Link></nav><div><p>Gujarat, India</p><a href="mailto:hello@lumenspirelabs.com">hello@lumenspirelabs.com</a></div></div><div className="st-wrap st-footer-bottom">© {new Date().getFullYear()} Lumenspire</div></footer>;
}
