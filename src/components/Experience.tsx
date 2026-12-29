import { jobs } from "@/content/portfolio";
import { formatRange } from "@/lib/dates";

export function Experience() {
  const [current, ...earlier] = jobs;
  return (
    <section id="experience" className="tone-paper band border-t border-line">
      <div className="wrap">
        <h2 className="display section-title">Experience</h2>

        <article className="mt-[clamp(40px,5vw,80px)]">
          <div className="grid items-end gap-x-[48px] gap-y-3 lg:grid-cols-12">
            <h3 className="lg:col-span-8">
              <span className="display block text-[clamp(min(14vw,2.6rem),7.6vw,7.2rem)] text-accent">{current.company}</span>
            </h3>
            <p className="lg:col-span-4 lg:pb-2">
              <strong className="heading block text-[clamp(1.25rem,1.7vw,1.6rem)]">{current.title}</strong>
              <span className="mt-1 block text-soft">{formatRange(current.start, current.end)}</span>
            </p>
          </div>
          <ul className="mt-[clamp(28px,3.4vw,52px)] grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
            {current.points.map((point) => (
              <li key={point.text} className="border-t-2 border-accent pt-5">
                {point.lead && <strong className="heading block text-[1.35rem]">{point.lead}</strong>}
                <span className="mt-2 block max-w-[36em] text-soft">{point.text}</span>
              </li>
            ))}
          </ul>
        </article>

        <ol className="mt-[clamp(56px,7vw,112px)]">
          {earlier.map((job) => (
            <li key={job.company + job.start} className="grid gap-x-[48px] gap-y-3 border-t border-line py-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <h3 className="heading text-[clamp(1.3rem,1.8vw,1.7rem)]">{job.title}</h3>
                <p className="mt-1.5">{job.company}{job.place && `, ${job.place}`}</p>
                <p className="text-soft">{formatRange(job.start, job.end)}</p>
              </div>
              <ul className="grid list-disc content-start gap-1.5 pl-5 marker:text-accent lg:col-span-7">
                {job.points.map((point) => <li key={point.text}>{point.text}</li>)}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
