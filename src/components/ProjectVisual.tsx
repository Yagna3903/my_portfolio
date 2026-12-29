import Image from "next/image";
import { FiCheck, FiMic } from "react-icons/fi";
import type { Project } from "@/content/portfolio";
import { LampKeys } from "./LampKeys";
import { WhileVisible } from "./WhileVisible";

// Bar heights for the voice drawing. A fixed pattern, so the server and browser agree.
const voice = Array.from({ length: 64 }, (_, i) => {
  const swell = Math.sin((i / 63) * Math.PI) ** 0.7;
  return Math.round(8 + 92 * swell * Math.abs(Math.sin(i * 0.9) * 0.62 + Math.sin(i * 0.37) * 0.38));
});

const frame = "aspect-[3/2] overflow-hidden rounded-2xl [print-color-adjust:exact]";

export function ProjectVisual({ picture }: Pick<Project, "picture">) {
  if (typeof picture === "object") {
    return (
      <div className={`${frame} relative`} style={{ background: picture.ground }}>
        <Image src={picture.image} alt={picture.alt} className="absolute top-[18%] left-[8%] h-[82%] w-[92%] rounded-tl-xl object-cover object-left-top shadow-[0_20px_60px_#0004]" />
      </div>
    );
  }
  if (picture === "voice") {
    return (
      <WhileVisible className={`${frame} tone-cobalt flex flex-col justify-between p-[7%]`} role="img" aria-label="Drawing of a spoken request to transfer 5,000 dollars, followed by the message: Voice matched.">
        <p className="heading flex items-start gap-[0.6em] text-[clamp(1.1rem,2.1vw,1.9rem)]"><FiMic aria-hidden className="mt-[0.12em] flex-none" /> “Transfer $5,000 to my savings.”</p>
        <div className="flex h-[38%] items-center gap-[0.55%]" aria-hidden>
          {voice.map((height, i) => <i key={i} className="flex-1 rounded-full bg-accent motion-safe:animate-[speak_1.6s_ease-in-out_infinite_alternate]" style={{ height: `${height}%`, animationDelay: `${(i * 137) % 1600}ms` }} />)}
        </div>
        <p className="flex items-center gap-2.5 self-start rounded-md bg-accent px-4 py-2.5 font-semibold text-bg"><FiCheck aria-hidden strokeWidth={3} /> Voice matched</p>
      </WhileVisible>
    );
  }
  return (
    <WhileVisible className={`${frame} tone-ink`} role="img" aria-label="Drawing of four keys that spell LAMP: Linux, Apache, MySQL and PHP.">
      <LampKeys />
    </WhileVisible>
  );
}
