import { FiArrowUpRight } from "react-icons/fi";
import { caseStudies, moreProjects, personalProjects } from "@/content/portfolio";
import { CasePreview } from "./CasePreview";
import { ProjectVisual } from "./ProjectVisual";

export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title">
      <div className="tone-paper border-t border-line pt-[clamp(72px,9vw,152px)] pb-[clamp(36px,4.5vw,76px)]">
        <div className="wrap grid gap-x-[48px] gap-y-5 lg:grid-cols-12">
          <h2 id="projects-title" className="display section-title lg:col-span-4">Projects</h2>
          <p className="max-w-[34em] self-end text-[clamp(1.2rem,1.85vw,1.65rem)] leading-[1.38] lg:col-span-8">
            Three client systems I work on at Centrilogic. Each diagram plays by itself, or you can step through it.
          </p>
        </div>
      </div>

      {caseStudies.map((study) => <CasePreview key={study.slug} study={study} />)}

      <div className="tone-paper band">
        <div className="wrap">
          <h3 className="display section-title">Built outside work</h3>
          <div className="mt-[clamp(40px,5vw,80px)] grid gap-[clamp(56px,7vw,112px)]">
            {personalProjects.map((project, i) => (
              <article key={project.name} className="grid grid-cols-1 items-center gap-x-[clamp(32px,5vw,88px)] gap-y-7 lg:grid-cols-12">
                <div className={`lg:col-span-7 ${i % 2 ? "lg:order-2" : ""}`}><ProjectVisual picture={project.picture} /></div>
                <div className="lg:col-span-5">
                  {project.award && <p className="font-semibold text-accent">{project.award}</p>}
                  <h4 className="heading mt-2 text-[clamp(min(9.6vw,1.9rem),3.2vw,3rem)]">{project.name}</h4>
                  <p className="mt-4 text-[1.12rem] text-soft text-pretty">{project.text}</p>
                  <p className="mt-4">{project.stack.join(", ")}</p>
                  <p className="mt-4 flex gap-6">
                    {project.links.map((link) => (
                      <a key={link.href} href={link.href} target="_blank" rel="noreferrer" className="link font-medium">
                        {link.label}<span className="sr-only"> for {project.name}</span> <FiArrowUpRight aria-hidden />
                      </a>
                    ))}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <h3 className="heading mt-[clamp(72px,8vw,128px)] text-[clamp(1.6rem,2.4vw,2.2rem)]">More projects</h3>
          <ul className="mt-6">
            {moreProjects.map((project) => (
              <li key={project.name}>
                <a href={project.href} target="_blank" rel="noreferrer" className="group grid items-baseline gap-x-[48px] gap-y-1 border-t border-line py-5 no-underline lg:grid-cols-12">
                  <strong className="text-[1.15rem] font-semibold group-hover:underline lg:col-span-4">{project.name}</strong>
                  <span className="text-soft lg:col-span-7">{project.text}</span>
                  <FiArrowUpRight aria-hidden className="hidden justify-self-end lg:block" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
