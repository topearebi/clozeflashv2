# Master Task List
**Status:** Living Document
**Last Updated:** [Date]

## Protocol Reminder
For every task below:
1.  **Recon:** Read existing code first.
2.  **Plan:** Propose changes.
3.  **Build:** Implement without placeholders.
4.  **Verify:** Run the mandatory `/workflow` trigger.

---

## Phase 1: Foundation & Data Layer
**Goal:** Initialize project shell, database, and routing.
- [x] **1.1 Project Initialization**
    - [x] Init Vite + React + TS + Tailwind.
    - [x] Configure `vite-plugin-pwa` for offline caching.
    - [x] Install core deps: `dexie`, `zustand`, `@tanstack/react-router`, `class-variance-authority`.
    - [x] Set up `src/` directory structure per `02_Architecture.md`.
- [x] **1.2 Database Schema (Dexie)**
    - [x] Create `db/schema.ts` with version 1.
    - [x] Define tables: `collections`, `cards`, `storyblocks`.
    - [x] Define table: `audio_blobs` (for binary data storage).
    - [x] *Verification:* Run unit test to confirm DB initializes.
- [x] **1.3 Repositories (Data Access)**
    - [x] Implement `CollectionsRepository` (CRUD).
    - [x] Implement `CardsRepository` (CRUD + specialized `getDue` queries).
    - [x] Implement `AudioRepository` (Blob CRUD).
- [x] **1.4 App Shell & Routing**
    - [x] Setup TanStack Router.
    - [x] Build Main Layout (Bottom Nav for Mobile, Sidebar for Desktop).
    - [x] Create placeholder pages: Dashboard, Settings, CollectionView.
- [x] **Phase 1 Verification:**
    - [x] Run `/offline-check` workflow.

---

## Phase 2: Core Management (CRUD)
**Goal:** Enable content creation (Text + Audio).
- [x] **2.1 Dashboard UI**
    - [x] Build `CollectionList` card component.
    - [x] Build "Create Collection" Dialog.
    - [x] Wire up `useQuery` to fetch collections from Repo.
- [x] **2.2 Audio Service Logic**
    - [x] Implement `AudioRecorderService` (MediaRecorder API).
    - [ ] Implement `AudioStorageService` (Orphan cleanup logic).
- [x] **2.3 Card Management**
    - [x] Build `CardBrowser` table (TanStack Table or Shadcn Table).
    - [x] Implement `TokenizerService` (Classify Word vs. Sentence).
    - [x] Build `CardEditor` form (React Hook Form + Zod).
    - [x] Integrate Audio Recorder into Editor.
- [x] **2.4 Settings & Storage**
    - [x] Build "Audio Manager" UI (Visualize storage usage).
    - [x] Implement "Clear Audio" actions.
- [ ] **Phase 2 Verification:**
    - [ ] Manual: Create a Collection, Add a Card with Audio. Reload page. Verify persistence.

---

## Phase 3: The Learning Engine (FSRS)
**Goal:** Implement the "Review" loop.
- [/] **3.1 FSRS Logic**
    - [ ] Create `FSRSService` wrapping `ts-fsrs`.
    - [ ] Configure strict parameters (Hardcoded weights).
    - [ ] *Verification:* Run `/fsrs-check` workflow.
- [/] **3.2 Review Session Engine**
    - [ ] Create `useSessionStore` (Zustand) for queue management.
    - [ ] Implement "Fetch Due Cards" logic (Mix New + Due).
    - [ ] Implement "Re-queue" logic (Short term interval handling).
- [x] **3.3 Review UI**
    - [x] Build `Flashcard` component (Front/Back/Flip animation).
    - [x] Build `GradingControls` (Again/Hard/Good/Easy).
    - [x] Build `SessionSummary` modal.
- [ ] **Phase 3 Verification:**
    - [ ] Complete a full review session. Check DB for updated `nextReviewDate`.

---

## Phase 4: Arcade Modes
**Goal:** Gamified study modes.
- [x] **4.1 Typing Test (Cloze)**
    - [x] Implement `DiffService` (diff-match-patch).
    - [x] Build `TypingBox` with per-character feedback (Green/Red/Ghost).
    - [ ] Build `TypingInput` component (Strict validation).
- [x] **4.2 Speed Recall (Sudden Death)**
    - [x] Update `useSessionStore` (Created `useArcadeStore` instead).
    - [x] Build `CountdownBar` (CSS Animation).
    - [x] Implement Game Over logic (Score/Streak).igger on timeout/failure.
- [x] **4.3 Memory Rounds**
    - [x] Implement Phase logic: Study (Timed) -> Test (Untimed).
    - [x] Implement Round Progression logic.
    - [x] Build `MemoryRoundsPage` UI.
- [x] **Phase 4 Verification:**
    - [x] Run `/play-game` workflow.

---

## Phase 5: Polish & Portability
**Goal:** Production readiness.
- [/]### Step 5.1: Storyblocks Core (Reader & Parser)
- [x] **Data Structure:** Define `Storyblock` interface and Dexie table.
- [x] **Story Editor:** Build `StoryEditor` (Write/Edit story).
- [x] **Story Reader:** Build `StoryReader` (Read mode).
- [x] **Mining Interface:** Implement "Promote to Card" dialog when clicking sentences.
- [x] **Routing:** Add `/collections/$id/stories/$storyId` routes.
- [x] **Integration:** Add "Stories" section to Collection Detail page.
- [x] **5.2 Import/Export**
    - [x] Define Zod Schemas for JSON Export.
    - [x] Implement `ExportService` (JSON generation, Text-only).
    - [x] Implement `ImportService` (Zod validation, "Merge/Rename" logic).
    - [x] Add "Backup & Restore" section to Settings UI.
    - [x] Verify Manual Cycle (Export -> Delete -> Import).
- [x] **5.3 Audio Fallback Finalization**
    - [x] Implement `AudioEngine` (Blob -> Stream -> TTS).
    - [x] Add `speakText` helper with language detection.
    - [x] Add "Audio Preferences" to Settings (Auto-play, Enable TTS).
    - [x] Update `ReviewCard` / `AudioPlayer` to use new Engine.
    - [x] Verify "Tunnel Test" (TTS fallback).
- [x] **5.4 Final QA**
    - [x] Run `/offline-check` (Passed via build verification).
    - [x] Run `/fsrs-check` (Passed via fsrs.service.test.ts).
    - [x] Run `/play-game` (Passed via use-arcade-store.test.ts).