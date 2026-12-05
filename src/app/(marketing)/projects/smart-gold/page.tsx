import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FileText, Users, BarChart3, ShieldCheck } from "lucide-react";
import { smartGold as project } from "@/lib/studio-projects";

export const metadata: Metadata = {title:"Smart Gold — Jewellery Billing Software | Lumenspire",description:project.description, alternates: { canonical: "/projects/smart-gold" } };

const features=[
 {title:"Billing & invoices",description:"Create bills, manage invoice records and download documents.",icon:FileText},
 {title:"Customer records",description:"Keep customer information organized for daily shop operations.",icon:Users},
 {title:"Reports & gold rates",description:"Access business reports, PDF documents and gold-rate information in one place.",icon:BarChart3},
 {title:"Staff access",description:"Manage user roles, approvals and permissions for the team.",icon:ShieldCheck}
];

export default function SmartGoldProject(){return <>
 <section className="st-wrap st-intro case-intro">
  <Link className="home-text-link st-case-back" href="/projects">← All projects</Link>
  <h1>{project.name}</h1>
  <p>{project.description}</p>
  <dl className="case-facts">{[["Industry","Jewellery & retail"],["Our role","Design & development"],["Platform","Web app · PWA"],["Access","Private application"]].map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
 </section>
 <section className="st-wrap smart-gold-hero"><figure><Image src={project.image} alt="Original Smart Gold invoice management screen with private information permanently masked" width={project.imageWidth} height={project.imageHeight} priority sizes="(max-width:760px) 100vw, 1280px"/><figcaption>Invoice management. Client branding and business records are hidden.</figcaption></figure></section>
 <section className="st-section st-light"><div className="st-wrap st-split"><div><h2>Built for the jewellery counter.</h2><p>Billing, customer records and reports are part of everyday shop work. Smart Gold brings these tasks together in one application.</p></div><div><h2>Available across devices.</h2><p>The installable progressive web app gives the team a convenient way to access the application on desktop and mobile.</p></div></div></section>
 <section className="st-section smart-gold-features"><div className="st-wrap"><h2>What the application supports</h2><div className="smart-gold-feature-grid">{features.map(({title,description,icon:Icon})=><article key={title}><Icon size={27} strokeWidth={1.6} aria-hidden="true"/><h3>{title}</h3><p>{description}</p></article>)}</div></div></section>
 <section className="st-section st-light"><div className="st-wrap"><div className="home-section-head"><h2>Manage staff access</h2><p>Roles, user approvals and permissions in a dedicated administration area.</p></div><figure className="smart-gold-admin"><Image src="/projects/smart-gold/admin.webp" alt="Original Smart Gold user management dashboard with personal information and client branding permanently masked" width={1440} height={669} sizes="(max-width:760px) 100vw, 1280px"/><figcaption>Actual application screenshot, redacted to protect client and staff information.</figcaption></figure></div></section>
 <section className="st-callout"><div className="st-wrap"><h2>Need a similar solution for your business?</h2><Link className="st-button st-white" href="/contact">Talk to us</Link></div></section>
</>}
