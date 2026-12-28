export const site = {
  name: 'Ernest L. Baker',
  title: 'DevSecOps Engineer',

  siteTitle: 'Ernest Baker | DevSecOps Engineer',
  description:
    'Senior Systems Analyst turned DevSecOps Engineer. Container scanning, SBOMs, secrets detection, and ten years automating utility infrastructure. Army veteran.',

  intro:
    "I'm a DevSecOps Engineer with ten years in systems analysis, network administration, and process automation. I build self-hosted applications and treat security as part of the design: the threat model is written before the code, scanning runs in CI, and logs are written so that tampering shows. I also work on secrets scanning, container hardening, and software supply-chain analysis. I'm an Army veteran, and I'm finishing a cyber security degree at Stetson, where my senior capstone looks at how to detect altered data in launch feeds.",

  contact: {
    email: 'ernestleroybaker@gmail.com',
    location: 'DeLand, FL',
    /** Also hardcoded in the .print-phone rule in styles/global.css. Change both. */
    phone: '719.229.7102',
  },

  lookingForWork: true,

  social: {
    github: 'https://github.com/crow50',
    linkedin: 'https://www.linkedin.com/in/ernestlbaker',
    website: 'https://ernestbaker.me',
  },
} as const;

/** Shown under Projects and repeated in the READMEs. Keep the three in step. */
export const aiUse =
  "AI use. The words in my Parallax paper are my own; Claude was used for ideation, problem review, code review, research support and documentation support, as the capstone poster discloses. DOOM, Plant Dashboard, LibraryAssembler and Rocket Junkie are built with Claude Code, an AI coding agent, under the rules in each repository's AGENTS.md or CLAUDE.md. The project descriptions on this page were drafted with Claude Code from each repository's README and code.";

/** Where the shell lives. Referenced by robots.txt, _headers, and hello.js. */
export const SHELL_PATH = '/dev';
