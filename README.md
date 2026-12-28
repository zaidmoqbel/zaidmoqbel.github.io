# ZaidOS

Zaid Moqbel's portfolio, built as a small desktop operating system. Next.js static export, React, TypeScript, plain CSS, no UI libraries.

Live at https://zaidmoqbel.github.io

## Run it

Needs Node.js 20.9 or newer.

```
npm install
npm run dev
```

Open http://localhost:3000. To test the finished build: `npm run build`, then `npm run preview`.

## Change the content

Everything the site says is in `content.ts`: bio, projects, experience, skills, links and search text. The desktop, terminal and résumé page all read from it.

- **Add a project:** copy an entry in `projects`. Use `group: "featured"` for the main list or `"other"` for the folder.
- **Add a screenshot:** put it in `public/projects`, then fill in `image` with its path, description and real pixel size. WebP around 1280 pixels wide works well. For phones you can add a taller version under `narrow`.
- **Change or hide LinkedIn:** edit `profile.linkedin`. Leave it empty to hide the links.

## Update the CV

The PDF is a print of the résumé page, so it always matches the site. After changing `content.ts`, run:

```
npm run cv
```

It builds the site and saves `public/cv/Zaid-Moqbel-CV.pdf`, then warns you if the CV no longer fits on one page. The first time, install the browser it prints with: `npx playwright install chromium`.

## Files

```
content.ts               all text and links
app/layout.tsx           fonts, search and sharing metadata, saved theme
app/page.tsx             the desktop
app/resume/page.tsx      quick view, the one-page résumé
app/globals.css          all styling, colours at the top
components/Shell.tsx     desktop, taskbar, start menu, shortcuts, boot screen
components/Window.tsx    dragging, resizing, window buttons
components/apps.tsx      About, Projects, Experience, Skills, Résumé, Contact, Settings
components/Terminal.tsx  terminal input and output
components/commands.ts   terminal commands and easter eggs
components/ResumeSheet.tsx  résumé layout, shared by the page, the app and the PDF
components/icons.tsx     icons, logo and avatar
components/os.ts         app list, window state
scripts/make-wallpapers.mjs  draws the wallpapers
scripts/make-cv.mjs      prints the résumé page to the CV PDF
scripts/make-diagram.mjs draws the Command Horizon diagram
public/                  CV, wallpapers, screenshots, share image (og.png)
```

## Publish

Push to `main`. GitHub Actions builds the site and publishes it to https://zaidmoqbel.github.io (see `.github/workflows/pages.yml`). Vercel also builds each push as a backup at https://zaidos.vercel.app, but some networks block `vercel.app` addresses, so share the GitHub one.

If the main address ever changes, update it in `app/site-url.ts`.

`npm run build` writes a plain static site to `out/`, which any static host can serve from the root of a domain.
