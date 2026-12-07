export interface Project {
  name: string;
  year: string;
  description: string;
  url?: string;
  github?: string;
  stars?: number;
  tags?: string[];
  tech?: string;
  /** screenshot in /public/apps — projects with one also show on /apps */
  thumbnail?: string;
}

export const projects: Project[] = [
  {
    name: "craftit",
    year: "2026",
    description:
      "a place where your agents build things — ask ChatGPT, Claude or Gemini for an app and craftit hosts it and hands you a link",
    url: "https://craftit.here/",
    tags: ["saas"],
    thumbnail: "/apps/craftit.jpg",
  },
  {
    name: "shopalyzer",
    year: "2026",
    description:
      "a wappalyzer-style spy tool for shopify — see the apps, theme, location and products of any store you land on",
    url: "https://shopalyzer.app/",
    tags: ["chrome-extension"],
    thumbnail: "/apps/shopalyzer.jpg",
  },
  {
    name: "parra",
    year: "2026",
    description:
      "you already have a dictation app — a tiny mac menu bar app that puts claude code / codex speech-to-text in every app",
    url: "https://rabeeh-ta.github.io/parra/",
    tags: ["desktop"],
    thumbnail: "/apps/parra.jpg",
  },
  {
    name: "saltline",
    year: "2026",
    description:
      "a multiplayer browser fps — quick play, private matches with friends, or a solo mission",
    url: "https://cod.rabeeta.xyz/",
    tags: ["game"],
    thumbnail: "/apps/saltline.jpg",
  },
  {
    name: "shuffles",
    year: "2026",
    description:
      "secret ball colors for snooker and pool — 2–6 players on one phone, with a monthly leaderboard",
    url: "https://shuffles.rabeeta.xyz/",
    tags: ["web-app"],
    thumbnail: "/apps/shuffles.jpg",
  },
  {
    name: "replyr",
    year: "2026",
    description: "AI Instagram DM automation for Shopify product conversations",
    url: "https://dmreplyr.app/",
    tags: ["saas"],
    thumbnail: "/apps/replyr.jpg",
  },
  {
    name: "manygit",
    year: "2026",
    description:
      "a lazygit-style terminal UI for a folder full of git repos — see what's ahead, behind, or dirty across all of them at once",
    tech: "go",
    github: "https://github.com/rabeeh-ta/manygit",
    tags: ["cli-app"],
  },
  {
    name: "stock trading app",
    year: "2022",
    description: "a stock trading simulation, DBMS mini project",
    tech: "javascript",
    github: "https://github.com/rabeeh-ta/stock-trading-application-dbms-mini-project",
    tags: ["web-app"],
  },
  {
    name: "dallalstreet extension",
    year: "2021",
    description:
      "chrome extension for quick stock analysis on screener, tickertape, trendlyne, tradingview",
    github: "https://github.com/rabeeh-ta/dallalstreet-extension",
    tags: ["chrome-extension"],
  },
  {
    name: "pace lab",
    year: "2021",
    description: "a site to share code files and VTU CSE lab resources",
    github: "https://github.com/rabeeh-ta/pace-lab",
    tags: ["website"],
  },
  {
    name: "github show off",
    year: "2020",
    description:
      "python CLI script to print 10 letter characters on your github timeline",
    tech: "python",
    github: "https://github.com/rabeeh-ta/the-github-showoff",
    tags: ["cli-app"],
  },
  {
    name: "cjhss notes",
    year: "2019",
    description: "question papers and notes from chemnad jama-ath HSS",
    url: "https://notesforcj.netlify.app",
    github: "https://github.com/rabeeh-ta/CJHSS-notes",
    tags: ["website"],
  },
  {
    name: "kerala syllabus cs practicals",
    year: "2019",
    description: "source codes for every CS practical, kerala syllabus",
    github: "https://github.com/rabeeh-ta/Kerala-Syllabus-CS-practicals",
    tags: ["source-code"],
  },
];
