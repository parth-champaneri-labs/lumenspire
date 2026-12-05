import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { studioProjects } from "@/lib/studio-projects";

export function HomeProjectGrid() {
  return <div className="home-project-grid">
    {studioProjects.slice(0,4).map(project => (
      <article key={project.slug} className="home-project-card">
        <Link className="home-project-link" href={`/projects/${project.slug}`} aria-label={`View ${project.name} case study`}>
          <div className="home-project-art" data-project={project.slug}>
            <Image src={project.image} alt={`${project.name} application interface`} width={project.imageWidth} height={project.imageHeight} sizes="(max-width: 760px) 90vw, (max-width: 1400px) 44vw, 600px"/>
          </div>
          <div className="home-project-info">
            <div className="home-project-copy">
              <span className="home-project-category">{project.category}</span>
              <h3>{project.name}</h3>
              <p>{project.title}</p>
            </div>
            <span className="home-project-arrow" aria-hidden="true"><ArrowUpRight size={22} strokeWidth={1.7}/></span>
          </div>
        </Link>
      </article>
    ))}
  </div>;
}
