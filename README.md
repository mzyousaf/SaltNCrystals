# Salt N Crystals website

Next.js (App Router), TypeScript and Tailwind CSS.

```bash
npm install
npm run dev
```

- `src/lib/site.ts`: company name, email, phones, address and navigation
- `src/lib/categories.ts`: the five product categories and their text
- `src/images/`: all pictures

`hero.jpg`, `edible.jpg`, `pouch.webp`, `jar.webp` and the logos come from the company's own
artwork, enlarged with Real-ESRGAN. Mobile numbers that were garbled in the pouch artwork were
retouched out. The other photos are from Wikimedia Commons under CC BY-SA licences: keep
`photoCredits` in `src/lib/site.ts` in step with them. To use your own photos, replace the files,
keep the same names, and remove the matching credit.

The contact page lists the company's email, phone numbers and address. There is no form.
