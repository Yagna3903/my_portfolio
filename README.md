# Yagna Patel, AI Software Engineer

My portfolio: https://yagna3903.github.io/my_portfolio/

It is a static site built with Next.js, React, TypeScript and Tailwind CSS, hosted on GitHub Pages.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build    # writes the finished site to out/
npm run deploy   # builds, then publishes out/ to the gh-pages branch
```

## Change the content

All the words are in `src/content/portfolio.ts`. The page updates itself from that file, so most changes don't touch a component.

| To change | Edit |
| --- | --- |
| Name, title, intro, about, links | `profile` |
| The three facts beside the portrait | `highlights` |
| A job | `jobs`, newest first. Leave out `end` for a current job |
| A personal project | `personalProjects` |
| A small project with just a link | `moreProjects` |
| A client project with its own page | `caseStudies` |
| Skills, certifications, education | `skills`, `certifications`, `education`, `leadership` |
| Client and product names | `names`, near the top |

### Add a personal project

Copy the Sugar Cubed Creations entry in `personalProjects` and change the text. Put a screenshot in `src/assets/`, import it at the top of the file, and use it in `picture` with a description and a background colour.

### Add a client project

1. Draw its diagram in `src/content/systems.ts` and add it to `systems` at the bottom. Boxes are `[x, y, width, height]`, and `flows` lists the steps the diagram plays through. The comment at the top of that file explains the arrows.
2. Copy an entry in `caseStudies`, set `system` to the diagram's name, and choose a `slug`, which becomes the page address.

### Replace the resume

Save it as `public/assets/Yagna_Patel_Resume.pdf`. The download links appear only when that file exists.

## Where things are

| Folder | What it holds |
| --- | --- |
| `src/content` | Words and diagram data |
| `src/components` | Page sections |
| `src/app` | Pages, colours and type |
| `src/assets` | Images used by the page |
| `public` | Files served as they are: the resume and the picture shown when a link is shared |

GitHub Pages serves the site from `/my_portfolio`. That is set in `next.config.ts` for production builds only.
