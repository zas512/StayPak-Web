# StayPak Web

The web app uses Next.js App Router and shadcn/ui. Run the Nest API and PostgreSQL first.

```sh
npm ci
npm run dev
```

Open http://localhost:4200. Server components and server actions call the API at http://127.0.0.1:3000/api by default. Set `STAYPAK_API_URL` to change the internal API address. Browser authentication goes through the same-origin `/api/auth` proxy. Set `AUTH_WEB_ORIGIN` to the public web origin and use the same origin for `BETTER_AUTH_URL` on the API.

Run `npm run lint`, `npm run typecheck`, and `npm run build` to verify changes. Run `npm start` to serve the production build on port 4200.

The shared navigation and footer live in `src/app/layout.tsx`. The account, hosting, authentication, and information sections have nested layouts. UI primitives are in `src/components/ui` and the generated theme tokens are in `src/app/globals.css`.
