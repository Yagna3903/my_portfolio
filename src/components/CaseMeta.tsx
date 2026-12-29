import type { CaseStudy } from "@/content/portfolio";

export function CaseMeta({ study }: { study: CaseStudy }) {
  const rows = [
    ["Client", study.client.charAt(0).toUpperCase() + study.client.slice(1)],
    ["My role", study.role],
    ["Status", study.status],
    ["Built with", study.stack.join(", ")],
  ];
  return (
    <dl className="grid content-start text-[0.98rem]">
      {rows.map(([term, value]) => (
        <div key={term} className="flex flex-wrap gap-x-4 border-t border-line py-2.5 last:border-b">
          <dt className="basis-[6.5rem] text-soft">{term}</dt>
          <dd className="flex-1 basis-[9rem]">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
