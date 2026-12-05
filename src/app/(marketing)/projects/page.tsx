import type { Metadata } from "next";
import { Intro, Callout } from "@/components/studio/Sections";
import { FeaturedProject } from "@/components/studio/FeaturedProject";
export const metadata:Metadata={title:"Our Work | Lumenspire",description:"Explore selected website design and software development projects by Lumenspire.", alternates: { canonical: "/projects" } };
export default function Projects(){return <><Intro label="Our work" title="Selected client projects." description="See how we design websites and software around real business needs."/><section className="st-section st-light"><div className="st-wrap"><FeaturedProject/></div></section><Callout/></>}
