"use client";
import { useState } from "react";
import { ArrowRight, Globe, ShoppingCart, Users, Monitor, Database, Smartphone, Workflow, FileText, Zap, Check } from "lucide-react";
const scenarios = [
  { name: "Websites", icon: Globe, title: "Turn visitors into customers", nodes: [{label:"Visitors",icon:Users},{label:"Your website",icon:Globe},{label:"Enquiries",icon:ShoppingCart}], summary:"A clear website connects people to your business." },
  { name: "Business software", icon: Monitor, title: "Keep your business connected", nodes: [{label:"Your team",icon:Users},{label:"One system",icon:Database},{label:"Every device",icon:Smartphone}], summary:"Bring your data and everyday tasks into one place." },
  { name: "Automation", icon: Workflow, title: "Make repetitive work easier", nodes: [{label:"New request",icon:FileText},{label:"Workflow",icon:Zap},{label:"Task complete",icon:Check}], summary:"Connect your tools and reduce manual steps." }
];
export function SolutionVisual(){
  const [selected,setSelected]=useState(1);
  const active=scenarios[selected];
  return <div className="home-visual">
    <div className="home-visual-top"><span><span className="home-status-dot"/> BUILT AROUND YOU</span><span>0{selected+1} / 03</span></div>
    <div className="home-visual-body" aria-live="polite">
      <p className="home-visual-label">A practical example</p><h2>{active.title}</h2>
      <div className="home-node-flow" key={active.name}>
        {active.nodes.map(({label,icon:Icon},i)=><div className="home-node-step" key={label}><div className={i===1?"home-node home-node-main":"home-node"}><Icon size={27} strokeWidth={1.5} aria-hidden="true"/><span>{label}</span></div>{i<2&&<ArrowRight size={20} className="home-node-arrow" aria-hidden="true"/>}</div>)}
      </div>
      <p className="home-visual-summary">{active.summary}</p>
    </div>
    <div className="home-visual-tabs" role="group" aria-label="Explore example solutions">{scenarios.map(({name,icon:Icon},i)=><button type="button" key={name} aria-pressed={selected===i} onClick={()=>setSelected(i)}><Icon size={17} aria-hidden="true"/><span>{name}</span></button>)}</div>
  </div>;
}
