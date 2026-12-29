# THM IT Solutions website

Next.js, TypeScript, Tailwind CSS and Motion. Every page is static.

## Commands

- `npm install`, then `npm run dev` to work on the site at http://localhost:3000
- `npm run build` writes the finished site to `out/`, ready for any static host
- `npm run images` downloads and resizes the photos listed in `src/content/photos.json`
- `npm run preview` writes a copy that works from any sub-path to `preview/`
- `npm run lint` and `npm run typecheck`

## Where things are

- `src/config/site.ts`: company name, contact details, social links and navigation. Unknown details are `null` and show as "to be added".
- `src/content/`: page text, services and the photo list with each photo's source and photographer
- `src/app/globals.css`: colours, type sizes, spacing and the page loader
- `src/components/ui/`: shared parts such as buttons, photos and the scroll reveal
- `src/components/home/`: homepage sections. The other pages are in `src/app/`, with their text in `src/content/`.

## Before launch

- Set `NEXT_PUBLIC_SITE_URL` to the real domain. It is used in link previews.
- Fill in the contact details and social links.
- Have the draft in `src/app/privacy-policy/` checked, add its date, then remove the draft note and the `noindex` setting.

Photos are from Unsplash under the [Unsplash License](https://unsplash.com/license), which allows commercial use.
