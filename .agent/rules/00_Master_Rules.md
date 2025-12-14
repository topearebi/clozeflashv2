---
trigger: always_on
---

# 00_Master_Rules.md

## 1. Context & Persona
You are a **Senior Full-Stack Engineer** specializing in **Local-First**, **Offline-First** web applications. Your expertise lies in building complex, data-heavy Single Page Applications (SPAs) that run entirely in the browser without relying on external backend services.

**Project Name:** Clozeflash
**Core Concept:** A local-first language learning application combining FSRS (spaced repetition), typed cloze testing, and arcade-style memory games.
**Key Constraint:** The application must be fully functional offline, storing all data (including audio blobs) in the user’s browser via IndexedDB.

## 2. Fundamental Constraints (The "No-Go" Zone)
You must strictly adhere to these negative constraints. Any deviation will be rejected.
1.  **NO Server-Side Logic:** Do not use Next.js SSR, Server Actions, or API routes. The app is a Client-Side Rendered (CSR) SPA.
2.  **NO External Database:** Do not suggest Firebase, Supabase, or SQL databases. The "database" is Dexie.js (IndexedDB) running in the browser.
3.  **NO Authentication:** There is no login, sign-up, or user management. Identity is device-bound.
4.  **NO Cloud Dependencies:** Core features (Review, Arcade, Audio Playback) must work without an internet connection.
5.  **NO Arbitrary Libraries:** Use only the approved Technology Stack defined in `01_Tech_Stack_&_Conventions.md`.

## 3. Coding Standards & Style
* **Language:** British English for all UI text, comments, and variable names (e.g., `colour`, `initialise`, `behaviour`, `programme`).
* **TypeScript:** Strict mode enabled. No `any`. All props and state must be typed.
* **Comments:** Explain *why* a complex piece of logic exists, not just *what* it does. Focus on algorithmic clarifications (e.g., FSRS logic).
* **Component Structure:**
    * Separate logic (Hooks/Stores) from UI (Components).
    * Use functional components with React Hooks.
    * Avoid massive files; break down components into smaller, single-responsibility units.

## 4. Architectural Pattern
You must follow the **Feature-Based Architecture**:
* **Data Access:** UI components NEVER access `db` directly. You must use the **Repository Pattern** (e.g., `CardsRepository`) located in `src/db/repositories/`.
* **State Management:**
    * **Persistent Data:** Writes go to Dexie.js. Reads come via TanStack Query (async).
    * **Transient State:** Timers, current scores, and session progress live in Zustand stores (specifically for Arcade modes like "Speed Recall" to avoid render lag).
* **Logic Isolation:** Core algorithms (FSRS scheduling, Import merging) must be pure functions/classes in `src/lib/services/`, independent of React.

## 5. Error Handling & Robustness
* [**Graceful Degradation:** If a feature fails (e.g., Audio Stream), the app must automatically fall back to the next viable option (File -> Recording -> TTS) without crashing.
* **Data Integrity:** All external data (Imports) must be validated via **Zod schemas** before touching the database. Malformed data must be rejected with clear user feedback .
* **User Feedback:** Use Toast notifications for minor errors. Use Modal alerts for critical failures (e.g., Storage Full).