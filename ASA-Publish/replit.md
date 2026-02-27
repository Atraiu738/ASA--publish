# ASApublish

## Overview
ASApublish is a multi-language code publishing platform. Users paste or upload code in 16+ programming languages and publish it to the web or directly to the Google Play Store. No login required. Dark mode by default.

## Recent Changes
- 2026-02-20: Removed AI sidebar, added file upload support, cleaned up publish flow
- 2026-02-20: Major platform transformation — multi-language code publishing, Play Store support, updated all pages
- 2026-02-20: Initial build — landing page, publish flow, sites browser, site detail page, dark mode, database with seed data

## Project Architecture
- **Frontend**: React + Vite + Tailwind CSS + shadcn/ui + framer-motion
- **Backend**: Express.js with RESTful API
- **Database**: PostgreSQL via Drizzle ORM
- **Routing**: wouter (frontend), Express (backend)
- **State**: TanStack React Query

### Key Files
- `shared/schema.ts` — Data models (publishedSites), supported languages list, Zod schemas
- `server/routes.ts` — API endpoints: name check, site CRUD, live site serving
- `server/storage.ts` — Database storage layer
- `server/db.ts` — Database connection
- `server/seed.ts` — Sample data seeding (Python, Kotlin, HTML examples)
- `client/src/App.tsx` — App shell with navbar, theme toggle, routing
- `client/src/components/theme-provider.tsx` — Dark/light mode provider
- `client/src/pages/home.tsx` — Landing page with hero, features, how-it-works
- `client/src/pages/publish.tsx` — Multi-step publish flow with language selector, code editor, file upload, web + Play Store targets
- `client/src/pages/sites.tsx` — Browse all published projects
- `client/src/pages/site-detail.tsx` — Individual project detail with code preview

### Supported Languages
HTML, CSS, JavaScript, TypeScript, Python, Java, Kotlin, Swift, Dart, Go, Rust, Ruby, PHP, C++, C#, React (16 languages)

### Publish Targets
- **Web**: HTML projects served as live pages; other languages displayed with code view
- **Play Store**: Collects package name (e.g., com.example.app) and app category

### API Endpoints
- `POST /api/names/check` — Check project name availability
- `POST /api/sites` — Publish a new project
- `GET /api/sites` — List all published projects
- `GET /api/sites/:id` — Get project details (increments visit count)
- `GET /site/live/:name` — Serve live HTML site

### Database Schema
- `published_sites` — id, siteName, domain, tld, fullDomain (unique), siteUrl, htmlContent, description, language, publishTarget, packageName, appCategory, status, visits, createdAt

## User Preferences
- Dark mode by default
- No login/authentication required
- Brand name: ASApublish
- No subdomain branding (removed asapublish.com references)
- Direct Play Store publishing (not Expo Go)
