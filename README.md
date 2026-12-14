# Bound in Bloom Network

Personal brand website for Zainab Dasola Abdulazeez. Next.js 14 (App Router), TypeScript, Tailwind CSS. No logins or accounts.

## Run locally
1. Install Node.js 18.18+ (20 recommended).
2. `npm install`
3. Copy `.env.example` to `.env.local` and fill in what you have.
4. `npm run dev` then open http://localhost:3000
5. Before publishing: `npm run typecheck && npm run lint && npm run build`

## Edit content (no code changes needed)
| What | File |
|---|---|
| Name, titles, bio, photo, WhatsApp number, email, social links, announcement bar | `content/site.ts` |
| Books/products, Selar links, covers, prices | `content/products.ts` |
| Services | `content/services.ts` |
| Articles and free resources | `content/articles.ts` |
| Testimonials and press | `content/testimonials.ts` |
| FAQ | `content/faqs.ts` |
Photos you own: put files in `public/images/` and set the path, e.g. `/images/zainab.jpg`.
Edit on GitHub (pencil icon), commit, and Vercel redeploys automatically.

## Add a product
Copy a block in `content/products.ts`, change `slug`, `title`, `description`, `cover`, `selarUrl`. Set `featured: true` on the one for the homepage.

## Credentials you must provide (Vercel > Settings > Environment Variables)
- `NEXT_PUBLIC_SITE_URL`: your live address
- `NEXT_PUBLIC_GA_ID`: Google Analytics 4 measurement ID
- `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`: contact form email
- `MAILERLITE_API_KEY`, `MAILERLITE_GROUP_ID`: newsletter
Until set, forms show a clear "not configured" message; the WhatsApp button stays hidden until `whatsappNumber` is filled in.

## Deploy
1. Create a GitHub repository under your account, push this folder (never commit `.env.local`).
2. On vercel.com choose Add New > Project, import the repository, add the environment variables, Deploy.
3. Custom domain: Vercel project > Settings > Domains > add domain, then add the DNS records Vercel shows at your registrar. HTTPS is automatic. Add both `yourdomain.com` and `www.yourdomain.com`. Confirm cost with the registrar before buying.

## Status
Source written but NOT yet built or tested. Run the checks above first.
