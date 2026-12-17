# ZaidOS

Zaid Moqbel's portfolio, built as a small desktop operating system. Next.js static export, React, TypeScript, plain CSS, no UI libraries.

Live at https://zaidos.vercel.app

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
- **Add a screenshot:** put it in `public/projects`, then fill in `image` with its path, description and real pixel size. WebP around 1280 pixels wide works well.
- **Change or hide LinkedIn:** edit `profile.linkedin`. Leave it empty to hide the links.

## Update the CV

The PDF is a print of the résumé page, so it always matches the site.

1. Run `npm run dev` and open http://localhost:3000/resume/
2. Print (Ctrl+P), choose "Save as PDF", A4, and turn off headers and footers.
3. Save it over `public/cv/Zaid-Moqbel-CV.pdf`.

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
public/                  CV, wallpapers, screenshots, share image (og.png)
```

## Deploy to Vercel

1. Create an empty GitHub repository and push this folder to it.
2. On vercel.com choose Add New, Project, and import the repository. Keep the default settings and press Deploy.
3. If you add your own domain, set `NEXT_PUBLIC_SITE_URL` (for example `https://example.com`) under Settings, Environment Variables, then redeploy. Share previews and the sitemap use it.

`npm run build` also writes a plain static site to `out/`, which any static host can serve from the root of a domain.
