# Sharath B C — portfolio

Personal portfolio: <https://portfolio-sharath-byadagodu.vercel.app>

Dark-first, amber-accent design built with Next.js (App Router), React 18, TypeScript and Tailwind CSS. Light theme included.

## What's in it

- Home, About, Skills and Projects pages
- Command palette (`⌘K` / `Ctrl+K`)
- Recruiter chatbot (`components/chat`, `app/api/chat`) answering from a curated knowledge base in `lib/chat`
- WebMCP tools for agent-friendly navigation
- SEO: metadata, JSON-LD, sitemap, robots, generated Open Graph image

Client projects are described by what I built, without screenshots or client data.

## Run locally

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm build
pnpm test:chat  # chatbot regression checks
```

## Editing content

Almost all copy lives in `lib/data.ts` (projects, skills, experience, education). The accent colour and light/dark tokens are at the top of `app/globals.css`.
