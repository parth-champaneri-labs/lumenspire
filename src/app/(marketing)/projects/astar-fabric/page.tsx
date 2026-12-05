import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { astarFabric as project } from "@/lib/studio-projects";
export const metadata:Metadata={title:"Astar Fabric — Custom Business Software | Lumenspire",description:project.description, alternates: { canonical: "/projects/astar-fabric" } };
export default function AstarProject(){return <>
<section className="st-wrap st-intro case-intro"><Link className="home-text-link st-case-back" href="/projects">← All projects</Link><h1>{project.name}</h1><p>{project.description}</p><dl className="case-facts">{[["Industry","Fabric wholesale"],["Our role","Design & development"],["Platform","Custom web application"],["Focus","Inventory & purchases"]].map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl></section>
<section className="st-wrap smart-gold-hero"><figure><Image src={project.image} alt="Astar stock inventory screen with sample records" width={1440} height={960} priority sizes="(max-width:760px) 100vw, 1280px"/><figcaption>Stock and inventory interface. Illustrative records, not actual client data.</figcaption></figure></section>
<section className="st-section st-light"><div className="st-wrap st-split"><div><h2>Built around wholesale operations.</h2><p>Fabric businesses need to keep track of products, quantities and incoming goods. Astar brings these everyday tasks into a dedicated workspace.</p></div><div><h2>Key features</h2><p>Fabric and variant records, stock visibility, customer and supplier management, opening stock, goods receipts and purchase workflows.</p></div></div></section>
<section className="st-section"><div className="st-wrap"><h2>Manage incoming purchases</h2><figure className="smart-gold-admin"><Image src="/projects/astar-fabric/purchases.webp" alt="Astar direct purchase interface with illustrative supplier records" width={1440} height={960} sizes="(max-width:760px) 100vw, 1280px"/><figcaption>Actual application interface with sample records to protect client privacy.</figcaption></figure></div></section>
<section className="st-callout"><div className="st-wrap"><h2>Need a similar solution for your business?</h2><Link className="st-button st-white" href="/contact">Talk to us</Link></div></section>
</>}
