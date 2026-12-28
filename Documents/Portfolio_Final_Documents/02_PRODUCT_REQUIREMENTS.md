# 02 — Product Requirements

MUST = required for V1. SHOULD = important if practical. COULD = optional.

## Functional
| ID | Priority | Requirement |
|---|---|---|
| PR-01 | MUST | Home: hero with name, "Still becoming.", short introduction, selected projects, journey preview, clear navigation. |
| PR-02 | MUST | Projects: showcase with description, problem, technical architecture, personal contribution, progress status, screenshots or demos where available. |
| PR-03 | MUST | Journey: present the meaningful parts of Hemant's journey in chronological order. Do not impose a fixed chapter count; include only content approved for public use. |
| PR-04 | MUST | About: background, values, motivations, interests, ambitions. |
| PR-05 | MUST | Include relevant verified leadership, responsibilities, competitions, or activities within the six agreed pages where they fit the approved content. Do not create a separate Experience page. |
| PR-06 | SHOULD | Basketball: athletic development, team leadership, competition history, training; photos/video when available. |
| PR-07 | MUST | Contact: email, GitHub, LinkedIn, other verified links. |
| PR-08 | MUST | Responsive mobile navigation. |
| PR-09 | MUST | Keyboard accessible; reduced-motion support; semantic headings and landmarks. |
| PR-10 | SHOULD | Project detail pages only for projects with real evidence. |

## Content
- CR-01 (MUST): Every claim defensible. Story Vault is the source of truth, used as curated excerpts, not pasted whole.
- CR-02 (MUST): Each project has at least one artifact (screenshot, link, repo, video).
- CR-03 (MUST): Copy sounds like Hemant, not generic AI text.

## Visual (see 05)
- Typography-led, generous space, restrained accents, no SaaS-dashboard look.
- Both a light mode and a dark mode are provided with a visible toggle (Decided, Hemant, 2026-11-18). Which is the default is an implementation choice.

## Performance / SEO
Lightweight first load, optimized images, no blocking decorative assets, unique title and description per page, social preview metadata, favicon, accurate canonical URLs, crawlable routes, and a sitemap and robots.txt suited to the deployed site. Use structured data only when accurate. The recommended agent skill pack includes a dedicated technical SEO skill; see 00_README.md. SEO recommendations do not establish that indexing or rankings have been achieved.

## Exclusions
CMS, database content, login, comments, search, invasive analytics, 3D scene tooling.

## Acceptance
A requirement is done when it works, looks intentional, stays usable on mobile, and passes basic accessibility and performance checks.

## Audiences and V1 response (merged)
| Audience | Needs | V1 response |
|---|---|---|
| Admissions reader | Curiosity, character, progression, evidence | Concise intro, curated journey, selected projects |
| Technical peer or mentor | What was built, how, what was learned | Case studies with role, process, artifacts, limits |
| Internship or research contact | Relevant skills and experience | Verified experience and project evidence |
| Client or collaborator | Reliability, contribution, contact | Confirmed live work, clear ownership, direct contact |
| General visitor | A clear sense of the person | Readable narrative, simple navigation |

## Additional requirements
- Distinguish completed, ongoing, proposed and planned work.
- Only verified external profiles are linked. A resume link only when a current approved file exists.
- "Currently" content only if maintainable. Experience and Basketball only when substantiated.
- Accessibility target: WCAG 2.2 AA. No visitor tracking without a need and disclosure.
- Integrity: every project claim identifies its source and Hemant's contribution. A public product's purpose is not the same as Hemant's work on it. Story Vault material is not publication permission. No unsupported metrics or inflated skill labels.
- Optional (COULD): a subtle narrative thread connecting chapters, after usability and performance are established.
- Launch review needs: required content and routes exist, claims and links checked, mobile and keyboard paths work, image rights and alt text decided, no placeholder presented as fact, production deployment verified.

## Current status (unverified)
Prior discussions mention a React/TypeScript/Vite starter, a SAMRISH client site, a GitHub profile and an earlier Story Vault. These references do not establish that a portfolio is implemented, deployed or tested. The full original Story Vault and repository are unavailable; the partial working file in STORY_VAULT.md is not a substitute for them. Project roster, status, contribution and artifacts remain unresolved until confirmed.
