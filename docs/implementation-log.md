# StudyWise — Implementation Log

This file records the major changes made to the StudyWise project across all issues. Each entry documents the objective, what was changed, and what verification was performed.

Future agents must **append** new entries to this file. Never delete or alter previous entries.

---

## Issue #1 — README Accuracy and Agent Documentation

**Branch:** `docs/issue-1-readme-accuracy`

**Date:** 2026-11-28

---

### Objective

The existing README described StudyWise as a fully AI-powered platform with LangChain, pgvector, semantic search, RAG, and several other advanced features. None of these features were implemented. The goal was to make the README accurately represent the actual implemented application and to establish permanent AI-agent operating instructions.

---

### Repository State at Start of Issue

Commits present on branch (from `git log --oneline -10`):

```
10e456d /health checks db status
e133a77 Added Public User Profile
9476605 Changed Metadata Details
e28e968 Added Logout and Delete Resource Frontend
a931b4c Cookies Token Update
6d6e023 Voting System
97f6416 Frontend Updated
1173d6f Frontend & Document Opening Support
60be433 Frontend & Document Opening Support
e6a66de Delete Resource Fixed Cloudinary
```

---

### Actual Application Architecture Identified

After reading all source files:

**Backend (Node.js + Express.js v5):**
- `backend/server.js` — Express app, four route groups: `/api/auth`, `/api/resources`, `/api/subjects`, `/api/users`, plus `/health`
- `backend/db.js` — Prisma client using `@prisma/adapter-pg` for PostgreSQL
- `backend/cloudinary.js` — Cloudinary SDK, used for file storage and thumbnail generation
- `backend/middleware/auth.js` — `verifyToken` middleware (JWT from `httpOnly` cookie)
- `backend/middleware/optionalAuth.js` — `attachUserIfPresent` for public-with-context routes
- `backend/middleware/upload.js` — Multer disk-storage, files staged in `uploads/` before Cloudinary upload
- `backend/routes/auth.js` — Register, login (sets JWT cookie), logout, `/me`
- `backend/routes/resources.js` — List, fetch (with view increment), upload to Cloudinary, delete (removes from Cloudinary), vote (up/down with toggle and atomic reputation update)
- `backend/routes/subjects.js` — List all subjects
- `backend/routes/users.js` — Public profile, user resources, profile edit (`PATCH /me`), follow toggle
- `backend/utils/sort.js` — Maps `?sort` query to Prisma `orderBy`

**Database (PostgreSQL via Prisma v7):**
Tables: `User`, `Subject`, `Resource`, `Vote`, `Follow`.
No pgvector, no embeddings, no `ResourceChunk`, no `Request`, no `Comment`.

**Frontend (Next.js 16 App Router):**
- Home page: resource library with client-side text search, subject filter pills, sort dropdown
- Login: `AuthSwitch` component (register / login)
- Dashboard: post-login page with quick actions and recent uploads
- Upload: form with drag-and-drop, subject select, Cloudinary upload via backend
- Resource Detail: `@cyntler/react-doc-viewer` inline viewer, vote buttons, download, share, delete (owner only)
- User Profile: bio, social links, qualifications, follower/following counts, follow/unfollow button, editable by owner
- Global: Navbar with auth-aware state; `AuthProvider` using React Context + `/api/auth/me`

**No AI, embeddings, LangChain, OpenAI, Gemini, pgvector, or AWS S3 are present anywhere in the codebase.**

---

### Changes Made

#### `README.md` — Rewritten

**Previous README problems:**
- Title claimed "AI-Powered Categorization using RAG" — not implemented.
- Description stated the platform "uses AI (RAG - Retrieval Augmented Generation)" — not implemented.
- Features table listed: AI-Powered Categorisation (LangChain.js + RAG), Smart Search (semantic/embeddings), Request System, Analytics Dashboard, AI Summarization, Flashcards, Discussion Threads — none exist in the codebase.
- Tech stack listed: PostgreSQL + pgvector, LangChain.js + OpenAI API / Gemini API, Cloudinary / AWS S3 — pgvector, LangChain, OpenAI, Gemini, and AWS S3 are absent.
- Architecture diagram included an AI Layer (LangChain.js, RAG Pipeline, Embeddings) — not present.
- Database schema listed: `subject_embeddings`, `resource_chunks`, `requests`, `comments` — none exist.
- Conclusion claimed "AI integration with LangChain.js + RAG" — false.

