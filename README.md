# Bold Origin Design Studio

A responsive creative studio portfolio built with Next.js App Router, TypeScript, Tailwind CSS and Framer Motion.

## Run locally

```sh
npm install
npm run dev
```

Open http://localhost:3000. Run `npm run build` to verify a production build and `npm start` to serve it.

## Content

Edit `lib/content.ts` to update studio details, navigation, projects, services and values. Project images live in `public/images`. The three initial projects are explicitly labeled concept work. Replace them with approved client work and update their status when available. Add social links to the studio's social array.

The supplied B symbol is stored as a transparent PNG in `public/images/mark.png`. The horizontal lockup uses that symbol and a typeset studio name.

## Inquiry delivery

Copy `.env.example` to `.env.local`. Set `RESEND_API_KEY` and `INQUIRY_FROM_EMAIL` to a sender on a domain verified with Resend. Inquiries are delivered to the address in `lib/content.ts`, with the visitor's email as the reply address. Keep the API key on the server.

Without these variables the form prepares a populated email link for the visitor to send through their email client. Provider errors also offer this fallback. Live delivery requires a configured provider and a deployed server capable of outbound HTTPS requests.

## Deployment

Set `NEXT_PUBLIC_SITE_URL` to the production origin before building so metadata, sitemap and robots use the correct domain. Deploy using a Next.js server or a compatible hosting platform. The inquiry endpoint requires server runtime support.
