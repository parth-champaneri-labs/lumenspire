import Link from "next/link";
export const offerings=[
 ["Web development","Business websites and web applications built for speed, usability and growth."],
 ["Custom software","Internal tools and applications tailored to your day-to-day workflows."],
 ["Mobile app development","Custom Android and iOS applications designed around your business requirements."],
 ["Business systems","Practical solutions for inventory, billing, CRM and operational workflows."],
 ["AI & automation","Connect applications and reduce repetitive work with purposeful automation."],
 ["Maintenance & support","Improve and maintain existing applications as your business evolves."]
];
export function Intro({label,title,description}:{label:string;title:string;description:string}){
 return <section className="st-intro st-wrap"><span className="st-kicker">{label}</span><h1>{title}</h1><p>{description}</p></section>;
}
export function ServiceList(){return <div className="st-services">{offerings.map(([title,description],i)=><article key={title}><span className="st-index">0{i+1}</span><h3>{title}</h3><p>{description}</p></article>)}</div>}
export function Callout(){return <section className="st-callout"><div className="st-wrap"><div><span className="st-kicker">Let&apos;s get to work</span><h2>What would you like to build?</h2></div><Link className="st-button st-white" href="/contact">Discuss your project <span aria-hidden="true">↗</span></Link></div></section>}
