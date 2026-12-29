import { FiArrowUpRight } from "react-icons/fi";
import { profile } from "@/content/portfolio";
import { FlowField } from "./FlowField";
import { ResumeLink } from "./ResumeLink";

export function Contact() {
  return (
    <section id="contact" className="tone-cobalt relative isolate overflow-hidden">
      <FlowField around={{ x: 0.5, y: 0.52, rx: 0.6, ry: 0.74 }} className="absolute inset-0 -z-10 h-full w-full" />
      <div className="wrap pt-[clamp(96px,12vw,200px)] pb-8">
        <div className="w-fit" data-obstacle>
          <h2 className="display section-title">Contact</h2>
          <a href={`mailto:${profile.email}`} className="heading mt-[clamp(10px,2vw,32px)] inline-block py-2.5 text-[clamp(min(7vw,1.35rem),5.4vw,5.2rem)] underline decoration-[0.045em] underline-offset-[0.16em] hover:decoration-[0.08em]">
            {profile.email}
          </a>
          <p className="mt-6 flex flex-wrap gap-x-9 gap-y-1 text-[1.15rem]">
            <a className="link" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <FiArrowUpRight aria-hidden /></a>
            <a className="link" href={profile.github} target="_blank" rel="noreferrer">GitHub <FiArrowUpRight aria-hidden /></a>
            <ResumeLink />
          </p>
        </div>
        <footer className="mt-[clamp(96px,12vw,200px)] flex flex-wrap justify-between gap-x-8 gap-y-1 text-soft" data-quiet>
          <span>{profile.firstName} {profile.lastName}, {profile.title}</span>
          <span>{profile.location}</span>
        </footer>
      </div>
    </section>
  );
}
