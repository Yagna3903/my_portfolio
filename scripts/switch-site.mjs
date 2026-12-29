/**
 * Chooses which saved build visitors see, then waits until it is live.
 * Run it with "npm run use-old-site" or "npm run use-new-site".
 */
import { execFileSync } from "node:child_process";

const site = process.argv[2];
const branch = { old: "site-v2", new: "gh-pages" }[site];
const repo = "repos/Yagna3903/my_portfolio";

const gh = (...args) => {
  try {
    return execFileSync("gh", ["api", ...args], { encoding: "utf8" }).trim();
  } catch {
    console.error("\nThis needs the GitHub CLI, signed in to your account. Run: gh auth login");
    process.exit(1);
  }
};

if (!branch) {
  console.error('Say which site to show: "old" or "new".');
  process.exit(1);
}

const wanted = gh(`${repo}/commits/${branch}`, "--jq", ".sha");
gh("-X", "PUT", `${repo}/pages`, "-f", `source[branch]=${branch}`, "-f", "source[path]=/");
// Choosing the branch isn't enough: GitHub rebuilds the site only when asked.
gh("-X", "POST", `${repo}/pages/builds`);

process.stdout.write(`Switching to the ${site} site`);
for (let tries = 0; tries < 60; tries++) {
  await new Promise((resolve) => setTimeout(resolve, 3000));
  process.stdout.write(".");
  const [status, commit] = gh(`${repo}/pages/builds/latest`, "--jq", '.status + " " + .commit').split(" ");
  if (commit !== wanted) continue;
  if (status === "built") {
    console.log(`\nDone. The ${site} site is live: https://yagna3903.github.io/my_portfolio/`);
    process.exit();
  }
  if (status === "errored") break;
}
console.error("\nGitHub has not finished the switch. Run the command again, or check https://www.githubstatus.com");
process.exit(1);
