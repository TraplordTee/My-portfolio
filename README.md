# Adetola Adebiyi: Marketing Portfolio

This is the personal portfolio of Adetola Adebiyi, MBA, a Senior Digital Marketing Manager working in product marketing and growth for fintech, Web3 and healthtech brands. It is a single-page site with:

- a hero section with a portrait, headline, and "Book a Call" and "See My Work" buttons
- a scrolling strip of brands worked with
- expandable case studies with metrics, a slot for an image, video or screenshot beside each description, and outbound link fields
- sections for what I do, career history, toolkit, education, testimonials and contact
- a light/dark theme toggle that remembers the visitor's choice

## Tech

TanStack Start (React 19) and Tailwind CSS 4, deployed on Netlify. Images are served through the Netlify Image CDN.

## Editing content

All text, case studies, media slots and links are in **`src/content/portfolio.ts`**.

- **Add a screenshot or image:** put the file in `public/img/`, then set `src: '/img/your-file.jpg'` on the media slot.
- **Add a video:** put an `.mp4` in `public/video/`, or use a YouTube/Vimeo embed URL with `type: 'embed'`.
- **Add a link:** fill in `url` on the link entry.
- **Add brand logos:** add a `logo: '/img/brand.svg'` to an entry in `brands`.
- **Booking link:** replace `profile.bookCallUrl` with your Calendly or Cal.com URL.

## Run locally

```bash
pnpm install
pnpm dev            # http://localhost:3000
# or, with Netlify features such as the Image CDN:
netlify dev
```

## Next steps

- Replace the media and link placeholders with real campaign assets.
- Add real testimonials.
- Optionally add a booking link (Cal.com or Calendly) and brand logo files.
