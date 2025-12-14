---
trigger: always_on
---

# 03_Workflow_Roadmap.md

## Phase 1: Foundation & Data Layer
**Goal:** Initialize the project shell, local database schema, and routing structure. The app should be runnable but empty.

1.  [ ] **Project Setup:**
    * Initialize Vite + React + TypeScript + Tailwind.
    * Configure `globals.css` with CSS variables for theming (supporting Dark Mode).
    * Install core libraries: `dexie`, `zustand`, `@tanstack/react-router`, `@tanstack/react-query`, `class-variance-authority`.

2.  [ ] **Database Schema (Dexie.js):**
    * Define `schema.ts` with versioning.
    * **Collections Table:** `id` (UUID), `name`, `ttsVoiceId`.
    * **Cards Table:** `id`, `collectionId` (Index), `status` (Index: New/Seen/Mastered), `nextReviewDate` (Index), `type` (Word/Sentence).
    * **Storyblocks Table:** `id`, `collectionId`, `content`, `linkedCardIds`.
    * **Audio Blobs Table:** Separate table for binary data to keep queries fast. `id`, `blob`, `size`, `mimeType`.

3.  [ ] **Repositories (Data Access Layer):**
    * Implement `CollectionsRepository`: `getAll()`, `create()`, `delete()` (cascade delete cards).
    * Implement `CardsRepository`: `getByCollection()`, `getById()`.
    * **Constraint:** Ensure all IDs are generated client-side using `uuid`.

4.  [ ] **App Shell & Routing:**
    * Set up TanStack Router.
    * Routes: `/` (Dashboard), `/settings`, `/collection/$collectionId`.
    * Implement the Bottom Navigation Layout.

> **Verification:** Run `vitest` with `fake-indexeddb` to ensure schema initializes and tables can accept data.

## Phase 2: Core Content Management (CRUD)
**Goal:** Enable users to create Collections and Cards, and manage Audio.

1.  [ ] **Dashboard UI:**
    * Build `CollectionList` card components showing stats (New/Due).
    * Implement "Create Collection" Dialog.

2.  [ ] **Audio Service (Logic):**
    * Implement `AudioRepository` to handle saving/retrieving blobs.
    * Implement `AudioRecorderService` (MediaRecorder API) to capture microphone input.

3.  [ ] **Card Management:**
    * Build **Card Browser** (Data Table) with filters.
    * Build **Card Editor**:
        * Inputs: Target, Native, Meta.
        * **Audio Control:** Integrate Recorder + File Upload + TTS Preview.
    * **Tokenizer:** Implement helper to auto-classify Word vs. Sentence (>3 tokens) on save.

4.  [ ] **Audio Storage Manager:**
    * Build the Settings UI to visualize storage usage (Text vs. Audio) and delete audio by collection .

> **Verification:** Create a collection, add a card with a recorded audio clip, and verify the Blob persists in Dexie after a page reload.

## Phase 3: The Learning Engine (FSRS)
**Goal:** Implement the "Review" study mode with the FSRS algorithm.

1.  [ ] **FSRS Service:**
    * Initialize `ts-fsrs` with the hardcoded weights defined in the PRD.
    * Implement `calculateNextReview(card, rating)` pure function.

2.  [ ] **Review Session Store (Zustand):**
    * Manage the queue: Fetch `Due` + `New` cards.
    * **Re-queue Logic:** Implement logic to re-insert cards into the *current* session if the interval < session duration.

3.  [ ] **Review Mode UI:**
    * **Flashcard:** Front (Text) -> Flip -> Back (Text + Audio + Grading Buttons).
    * **Audio Behavior:** Auto-play audio *only* on the back side.
    * **Grading:** Buttons (Again/Hard/Good/Easy) trigger the FSRS update.

> **Verification:** Complete a review session. Check Dexie to ensure `nextReviewDate` and `stability` fields are updated correctly based on the rating.

## Phase 4: Arcade Modes & Games
**Goal:** Implement the activity-based study modes.

1.  [ ] **Typing Test (Cloze):**
    * **Logic:** Select "Seen" & "Mastered" cards (Oldest first).
    * **Validation:** Strict string matching.
    * **Sticky Cloze:** If failed, lock the specific word segment for future tests.

2.  [ ] **Speed Recall (Sudden Death):**
    * **Timer:** Implement 5-second countdown per card in `useSessionStore`.
    * **Loop:** Infinite queue until failure.
    * **UI:** Show High Score and visual timer bar.

3.  [ ] **Memory Rounds:**
    * **State Machine:** Phase 1 (Study/Timed Exposure) -> Phase 2 (Test/Untimed Input).
    * **Progression:** If accuracy > threshold, increase Round # (Decrease time, increase count).

> **Verification:** Play "Speed Recall". Let the timer run out. Ensure the session ends and the high score is tracked locally.

## Phase 5: Polish, Portability & Reading
**Goal:** Storyblocks, Data Safety, and Final UX.

1.  [ ] **Storyblocks:**
    * Build `StoryblockEditor` (Drag & drop sentences).
    * Build `ReaderView` (Toggle Native/Meta, Play Audio Block).
    * Implement "Promote to Card" action.

2.  [ ] **Import/Export Service:**
    * **Export:** Generate JSON (Structure) or ZIP (Structure + Audio Blobs).
    * **Import:** Use **Zod** schema to validate JSON. Implement "Destructive" vs "Merge" strategies.

3.  [ ] **Audio Fallback Chain:**
    * Finalize `Howler.js` wrapper to handle the priority: Stream -> File -> Recording -> TTS.
    * Implement `window.speechSynthesis` integration for TTS.

4.  [ ] **Storage Safety:**
    * Implement the "Soft Warning" banner when storage usage > 80%.

> **Verification:** Export a collection with audio. Delete the collection. Import the backup. Verify all cards and audio play correctly.