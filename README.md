# Zain Ul Aabideen – Portfolio (Next.js)

Interactive portfolio with a woollen 3D character that follows your mouse.

## Run it
```bash
npm install
npm run dev      # open http://localhost:3000
```

## Build & deploy
```bash
npm run build    # creates the static site in /out
```
- **Vercel:** push this folder to GitHub, then "Import Project" on vercel.com. No settings needed.
- **Netlify:** drag the `out` folder onto app.netlify.com/drop.

## Folder structure
```
public/character/      9 character frames (c, u, d, l, r, ul, ur, dl, dr) as .svg (image embedded, so the repo is text-only)
src/app/               layout.tsx (fonts, SEO), page.tsx (section order), globals.css (colours)
src/components/        one file per section + CSS modules
  CursorCharacter.tsx  head-follow logic (frame swap + 3D tilt + idle look-around)
src/data/site.ts       ALL text: name, email, services, stack, process
src/hooks/useCountUp.ts
```

## Edit
- Text → `src/data/site.ts`
- Colours → `:root` in `src/app/globals.css`
- New character → replace the 9 files in `public/character/` (same names, square; .svg or change the extension in CursorCharacter.tsx)
