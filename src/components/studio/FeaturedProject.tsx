import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { studioProjects, type StudioProject } from "@/lib/studio-projects";

export function ProjectPreview({project}:{project:StudioProject}) {
 return <article className="st-case-preview">
  <Link href={`/projects/${project.slug}`} className="st-case-image" aria-label={`View ${project.name} case study`}><Image src={project.image} alt={`Actual ${project.name} website`} width={project.imageWidth} height={project.imageHeight} sizes="(max-width:760px) 100vw, 50vw"/></Link>
  <div className="st-case-copy"><div className="st-case-meta"><span>{project.category}</span><span className={project.status==="Live"?"st-case-live":"st-case-demo"}><i/> {project.status}</span></div><h3>{project.name}</h3><p className="st-case-title">{project.title}</p><p>{project.description}</p><Link className="home-text-link" href={`/projects/${project.slug}`}>View case study <ArrowUpRight size={18} aria-hidden="true"/></Link></div>
 </article>;
}
export function FeaturedProject({limit}: {limit?: number} = {}){return <div className="st-project-list">{studioProjects.slice(0, limit ?? studioProjects.length).map(project=><ProjectPreview key={project.slug} project={project}/>)}</div>}
