import Image from "next/image";
import { FiArrowUpRight } from "react-icons/fi";
import { certifications } from "@/content/portfolio";

export function Certifications() {
  return (
    <section id="certifications" className="tone-paper band border-t border-line">
      <div className="wrap">
        <h2 className="display section-title">Certifications</h2>
        <ul className="mt-[clamp(32px,4vw,64px)] grid grid-cols-[repeat(auto-fit,minmax(min(100%,max(7.75rem,34%)),1fr))] gap-x-6 gap-y-12 lg:grid-cols-4 lg:gap-x-10">
          {certifications.map((item) => (
            <li key={item.name}>
              <a href={item.href} target="_blank" rel="noreferrer" className="group block no-underline">
                <Image src={item.badge} alt="" className="w-[clamp(104px,11vw,164px)]" />
                <strong className="heading mt-6 block text-[clamp(1.05rem,1.45vw,1.35rem)]">{item.name}</strong>
                <span className="mt-1.5 block text-soft">{item.issuer}, {item.date}</span>
                <span className="link group-hover:decoration-2">Verify <FiArrowUpRight aria-hidden /></span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
