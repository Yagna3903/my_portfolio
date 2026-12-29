import { FiArrowDown } from "react-icons/fi";
import portrait from "@/assets/portrait.webp";
import portraitSmall from "@/assets/portrait-small.webp";
import { highlights, profile } from "@/content/portfolio";
import { FlowField } from "./FlowField";
import styles from "./Hero.module.css";
import { ResumeLink } from "./ResumeLink";

// Where the head is in the portrait, as fractions of the photo.
const head = { x: 0.466, y: 0.245, rx: 0.3, ry: 0.245 };

export function Hero() {
  return (
    <section className={`${styles.hero} tone-cobalt`} aria-label="Introduction">
      <FlowField around={head} className={styles.flow} />
      <div className={`${styles.frame} wrap`}>
        <h1 className={`${styles.name} display`}>
          <span>{profile.firstName}</span> <span>{profile.lastName}</span>
        </h1>
        <div className={styles.intro} data-quiet>
          <p className="heading text-[clamp(1.35rem,1.9vw,1.85rem)]">
            {profile.title} at {profile.employer}
          </p>
          <p className="mt-1.5 text-soft">{profile.location}</p>
          <p className="mt-4 text-[1.1rem] text-balance">{profile.statement}</p>
          <a className="button button-solid mt-6" href="#projects">
            View projects <FiArrowDown aria-hidden />
          </a>
          <p className="mt-2 flex flex-wrap gap-x-6">
            <ResumeLink />
            <a className="link" href="#contact">Contact</a>
          </p>
        </div>
        <div className={styles.stage}>
          {/* eslint-disable-next-line @next/next/no-img-element -- a static site can't resize images, so both sizes are listed */}
          <img
            src={portrait.src}
            srcSet={`${portraitSmall.src} ${portraitSmall.width}w, ${portrait.src} ${portrait.width}w`}
            sizes="(min-width: 1000px) 45vw, 88vw"
            width={portrait.width}
            height={portrait.height}
            alt={`Portrait of ${profile.firstName} ${profile.lastName}`}
            fetchPriority="high"
            className={styles.portrait}
            data-obstacle
          />
        </div>
        <ul className={styles.facts} data-quiet>
          {highlights.map((fact) => (
            <li key={fact.value} className="border-t border-line pt-3.5">
              <strong className="heading block text-[clamp(1.7rem,2.5vw,2.4rem)]">{fact.value}</strong>
              <span className="mt-1 block text-[0.95rem] leading-snug text-soft">{fact.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
