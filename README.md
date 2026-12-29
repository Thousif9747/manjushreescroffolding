# Manjushree Scaffolding website

Static Next.js website for scaffolding and ladder rental enquiries. Built with TypeScript and CSS. All business data and service locations are in `data/site.ts`.

## Run locally

```bash
npm install
npm run dev
```

## Build and deploy

Set `NEXT_PUBLIC_SITE_URL` to the confirmed production domain, including `https://`, before building. This is required for production canonical URLs and the XML sitemap. Run `npm run build`. The static site is generated in `out/`, suitable for Netlify or Vercel static deployment.

For a local preview of the finished static export, run `npm run preview` after the build and open `http://localhost:3000`.

## Client inputs before launch

- Confirm the production domain and set `NEXT_PUBLIC_SITE_URL`.
- Provide real equipment and project photos with usage permission; current SVG artwork is illustrative.
- Provide verified equipment specifications if technical claims should be published.
- Confirm the Google Maps embed URL if an embedded map is wanted.
- Connect and verify Google Business Profile, Search Console, and analytics if desired.

The enquiry form opens WhatsApp with a prepared message; it does not send or store data on a server.
