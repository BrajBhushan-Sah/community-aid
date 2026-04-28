# AI Coding Guidelines for Community Aid Project

## 1. Tech Stack
- **Framework:** Next.js 14+ (App Router).
- **Language:** TypeScript (.tsx, .ts).
- **Styling:** Tailwind CSS (Utility-first).
- **Icons:** Lucide React.
- **Backend:** Supabase (PostgreSQL).

## 2. Core Rules (Strict)
- **Routing:** ALWAYS use the App Router (`src/app`). NEVER use the `pages/` directory.
- **Components:** Default to React Server Components (RSC). Add `'use client';` at the top of a file ONLY if you need hooks (`useState`, `useEffect`) or event listeners (`onClick`).
- **Data Fetching:**
  - IN SERVER COMPONENTS: Fetch directly (async/await).
  - IN CLIENT COMPONENTS: Use `useEffect` or SWR.
- **Linking:** Use `<Link href="...">` from `next/link`. Do not use `<a>`.

## 3. UI/UX Preferences
- Use `flex` and `grid` for layout.
- Use `lucide-react` for icons (e.g., `<Home size={20} />`).
- ensure all forms have a loading state (disabled button while submitting).

## 4. Supabase Pattern
- Use the environment variables `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
- When inserting data, always handle the `error` object.
