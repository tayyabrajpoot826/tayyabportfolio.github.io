# Muhammad Tayyab – Portfolio

One-page portfolio built with [Next.js](https://nextjs.org) and plain CSS, hosted on Vercel.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
```

| Folder | What is in it |
| --- | --- |
| `app/` | The page and its layout (fonts, title, description) |
| `components/` | One component per section: `Header`, `Hero`, `About`, `Experience`, … |
| `styles/` | One stylesheet per section, with matching class names |
| `data/site.js` | Text for the menu, timeline, skills, contact form options and social links |
| `data/projects.js` | The Shopify and WordPress projects |
| `public/images/` | Images; project screenshots are in `projects/` |

To add a project, put its screenshot in `public/images/projects/` and add an entry to `data/projects.js`.
