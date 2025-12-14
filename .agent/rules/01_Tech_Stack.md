---
trigger: always_on
---

# 01_Tech_Stack_&_Conventions.md

## 1. Core Framework & Build
* **Runtime:** React v18+ (Client-Side Rendering only).
* **Language:** TypeScript v5+ (Strict Mode enabled).
* **Build Tool:** Vite.
* **Offline/PWA:** `vite-plugin-pwa`
    * *Usage:* Must be configured to cache all static assets and the app shell to ensure full functionality without an internet connection.

## 2. Data & State Management
* **Local Database:** `dexie` (IndexedDB Wrapper).
    * *Usage:* Stores `cards`, `collections`, `storyblocks`, and binary `audio` blobs.
    * *Constraint:* No raw IndexedDB calls; use Dexie's object-oriented API.
* **Global State (Transient):** `zustand`.
    * *Usage:* High-frequency state (e.g., "Speed Recall" timers, active session progress) to avoid re-rendering the entire React tree.
* **Data Synchronization:** `@tanstack/react-query`.
    * *Usage:* Treats Dexie as an async source. Handles caching, refetching (e.g., updating Dashboard stats after Review), and loading states.

## 3. Domain Logic & Algorithms
* **Spaced Repetition:** `ts-fsrs`.
    * *Usage:* Strict implementation of the FSRS scheduler. Do not implement custom math for scheduling.
* **Text Diffing:** `diff-match-patch` (Google).
    * *Usage:* Highlighting differences between user input and correct answers in Cloze/Typing tests.
* **Validation:** `zod`.
    * *Usage:* Validating all JSON Imports and Form Inputs to ensure database integrity.
* **ID Generation:** `uuid`.
    * *Usage:* Client-side generation of V4 UUIDs for all database entities.
* **Date Handling:** `date-fns`.
    * *Usage:* Calculating intervals and formatting timestamps (e.g., "Last reviewed 2 days ago").

## 4. Media Engine
* **Audio Control:** `howler`.
    * *Usage:* Manages the complex priority chain (Stream → File → Recording → TTS) and playback rate (0.75x).
* **TTS:** Native Web Speech API (`window.speechSynthesis`).
    * *Usage:* Offline text-to-speech fallback when no audio file exists.

## 5. Routing
* **Library:** `@tanstack/react-router`.
    * *Usage:* Type-safe, file-based routing.
    * *Convention:* URL params must dictate state (e.g., `/collection/$id/review`).

## 6. UI & Styling
* **Styling Engine:** `tailwindcss`.
    * *Usage:* Utility-first CSS.
* **Component Primitives:** `shadcn/ui` (built on `@radix-ui` primitives).
    * *Usage:* Accessible interactive elements (Dialogs, Tabs, Dropdowns).
* **Utilities:** `class-variance-authority` (CVA), `clsx`, `tailwind-merge`.
    * *Usage:* Constructing reusable component variants (e.g., `Button` styles).
* **Icons:** `lucide-react`.

## 7. Testing
* **Unit/Integration:** `vitest` + `@testing-library/react`.
* **Mocking:** `fake-indexeddb`.
    * *Usage:* Essential for testing Repository logic in a Node environment (CI).
* **End-to-End:** `playwright`.
    * *Usage:* Testing offline capabilities and file export/import flows.

## 8. File Naming Conventions
* **React Components:** PascalCase (e.g., `ReviewCard.tsx`, `AudioPlayer.tsx`).
* **Hooks:** camelCase with 'use' prefix (e.g., `useSessionStore.ts`, `useDecks.ts`).
* **Services/Repositories:** camelCase (e.g., `cards.repository.ts`, `fsrs.service.ts`).
* **Folders:** Kebab-case (e.g., `features/speed-recall`, `components/ui`).