**New README structure:**
1. Project title and accurate short description
2. Project overview (accurate — no AI claims)
3. Problem statement
4. **Implemented Features** — only features confirmed in code, with key file references
5. **Partially Implemented Features** — role field exists but no enforcement; trending sort exists but no algorithm; isVerified field exists but no verification flow
6. **Planned Features and Roadmap** — clearly labelled as not yet implemented
7. **Current Technology Stack** — only technologies actually present in package.json and confirmed in code; note explicitly states LangChain, OpenAI, Gemini, pgvector, AWS S3 are not currently integrated
8. **System Architecture** — accurate current architecture only; no AI layer
9. **Database Schema** — only the five real tables; explicitly notes which tables do NOT yet exist
10. **Project Structure** — full annotated directory tree
11. **Development Setup** — required env vars and start commands
12. **API Overview** — all current endpoints with method, path, auth requirement, description
13. **Known Limitations** — honest list of technical debt and gaps
14. **Future Development Direction** — numbered roadmap of planned work

#### `AGENTS.md` (root level, local-only)

Created at repository root for local AI agent workflows, and added to `.gitignore` so it remains local to the developer's environment and is never pushed to the remote repository. Contains permanent instructions for future AI agents:
- Mandatory pre-implementation inspection steps
- Branch naming conventions
- Allowed and prohibited Git operations (matching the restrictions in this issue's prompt)
- Commit granularity and message format requirements
- Code quality expectations
- Architecture preservation rules (Express, Next.js App Router, Cloudinary, Prisma)
- Database migration requirements
- API validation and authorisation requirements
- Testing expectations
- Documentation maintenance requirements
- Prohibition on claiming unverified functionality
- Mandatory final report requirement

Does not overwrite `frontend/AGENTS.md` (framework-specific Next.js instructions generated by `next dev`).

#### `.gitignore`

Added `AGENTS.md` to `.gitignore` to ensure local agent instructions are kept local and never pushed to the remote repository.

#### `docs/implementation-log.md` (new file)

This file. Created to provide a durable record of project changes across all future issues.

---

### Technical Decisions

- The README was rewritten from scratch rather than patched. The previous inaccuracies were pervasive enough that selective editing would have left misleading content.
- The three-tier feature classification (implemented / partially implemented / planned) was chosen over a simple pass/fail table to give accurate nuance for features like role-based access and trending feeds that have partial infrastructure.
- The search description explicitly says "client-side text filter" to be precise — it is not a backend search and does not use embeddings.
- The voting description explicitly notes that the sort-by-votes option uses total vote count, not net score, which is flagged as a known limitation.
- File storage is documented as Cloudinary only. AWS S3 is not mentioned anywhere in the actual codebase.

---

### Verification Performed

| Check | Result |
| --- | --- |
| All README feature claims traced to actual source files | PASS |
| Technology names checked against `backend/package.json` and `frontend/package.json` | PASS |
| Database descriptions checked against `backend/prisma/schema.prisma` and all migration SQL files | PASS |
| Architecture diagram matches actual request flow through Express routes | PASS |
| Planned features confirmed absent (no routes, no tables, no frontend pages) | PASS |
| `frontend/AGENTS.md` unmodified | PASS |
| Root `AGENTS.md` does not contradict `frontend/AGENTS.md` | PASS |
| No production source code modified | PASS |
| No new dependencies introduced | PASS |
| Markdown formatting reviewed | PASS |
| No secrets or credentials in any file | PASS |
| `git status` shows only the three documentation files changed | PASS |

---

### Commits Created

| Commit | Message | Files |
| --- | --- | --- |
| `acdc740` | `docs(readme): rewrite to accurately reflect implemented features, stack, and schema` | `README.md` |
| `86919d3` | `docs(project): add implementation history log` | `docs/implementation-log.md` |
| `f994c9d` | `chore(git): ignore root AGENTS.md for local agent instructions` | `.gitignore` |

> **Note on AGENTS.md:** A root-level `AGENTS.md` file was created for local AI agent operating instructions. It is intentionally excluded from the repository via `.gitignore` and is not tracked or pushed. It lives only on the developer's local machine.

---

### Remaining Limitations (Intentionally Deferred)

The following items were identified during this issue but deliberately not addressed because they belong to separate issues:

- Server-side search and pagination (feature work).
- Fixing the vote sort to use net score instead of total count (separate fix issue).
- Implementing admin-specific API routes and UI.
- Adding automated tests.
- Building the AI document classification pipeline.
- Adding pgvector and semantic search.
- Resource request system.
- Comment and discussion threads.

---

### Related Issues

- Issue #2 and beyond: AI classification, semantic search, server-side pagination, comments, requests, admin dashboard (not yet created at time of this issue).
