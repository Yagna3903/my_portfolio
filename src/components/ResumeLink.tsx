import { existsSync } from "node:fs";
import { join } from "node:path";
import { FiDownload } from "react-icons/fi";
import { profile } from "@/content/portfolio";
import { withBase } from "@/lib/site";

/** Shows only when the resume file is in public/, so the site never links to a missing file. */
export function ResumeLink() {
  if (!existsSync(join(process.cwd(), "public", profile.resume))) return null;
  return (
    <a className="link" href={withBase(profile.resume)} download>
      <FiDownload aria-hidden /> Download resume
    </a>
  );
}
