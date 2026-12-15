# Content Guide

This guide is for anyone, person or AI tool, who reads this repository to reuse its content, for example to generate a CV. It explains where each piece of content lives and what each field means.

All content is plain JavaScript data or JSX text. There is no CMS or database.

## Source of truth

| Content | File | Notes |
|---|---|---|
| Name, headline, location and contact links | `src/data/profile.js` | `profile` (name, title "Software Engineer · AI and XR", location) and `contactLinks` (LinkedIn, GitHub, email). |
| About Me | `src/components/about/AboutMe.jsx` | `lead`: the short lines in the left column. `sections`: the right column, each `{ title, text }`, where `text` is one paragraph or a list of paragraphs. `**double asterisks**` mark highlighted words. Shown on the Home page. |
| Search descriptions | `src/data/seo.js` | Short descriptions used by search engines and link previews. |
| Work experience | `src/data/experience.js` → `experienceData` | One entry per company, with one or more roles. `logo` is a square image in `src/images/logos/`. A role can have `certificate: { name, url }` (a Google Drive file link), such as an internship certificate. |
| Education | `src/data/experience.js` → `educationData` | Degree, grade, thesis, linked projects, `logo` and `type` ("Full-time", shown as a grey label with the dates). |
| Spoken languages | `src/data/experience.js` → `languagesData` | Name and a plain-word `label` (Fluent, Intermediate · B1, Basic). Optional `certificate: { name, url }` (a Google Drive file link). Don't name a mother tongue. |
| Skills | `src/data/skills.js` → `skillsData` | Grouped skill categories. Ignore the `icon` fields. |
| Project list | `src/data/projects.js` | One card per project, in display order. |
| Project details | `src/data/projectsData/*-data.js` | One file per project, registered in `src/data/projectsDatas.js`. |

Nothing else in `src/data` holds personal content. Images live in `src/images`.

The build (`npm run build`) also pre-renders every page into static HTML and writes `sitemap.xml` (`scripts/prerender.js`). The built pages in `build/` hold the same content as the files above.

## Experience (`experienceData`)

- `company`, `website`, `location`: the employer.
- `roles[]`: one entry per position at that company.
  - `title`, `type` ("Full-time" or "Part-time", shown as a grey label), `start`, `end`.
  - Dates use `'Mon YYYY'`. `end: null` means the role is current.
  - `summary[]`: paragraphs describing the role.
  - `highlights[]` (optional): titled key points, `{ title, text }`.
  - `closing[]` (optional): closing paragraphs.
  - `projects[]`: project ids (from `projects.js`) done in this role.
- `type` says whether a role was full-time or part-time. Internships have "Intern" in the title. All ManoMotion and Ludenso work was part-time.
- `formatDuration`, `formatRange` and `findProjectOrigins` are helpers, not content.

## Education (`educationData`)

- `school`, `website`, `location`, `degree`, `start`, `end`.
- `grade`: the final grade, e.g. "CGPA 8.87 / 10.0".
- `thesis`: the exact, official thesis title. `thesisUrl` is the Google Drive link to the thesis document.
- `summary[]`: a short description of the programme.
- `projectGroups[]`: projects done during the degree, as project ids.

## Projects

`src/data/projects.js` lists the cards: `id`, `title`, `img`.

- **`id` links everything together.** It is the project's URL slug, it matches `ProjectId` in the detail file, and it is what Experience and Education refer to.
- **The `category` field is legacy.** It is no longer shown on the site, so don't use it.

Each detail file in `src/data/projectsData/` exports one object:

- `ProjectHeader`:
  - `title`;
  - `timeline` (`'Mon YYYY - Mon YYYY'`, or a single month or year range);
  - `tags` (comma-separated domains, e.g. "AI, VR, Unity").
- `ProjectMedia[]`: images and videos.
  - `title` is the image's description, used as alt text. It is never shown as a caption.
  - Video entries have a YouTube `url`.
- `ProjectInfo.Technologies[0].techs`: the tools and technologies used.
- `ProjectInfo.ObjectivesDetails`: a one- or two-sentence **Overview**, the best short summary of the project.
- `ProjectInfo.ProjectDetails[]`: the full write-up, as an ordered list of `details` strings. Each one starts with a label:
  - `At a Glance:` key facts, separated by ` · `;
  - an untitled intro paragraph (context and the problem);
  - `What I did:` a heading, followed by numbered points such as `1. Title: text`;
  - `Findings:` (optional) what was learned;
  - `Outcome:` the result;
  - `Publication:` or `Thesis:` (optional) a formal reference.
- `ProjectInfo.ExternalLinks[]`: useful links, `{ name, url }`, such as demos, documents and publications. Links to single Google Drive files (`drive.google.com/file/d/…`) open in the site's document viewer; documents are kept on Drive, not in this public repo.

## Notes for reuse

- The text is written for a public audience: recruiters, hiring managers and engineers. It can be reused as it is.
- Years of experience are counted from full-time roles only (Aug 2020 onwards), not from internships or part-time work.
- The publication citation is in the Real-time Numerical Gesture Recognition project (`gesture-recognition-glove`).
- The thesis is in `educationData.thesis` and the `vr-locomotion-hand-tracking` project.
- Personal details that are not public, such as a phone number or work permit status, are deliberately not in this repository.
