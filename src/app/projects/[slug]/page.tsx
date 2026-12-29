import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FiArrowRight } from "react-icons/fi";
import { CaseMeta } from "@/components/CaseMeta";
import { ChangeHistory } from "@/components/ChangeHistory";
import { Contact } from "@/components/Contact";
import { Facts } from "@/components/Facts";
import { SiteHeader } from "@/components/SiteHeader";
import { SystemMap } from "@/components/SystemMap";
import { caseStudies, profile } from "@/content/portfolio";
import { social } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => caseStudies.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const study = caseStudies.find((item) => item.slug === slug);
  if (!study) return {};
  const url = `${profile.siteUrl}/projects/${slug}/`;
  const title = `${study.name}: ${study.kind}`;
  return {
    title,
    description: study.summary,
    alternates: { canonical: url },
    openGraph: { type: "article", url, ...social(title, study.summary) },
    twitter: { card: "summary_large_image", ...social(title, study.summary) },
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const index = caseStudies.findIndex((item) => item.slug === slug);
  if (index < 0) notFound();
  const study = caseStudies[index];
  const next = caseStudies[(index + 1) % caseStudies.length];

  return (
    <>
      <SiteHeader tone={study.tone} />
      <main id="main">
        <div className={`tone-${study.tone} overflow-clip pt-[clamp(120px,12vw,188px)] pb-[clamp(72px,9vw,152px)]`}>
          <div className="wrap">
            <h1 className="display text-[clamp(min(13.6vw,3rem),12vw,11.6rem)]">{study.name}</h1>
            <div className="mt-[clamp(28px,3.4vw,52px)] grid gap-x-[48px] gap-y-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <p className="heading text-[clamp(1.4rem,2.2vw,2rem)]">{study.kind}</p>
                <p className="mt-4 max-w-[34em] text-[clamp(1.2rem,1.85vw,1.65rem)] leading-[1.38] text-pretty">{study.summary}</p>
              </div>
              <div className="lg:col-span-4"><CaseMeta study={study} /></div>
            </div>
            <div className="mt-[clamp(56px,7vw,112px)]"><SystemMap system={study.system} name={study.name} /></div>
            <div className="mt-[clamp(40px,5vw,80px)]"><Facts facts={study.facts} /></div>
          </div>
        </div>

        <div className={`tone-paper band ${study.tone === "paper" ? "border-t border-line" : ""}`}>
          <div className="wrap">
            <section className="grid gap-x-[48px] gap-y-6 lg:grid-cols-12">
              <h2 className="display section-title lg:col-span-5">The challenge</h2>
              <p className="text-[clamp(1.25rem,2.1vw,1.9rem)] leading-[1.35] tracking-[-0.012em] text-pretty lg:col-span-7">{study.challenge}</p>
            </section>
            <section className="mt-[clamp(72px,9vw,152px)]">
              <h2 className="display section-title">What I did</h2>
              <ol className="mt-[clamp(32px,4vw,64px)]">
                {study.work.map((item) => (
                  <li key={item.title} className="grid gap-x-[48px] gap-y-3 border-t border-line py-[clamp(28px,3.2vw,48px)] lg:grid-cols-12">
                    <h3 className="heading text-[clamp(min(8vw,1.5rem),2.6vw,2.4rem)] lg:col-span-5">{item.title}</h3>
                    <p className="max-w-[40em] text-[clamp(1.06rem,1.35vw,1.25rem)] text-soft text-pretty lg:col-span-7">{item.text}</p>
                  </li>
                ))}
              </ol>
            </section>
            {study.demo && <div className="mt-[clamp(32px,4vw,64px)]"><ChangeHistory /></div>}
            <p className="mt-[clamp(32px,4vw,64px)] max-w-[44em] text-soft">
              This is client work, so the diagram is simplified and there is no code, client data or screenshots on this page.
            </p>
          </div>
        </div>

        <Link href={`/projects/${next.slug}/`} className={`tone-${next.tone === "cobalt" ? "ink" : next.tone} group block border-t border-line no-underline`}>
          <span className="wrap flex flex-wrap items-end justify-between gap-6 py-[clamp(56px,7vw,112px)]">
            <span>
              <span className="block text-soft">Next project</span>
              <span className="display mt-2 block text-[clamp(min(12.5vw,2.4rem),7vw,6.4rem)] group-hover:underline group-hover:decoration-[0.05em]">{next.name}</span>
            </span>
            <FiArrowRight aria-hidden className="size-[clamp(2rem,5vw,4.5rem)] transition-transform group-hover:translate-x-2" />
          </span>
        </Link>
        <Contact />
      </main>
    </>
  );
}
