import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import type { CaseStudy } from "@/content/portfolio";
import { CaseMeta } from "./CaseMeta";
import { ChangeHistory } from "./ChangeHistory";
import { Facts } from "./Facts";
import { SystemMap } from "./SystemMap";

export function CasePreview({ study }: { study: CaseStudy }) {
  return (
    <article className={`tone-${study.tone} band overflow-clip`} id={study.slug}>
      <div className="wrap">
        <div className="grid gap-x-[48px] gap-y-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h3 className="display text-[clamp(min(13.6vw,3rem),9.2vw,138px)]">{study.name}</h3>
            <p className="mt-6 max-w-[34em] text-[clamp(1.2rem,1.85vw,1.65rem)] leading-[1.38] text-pretty">{study.summary}</p>
          </div>
          <div className="lg:col-span-4 lg:pt-3"><CaseMeta study={study} /></div>
        </div>
        <div className="mt-[clamp(48px,6vw,96px)]"><SystemMap system={study.system} name={study.name} /></div>
        <div className="mt-[clamp(40px,5vw,80px)]"><Facts facts={study.facts} /></div>
        {study.demo && <div className="mt-[clamp(40px,5vw,80px)]"><ChangeHistory /></div>}
        <Link href={`/projects/${study.slug}/`} className="button button-solid mt-[clamp(32px,4vw,56px)]">
          Read the case study<span className="sr-only">: {study.name}</span> <FiArrowRight aria-hidden />
        </Link>
      </div>
    </article>
  );
}
