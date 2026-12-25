# Salt N Crystals website

Next.js (App Router), TypeScript and Tailwind CSS.

```bash
npm install
npm run dev
```

- `src/lib/site.ts`: company name, email, phones, address and navigation
- `src/lib/categories.ts`: the five product categories and their text
- `src/images/`: all pictures

`packs.jpg`, `pouch.webp`, `jar.webp` and the logos come from the company's own artwork.
`lick.jpg`, `lamp.jpg`, `rock.jpg`, `tiles.jpg`, the `grain-*` images and `mountain.webp` are
3D illustrations. Two unreadable mobile numbers were retouched out of the pouch artwork. To use real product photos, replace the files and keep the same names.

The enquiry form opens the visitor's email app; it does not send mail from a server.
