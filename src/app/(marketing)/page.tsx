import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { alternates: { canonical: "/" } };
import { SoftwareEcosystem } from "@/components/studio/SoftwareEcosystem";
import { ArrowRight, Globe, Layers, Workflow } from "lucide-react";
import { HomeProjectGrid } from "@/components/studio/HomeProjectGrid";

const services=[
 {title:"Web & mobile development",description:"Websites, Android and iOS apps built around your business and your customers.",icon:Globe},
 {title:"Custom business software",description:"Tools designed around your daily work, so you spend less time managing spreadsheets and manual tasks.",icon:Layers},
 {title:"AI & workflow automation",description:"Connect your existing tools and simplify repetitive work with practical automation.",icon:Workflow}
];
export default function Home(){return <div className="studio-home">
 <section className="home-hero-band"><div className="st-wrap home-hero"><div className="home-hero-copy"><p className="home-eyebrow">Custom Software Development Company</p><h1>Software built for the way <span>you work.</span></h1><p>We build websites, business applications and automation that solve everyday problems.</p><div className="st-actions"><Link className="st-button" href="/contact">Start a conversation</Link><Link className="home-text-link" href="/projects">See our work <ArrowRight size={18} aria-hidden="true"/></Link></div><div className="home-hero-foot">Based in Gujarat, India</div></div><SoftwareEcosystem/></div></section>
 <section className="st-section st-light home-services"><div className="st-wrap"><div className="home-section-head"><h2>What we build</h2><Link href="/services" className="home-text-link">All services <ArrowRight size={18} aria-hidden="true"/></Link></div><div className="home-service-grid">{services.map(({title,description,icon:Icon})=><article className="home-service home-simple-service" key={title}><Icon size={32} strokeWidth={1.5} aria-hidden="true"/><h3>{title}</h3><p>{description}</p></article>)}</div></div></section>
 <section className="home-work st-section"><div className="st-wrap"><div className="home-work-intro"><h2>Selected work</h2><p>Real projects across web, mobile, business software and automation.</p></div><HomeProjectGrid/><div className="home-project-footer"><Link className="st-button st-outline" href="/projects">View all projects <ArrowRight size={18} aria-hidden="true"/></Link></div></div></section>
 <section className="st-section st-dark home-working"><div className="st-wrap st-split"><div><h2>Working with us</h2><p>Good projects start with a clear understanding of what you need. We keep the conversation open as the work takes shape.</p></div><div className="home-working-list"><article><h3>Agree on the scope</h3><p>Understand the problem, requirements and priorities before development.</p></article><article><h3>Review the work as it develops</h3><p>Share progress and get feedback before the final handover.</p></article><article><h3>Make the handover clear</h3><p>Discuss deployment, documentation and future support.</p></article></div></div></section>
 <section className="st-section st-light"><div className="st-wrap st-split"><h2>About Lumenspire</h2><div><p>We are a software development company in Gujarat, focused on practical solutions for businesses. We care about clear interfaces, useful features and software that can grow with your needs.</p><Link className="home-text-link home-about-link" href="/about">Get to know us <ArrowRight size={18} aria-hidden="true"/></Link></div></div></section>
 <section className="st-callout"><div className="st-wrap"><h2>Have a project in mind?</h2><Link className="st-button st-white" href="/contact">Tell us about it</Link></div></section>
</div>}
