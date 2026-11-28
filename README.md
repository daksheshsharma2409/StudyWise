# 📚 StudyWise — Peer-to-Peer Study Resource Sharing Platform

> A full-stack web application where students can upload, share, discover, and vote on academic study materials.

---

## 📌 Table of Contents

- [Project Overview](#-project-overview)
- [Problem Statement](#-problem-statement)
- [Implemented Features](#-implemented-features)
- [Partially Implemented Features](#-partially-implemented-features)
- [Planned Features and Roadmap](#-planned-features-and-roadmap)
- [Current Technology Stack](#-current-technology-stack)
- [System Architecture](#️-system-architecture)
- [Database Schema](#️-database-schema)
- [Project Structure](#-project-structure)
- [Development Setup](#-development-setup)
- [API Overview](#-api-overview)
- [Known Limitations](#-known-limitations)
- [Future Development Direction](#-future-development-direction)

---

## 🎯 Project Overview

StudyWise is a modern peer-to-peer academic resource-sharing platform. Students can upload study materials (PDFs, DOCX, PPTX), browse a shared library, preview documents inline, vote on quality, follow peers, and build a public academic profile.

The platform is built with a Next.js frontend, an Express.js REST API backend, PostgreSQL for relational data, and Cloudinary for file storage. Subject classification is currently **manual** — the uploader selects a subject from a predefined list at upload time.

---

## ❓ Problem Statement

Study resources are often scattered across WhatsApp groups, personal drives, and email threads. Students waste time hunting for quality notes, and no central system exists that:

- Provides a browsable, searchable repository of community-contributed resources.
- Surfaces high-quality content through peer voting.
- Rewards contributors with reputation points to incentivise sharing.
- Makes user contributions and profiles publicly discoverable.

---

## ✨ Implemented Features

These features are fully coded and functional in the current codebase.

| Feature | Description | Key Files |
| --- | --- | --- |
| **User Authentication** | Register and log in with email/password; JWT stored in an `httpOnly` cookie; logout clears the cookie | `backend/routes/auth.js`, `frontend/context/auth-context.jsx` |
| **Resource Upload** | Upload PDF, DOC, DOCX, PPT, or PPTX files; files are stored on Cloudinary; a Cloudinary-generated thumbnail is derived automatically | `backend/routes/resources.js`, `backend/middleware/upload.js`, `backend/cloudinary.js` |
| **Resource Browsing** | Public listing of all resources with thumbnail cards, subject badge, view count, and vote count | `frontend/app/page.js` |
| **Resource Preview** | Inline document viewer powered by `@cyntler/react-doc-viewer`; full-document and download links also provided | `frontend/app/resources/[id]/page.jsx`, `frontend/components/file-viewer.jsx` |
| **Manual Subject Selection** | Uploader selects a subject from a predefined list when publishing a resource; subjects are seeded and stored in the database | `backend/routes/subjects.js`, `frontend/app/upload/page.jsx` |
| **Client-Side Search** | Live text filter across resource title, description, subject name, and author name on the home page | `frontend/app/page.js` |
| **Subject Filter** | Filter resource list by subject using dynamically generated filter pills | `frontend/app/page.js` |
| **Sort Options** | Sort resources by most recent, most viewed, or most voted — both on the main library and on user profile pages | `backend/utils/sort.js` |
| **Voting System** | Authenticated users can upvote or downvote a resource; clicking the same button again removes the vote; switching vote type adjusts the delta atomically | `backend/routes/resources.js` |
| **Reputation System** | Upvotes award +2 reputation to the resource owner; downvotes deduct −1; reputation adjusts correctly when votes are changed or removed | `backend/routes/resources.js` |
| **View Counter** | Each `GET /api/resources/:id` request increments the resource's view count | `backend/routes/resources.js` |
| **Resource Deletion** | Resource owners can delete their own resources; Cloudinary asset is also removed | `backend/routes/resources.js` |
| **Public User Profiles** | Profiles display bio, qualifications, social links (LinkedIn, GitHub, Instagram, website), reputation score, follower/following counts, and uploaded resources | `backend/routes/users.js`, `frontend/app/users/[id]/page.jsx` |
| **Profile Editing** | Authenticated users can edit their own bio, social links, and qualifications | `backend/routes/users.js`, `frontend/app/users/[id]/page.jsx` |
| **Follow / Unfollow** | Authenticated users can follow or unfollow any other user; toggle is handled server-side atomically | `backend/routes/users.js`, `frontend/components/follow-button.jsx` |
| **Dashboard** | Authenticated landing page showing recent community uploads and quick-action links | `frontend/app/dashboard/page.jsx` |
| **Navbar with Auth State** | Navbar shows username and logout button when logged in; shows Login link when logged out | `frontend/components/navbar.jsx`, `frontend/context/auth-context.jsx` |
| **Health Check Endpoint** | `GET /health` checks database connectivity and returns `ok` or `degraded` | `backend/server.js` |

---

## 🔧 Partially Implemented Features

These features have some infrastructure in place but are not yet complete.

| Feature | Current State | What Is Missing |
| --- | --- | --- |
| **Role-Based Access** | The `User` model stores a `role` field (`student` / `admin`) and displays an Admin badge on profiles | No admin-specific API routes or admin-only UI pages exist |
| **Trending / Discovery Feed** | Resources can be sorted by votes and views; the home page and dashboard show community uploads | No dedicated trending algorithm (e.g. time-decay scoring), no separate trending page |
| **User Verification** | The `User` model has an `isVerified` boolean; a verified badge renders on profiles | No verification flow or admin endpoint to grant verification |

---

## 🗺️ Planned Features and Roadmap

These features are **not yet implemented**. No backend routes, database tables, or frontend pages exist for them.

| Feature | Description |
| --- | --- |
| **AI-Powered Subject Categorisation** | Automatically classify uploaded documents into subjects using an LLM-based pipeline (e.g. LangChain.js + Gemini/OpenAI), eliminating the need for manual subject selection |
| **Document Text Extraction** | Extract plain text from uploaded PDFs and DOCX files server-side to enable content-aware features |
| **Vector Embeddings and pgvector** | Chunk extracted text, generate embeddings, and store them in PostgreSQL using the `pgvector` extension |
| **Semantic Search** | Retrieve resources by conceptual meaning rather than keyword matching, using embedding similarity queries |
| **RAG-Based Summarisation** | Generate concise summaries of uploaded notes using a Retrieval-Augmented Generation pipeline |
| **Automatic Flashcard Generation** | Extract key concepts from documents and produce study flashcards |
| **Resource Request System** | Allow students to request specific topics; other users can fulfil requests by uploading matching materials |
| **Comments and Discussion Threads** | Comment on individual resources; support threaded replies |
| **Admin Analytics Dashboard** | View platform-wide metrics: most active users, popular subjects, upload trends |

---

## 🏗️ Current Technology Stack

| Layer | Technology | Purpose |
| --- | --- | --- |
| **Frontend** | Next.js 16 (App Router) + Tailwind CSS v4 + Lucide React + GSAP | Responsive client UI with GSAP page animations |
| **Backend** | Node.js + Express.js v5 | REST API, business logic, authentication |
| **Database** | PostgreSQL (plain — no pgvector extension) | Relational data storage |
| **ORM** | Prisma v7 (with `@prisma/adapter-pg`) | Schema management and database access |
| **Authentication** | JWT stored in `httpOnly` cookies + bcrypt | Stateless session management |
| **File Storage** | Cloudinary | Document storage, CDN delivery, and thumbnail generation |
| **Document Preview** | `@cyntler/react-doc-viewer` | Inline document rendering in the browser |
| **Analytics** | Vercel Analytics (`@vercel/analytics`) | Page-view and performance tracking |
| **Deployment** | Vercel (Frontend) | Frontend hosting |

> **Note:** LangChain.js, OpenAI, Gemini, pgvector, and AWS S3 are not currently integrated. They are part of the planned AI roadmap.

---

## 🏛️ System Architecture

The current architecture is a standard client–server setup with no AI layer.

```
┌───────────────────────────────────────────────────────────┐
│                        CLIENT LAYER                       │
│          Browser (Student or any visitor)                 │
└──────────────────────────┬────────────────────────────────┘
                           │  HTTPS
                           ▼
┌───────────────────────────────────────────────────────────┐
│                   PRESENTATION LAYER                      │
│                Next.js 16 Frontend (Vercel)               │
│   Pages: Home, Dashboard, Upload, Resource Detail,        │
│           User Profile, Login                             │
└──────────────────────────┬────────────────────────────────┘
                           │  REST API calls
                           ▼
┌───────────────────────────────────────────────────────────┐
│                   APPLICATION LAYER                       │
│              Node.js + Express.js Backend                 │
│   Routes: /api/auth  /api/resources  /api/subjects        │
│            /api/users  /health                            │
│   Middleware: JWT auth, optional auth, Multer upload      │
└────────────┬──────────────────────┬───────────────────────┘
             │                      │
             ▼                      ▼
┌────────────────────┐  ┌───────────────────────────────────┐
│   DATA LAYER       │  │          STORAGE LAYER            │
│   PostgreSQL       │  │          Cloudinary               │
│   (via Prisma)     │  │  - PDFs, DOCX, PPT files          │
│                    │  │  - Auto-generated thumbnails      │
│   Tables:          │  └───────────────────────────────────┘
│   User, Subject,   │
│   Resource, Vote,  │
│   Follow           │
└────────────────────┘
```

---

## 🗄️ Database Schema

The database uses plain PostgreSQL managed through Prisma migrations. There is **no pgvector extension** and no AI-related tables.

### Tables

| Table | Purpose | Key Fields |
| --- | --- | --- |
| **User** | Stores user accounts and profiles | `id`, `name`, `email`, `passwordHash`, `reputationScore`, `role`, `bio`, `linkedinUrl`, `githubUrl`, `instagramUrl`, `customWebsiteUrl`, `qualifications[]`, `isVerified` |
| **Subject** | Predefined academic subjects for resource tagging | `id`, `name`, `description` |
| **Resource** | Uploaded study materials | `id`, `title`, `description`, `fileUrl`, `publicId`, `resourceType`, `thumbnailUrl`, `views`, `userId`, `subjectId` |
| **Vote** | Per-user vote on a resource (up or down, one per user–resource pair) | `id`, `voteType`, `userId`, `resourceId` |
| **Follow** | Follow relationships between users | `id`, `followerId`, `followingId` |

### Tables that do NOT exist yet

The following tables are **planned** but absent from the current schema and migrations:

- `ResourceChunk` / `Embedding` — for pgvector-based semantic search
- `Request` — for the resource request system
- `Comment` — for discussion threads

---

## 📁 Project Structure

```
StudyWise/
├── README.md
├── .gitignore
│
├── backend/
│   ├── server.js              # Express app entry point, route registration
│   ├── db.js                  # Prisma client initialisation
│   ├── cloudinary.js          # Cloudinary SDK configuration
│   ├── package.json
│   ├── middleware/
│   │   ├── auth.js            # JWT verifyToken middleware
│   │   ├── optionalAuth.js    # Attaches user if token present, else null
│   │   └── upload.js          # Multer disk-storage configuration
│   ├── routes/
│   │   ├── auth.js            # POST /register, /login, /logout; GET /me
│   │   ├── resources.js       # GET /, GET /:id, POST /upload, DELETE /:id, POST /:id/vote
│   │   ├── subjects.js        # GET / (list all subjects)
│   │   └── users.js           # GET /:id, GET /:id/resources, PATCH /me, POST /:id/follow
│   ├── utils/
│   │   └── sort.js            # Maps sort query param to Prisma orderBy clause
│   └── prisma/
│       ├── schema.prisma      # Prisma data model (User, Subject, Resource, Vote, Follow)
│       └── migrations/        # SQL migration history
│
├── frontend/
│   ├── AGENTS.md              # Framework-specific agent instructions for Next.js
│   ├── package.json
│   ├── app/
│   │   ├── layout.js          # Root layout: Navbar, AuthProvider, Vercel Analytics
│   │   ├── page.js            # Home/library page: browsing, search, filter, sort
│   │   ├── login/page.jsx     # Login and registration (AuthSwitch component)
│   │   ├── dashboard/page.jsx # Post-login dashboard with quick actions
│   │   ├── upload/page.jsx    # Resource upload form
│   │   ├── resources/[id]/page.jsx  # Resource detail: viewer, votes, download
│   │   └── users/[id]/page.jsx      # Public user profile and resource grid
│   ├── components/
│   │   ├── navbar.jsx         # Top navigation bar with auth state
│   │   ├── auth-switch.jsx    # Login/register toggle component
│   │   ├── file-viewer.jsx    # Inline document viewer wrapper
│   │   ├── follow-button.jsx  # Follow/unfollow toggle button
│   │   ├── sort-select.jsx    # Sort order dropdown
│   │   └── ui/                # shadcn/ui primitives (Button, Card, Input, Label, Tabs)
│   └── context/
│       └── auth-context.jsx   # Auth state provider using React Context
```

---

## 🛠️ Development Setup

The project requires two separate processes: the backend API server and the Next.js frontend dev server.

**Prerequisites:** Node.js ≥ 22.18.0, PostgreSQL instance, Cloudinary account.

**Backend environment variables** (create `backend/.env`):
```
DATABASE_URL=postgresql://...
JWT_SECRET=...
CLOUDINARY_CLOUD_NAME=...
CLOUDINARY_API_KEY=...
CLOUDINARY_API_SECRET=...
```

**Frontend environment variables** (create `frontend/.env.local`):
```
NEXT_PUBLIC_API_URL=http://localhost:8000
```

Install dependencies and start each service:
```bash
# Backend
cd backend && npm install && node server.js

# Frontend (separate terminal)
cd frontend && npm install && npm run dev
```

---

## 🔌 API Overview

| Method | Endpoint | Auth Required | Description |
| --- | --- | --- | --- |
| `POST` | `/api/auth/register` | No | Create a new user account |
| `POST` | `/api/auth/login` | No | Log in; sets JWT cookie |
| `POST` | `/api/auth/logout` | No | Clears JWT cookie |
| `GET` | `/api/auth/me` | Yes | Returns the current authenticated user |
| `GET` | `/api/resources` | No | List all resources (supports `?sort=recent\|top\|views`) |
| `GET` | `/api/resources/:id` | No | Fetch a single resource (increments view count) |
| `POST` | `/api/resources/upload` | Yes | Upload a new resource file |
| `DELETE` | `/api/resources/:id` | Yes (owner) | Delete a resource and its Cloudinary asset |
| `POST` | `/api/resources/:id/vote` | Yes | Cast, change, or remove a vote |
| `GET` | `/api/subjects` | No | List all subjects |
| `GET` | `/api/users/:id` | No | Get a user's public profile |
| `GET` | `/api/users/:id/resources` | No | Get resources uploaded by a user |
| `PATCH` | `/api/users/me` | Yes | Update the authenticated user's profile |
| `POST` | `/api/users/:id/follow` | Yes | Toggle follow/unfollow for a user |
| `GET` | `/health` | No | Backend and database health check |

---

## ⚠️ Known Limitations

- **Search is client-side only.** All resources are fetched from the API and filtered in the browser. This will not scale to large datasets. A server-side search endpoint (e.g. with `ILIKE` queries or full-text search) is needed.
- **Voting count vs. net score.** The sort-by-votes option orders by total vote count, not by net score (upvotes minus downvotes). Resources with many downvotes can still rank highly.
- **No file size enforcement on the server.** Multer applies no file-size limit in the current middleware; Cloudinary may enforce its own limits.
- **No server-side pagination.** All resources are returned in a single API response. A `limit`/`offset` or cursor-based pagination strategy is needed before the resource list grows large.
- **No email verification.** Users are created and immediately active with no email confirmation step.
- **Role-based access is not enforced by the API.** The `role` field exists, but no admin-only route middleware is implemented.
- **No test suite.** There are no automated tests in the current codebase.

---

## 🚀 Future Development Direction

The planned next phases of development are:

1. **Server-side search and pagination** — Replace client-side filtering with SQL full-text search and paginated API responses.
2. **AI document classification** — Integrate an LLM (Gemini or OpenAI) to automatically detect and assign subjects from document content, so uploaders do not need to tag manually.
3. **Document text extraction** — Parse uploaded PDFs and DOCX files server-side using a text-extraction library.
4. **Vector embeddings and semantic search** — Chunk extracted text, generate embeddings, store them in PostgreSQL with the `pgvector` extension, and enable similarity-based search.
5. **RAG summarisation and flashcard generation** — Use a Retrieval-Augmented Generation pipeline to produce document summaries and study flashcards.
6. **Resource requests** — Allow students to post topic requests that peers can fulfil.
7. **Comments and discussions** — Add threaded comment support on resource detail pages.
8. **Admin dashboard** — Build admin-only pages for platform analytics and content moderation.
