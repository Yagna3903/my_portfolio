import { profile } from "@/content/portfolio";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Address of a file in public/, including the folder GitHub Pages serves the site from. */
export const withBase = (path: string) => `${basePath}${path}`;

/** What LinkedIn, Slack and others show when someone shares a link. The picture is public/social-card.jpg. */
export const social = (title: string, description: string) => ({
  title,
  description,
  images: [
    {
      url: `${profile.siteUrl}/social-card.jpg`,
      width: 1200,
      height: 630,
      alt: `Portrait of ${profile.firstName} ${profile.lastName}, ${profile.title} at ${profile.employer}`,
    },
  ],
});

/** The browser's own bar on phones, matched to the top of the home page. */
export const barColor = { light: "#1532e0", dark: "#080c33" };
