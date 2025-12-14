## 1\. Overview

### 1.1 Product summary

Clozeflash is a local‑first language learning application that combines spaced‑repetition flashcards, typed cloze testing, and reading/story modes into a single experience. It stores all data in the user’s browser, lets users manage collections of cards and storyblocks per language, and supports sharing via export/import rather than a central server. The app uses a modern SRS algorithm (FSRS) for Review mode while offering separate arcade‑style modes (Typing Test, Speed Recall, Memory Rounds) that focus on active recall and motivation without altering core scheduling.

### 1.2 Problem statement

Language learners currently juggle multiple tools for spaced repetition, cloze practice, and extensive reading, leading to fragmented workflows and duplicated effort. Existing solutions often lock users into centralized ecosystems, limit offline use, or make it difficult to share complete study sets with others. There is a gap for a single, local‑first tool that supports rich card structures, flexible study modes, and easy sharing, while keeping learners in control of their data and content.

### 1.3 Goals and success metrics

* Goal 1 – Unify core workflows  
  Provide one environment where learners can create cards, read/listen to storyblocks, and practice recall via multiple modes without switching apps.​  
  * Metric: Percentage of active users who use at least two different study modes plus Storyblocks in a given week.  
* Goal 2 – Support durable, efficient learning  
  Use FSRS‑based Review and focused cloze modes to improve long‑term retention and active recall of vocabulary and sentences.​  
  * Metrics: Average retention rate on Review cards at 7/30 days; proportion of cards reaching and maintaining Mastered status over time.  
* Goal 3 – Empower local ownership and sharing  
  Keep content and progress local‑first while making it easy to move collections between devices or users through export/import.​  
  * Metrics: Number of successful backup/restore or collection export/import actions per month; percentage of users with at least one backup/export configured.  
* Goal 4 – Keep sessions engaging and low‑friction  
  Offer fast, focused sessions (Review, Typing Test, Speed Recall, Memory Rounds) that fit into short time blocks and feel rewarding to repeat.​  
  * Metrics: Median session length, number of sessions per user per week, and repeat usage of arcade modes (e.g., users launching an arcade mode ≥2 times per week).

  ### 1.4 Out of Scope

  ### 1.5 Stakeholders and roles

  ## 2\. Users and use cases

  ### 2.1 Target users / personas

  ### 2.2 Primary use cases

  ### 2.3 User journeys (high level)

  ## 3\. Product concept

  ### 3.1 High‑level product description

  ### 3.2 Local‑first data model (browser storage, export/import)

  ### 3.3 Content model summary (Collections, Cards, Storyblocks)

  **Collections**

  Collections are user-defined containers that organize cards and storyblocks by language or topic. Each collection has unique naming, TTS voice settings (queried from device voices with preview), and aggregated stats from its contents (total cards/blocks, new/due/reviewed/mastered). They serve as the scope for study sessions, exports, and imports (destructive/non-destructive with duplicate handling). Cards and storyblocks belong to exactly one collection; collection name is always visible on cards.

  **Cards**

  Cards are the core study unit with required fields (target language front, native back) and optional fields (meta-information for scripts/transliterations, description notes, audio). Classified as Word (≤3 tokens/characters globally, via language-adaptive tokenization) or Sentence (\>3). Status progresses New → Seen (first encounter in Review/Typing Test) → Mastered (5 consecutive correct in Typing Test); no regression to New, but Mastered drops to Seen after 2 failures. Unique within collection by target string (case-insensitive); duplicates prevented unless overridden. Audio uses recorded/TTS fallback per collection settings; speaker button always available.

  **Storyblocks**

  Storyblocks are sequences of sentence cards forming readable "pages" within a single collection. Created via manual entry, existing card assembly, or tab-separated import; sentences share the underlying card (edits propagate everywhere). Display toggles target-only, target+native, meta on/off; descriptions hidden until individual card tap. Audio plays sequentially (recorded/TTS fallback, slow-play option). No stats or SRS integration; promote sentences to standalone cards for study. Purely for reading/listening enjoyment.

### 

### 3.4 Study modes summary

Study modes combine spaced repetition with active recall and arcade‑style practice.

* Learn – Review (Flashcard SRS)  
  * An Anki‑style flashcard mode that uses the FSRS algorithm to schedule and present new, review, and mastered cards.  
  * Users flip cards and self‑grade; FSRS updates the next review time.  
* Learn – Test (Cloze Practice)  
  * A typed cloze mode for Encountered and Mastered cards, independent of FSRS scheduling.  
  * Answers are strictly validated, with "sticky cloze" logic for failed sentences.  
* Arcade – Speed Recall  
  * A sudden‑death, per‑card timed cloze drill over Encountered and Mastered cards.  
  * The mode is infinite until a wrong answer or timeout occurs.  
* Arcade – Memory Rounds  
  * A multi‑round "study then recall" mode over all card types.  
  * Users view a set of cards, then face untimed cloze prompts; passing accuracy thresholds advances the user to harder rounds.

  Study modes combine spaced repetition with active recall and arcade-style practice, each with clear rules and separation from scheduling logic.​

  **Review (flashcard SRS)**

  Learn/Review is an Anki-style flashcard mode that uses the FSRS algorithm to schedule and present new, review, and mastered cards. Users flip cards and self‑grade with four buttons (Again/Hard/Good/Easy); FSRS updates next review time and ease factor, and can re‑queue cards within the same session when appropriate. Sessions are queue‑based (user-set size, default 20), can span one or multiple collections while respecting per‑collection daily new‑card limits, and show a simple progress bar and per‑session count.​

  **Test (cloze practice)**

  Typing Test is a typed cloze mode for Encountered and Mastered cards only, independent of FSRS scheduling. Users choose how many cards to test; selection prefers the oldest reviewed cards. Answers are strictly validated (case-insensitive but accent/punctuation‑sensitive), with “sticky cloze” for sentence failures (the same omitted word segment remains the target until correctly recalled); five consecutive correct answers promote Encountered cards to Mastered, while two consecutive failures demote Mastered cards back to Encountered.​

  **Speed Recall (Arcade)**

  Speed Recall is a sudden‑death, per‑card timed cloze drill over Encountered and Mastered cards that never touches FSRS data. Each card presents a target‑language cloze with a short fixed timer; the user types the answer under time pressure with slightly more tolerant validation. Any wrong or timed‑out answer ends the run, triggering a session summary (cards answered, average time, high score), while correct answers may be drawn again because the mode is effectively infinite until failure.​​

  **Memory Rounds (Arcade)**

  Memory Rounds is a multi‑round “study then recall” mode that works over all cards in the chosen scope (New, Seen, Mastered) without affecting FSRS or card status. Each round shows a small set of cards in sequence (target \+ native) for a shrinking per‑card display time, then tests them via untimed target‑language cloze prompts; users set a required accuracy threshold (e.g., 80–100%), and passing advances them to harder rounds (shorter display time, then more cards), while failing any round ends the session and shows aggregate metrics (rounds cleared, total correct/total, overall accuracy, best round size).


  ## 4\. Key features

  ### 4.1 Collections

  #### 4.1.1 Summary

  Collections are user-defined containers for organizing cards and storyblocks around a specific language or topic. They serve as the primary scope for study sessions, stats tracking, TTS configuration, and content sharing.

  #### 4.1.2 Purpose and value

* Organize study materials by language/topic while providing unified stats, study scoping, and TTS settings.  
* Enable easy sharing of complete study sets (cards \+ storyblocks \+ progress) via export/import.  
* Support flexible content management without system-enforced validation beyond duplicate prevention.

  #### 4.1.3 Core capabilities

* Creation and identity  
  * User-defined unique names (no duplicate collection names).  
  * Container for cards and storyblocks; no system validation on card language/content.  
  * Default TTS inherited from browser locale (user can override via collection TTS selector).  
* Content lifecycle  
  * Cards/storyblocks created within existing collections only.  
  * Storyblock-promoted cards automatically join the storyblock's collection.  
  * Storyblocks can be copied/moved between collections (no stats to preserve).  
* Study scoping  
  * All study modes (Learn, Test, Arcade) support collection-specific ("Learn Collection X") and global ("Learn All") sessions using identical queue logic.  
  * "Learn All" randomly selects due new cards across collections, respecting per-collection daily goals.

  #### 4.1.4 Stats and aggregation

* Computed real-time from active (non-deleted) cards only:  
  * Total cards/blocks, new cards, due for review (SRS from Learn/Test only), reviewed today (x/n), mastered cards (x/n).  
  * Recommended addition: Last activity date (helps prioritize stale collections).  
* Due cards based on SRS scheduling from Learn/Test sessions (Arcade excluded).

  #### 4.1.5 Sharing and data management

* Export (with/without progress):  
  * Includes cards, storyblocks, SRS history, storyblock order, TTS settings (BCP-47 codes).  
  * Imported TTS voice unavailable → closest match or browser default (with notification).  
* Import modes:  
  * Destructive: replace entire collection.  
  * Non-destructive: merge with card-level duplicate detection (user chooses allow/deny duplicates).  
  * Storyblock duplicates permitted.

  #### 4.1.6 TTS configuration

* Single TTS voice/language per collection (no multi-language collections).  
* Device voice picker queries available TTS engines; preview before selection.  
* Fallback: collection TTS → browser locale (no app-wide default).

  #### 4.1.7 UI and access

* Dashboard: Collection cards show confirmed stats \+ last activity date; "Create/Import" button above list.  
* Navigation: Collection → Card browser \+ Storyblocks tab.  
* Empty collections visible but block study sessions ("No cards available").

  #### 4.1.8 Data operations

* Reset progress: All cards → New status (storyblocks unaffected).  
* Delete: Permanently removes collection \+ all cards/storyblocks (with warning).  
* No artificial size limits; browser storage errors surfaced clearly to user.

  #### 4.1.9 UX notes

* Duplicate collection names prevented; card duplicates within collection prevented (user override).  
* TTS configuration streamlined at collection level (no card-level overrides).  
* Clear warnings for destructive actions (delete, reset, destructive import).

  ### 4.2 Cards

  #### 4.2.1 Summary

  Cards are the core study unit, representing words or sentences with target/native text, optional meta-information, notes, and audio. Word cards focus on vocabulary; sentence cards enable contextual learning and cloze testing.

  #### 4.2.2 Purpose and value

* Support both isolated vocabulary practice and contextual sentence learning in a single flexible structure.  
* Enable rich study experiences (flashcard, cloze, timed arcade) through consistent field usage across modes.  
* Accommodate complex languages (multiple scripts, no spaces) via tokenization and meta-information.

  #### 4.2.3 Core structure and classification

* Required fields: Front (target language), Back (native language).  
* Optional fields: Meta-information (e.g., Hanzi+Pinyin), Description (notes), Audio.  
* Classification (global rule):  
  * Word card: ≤3 tokens/characters (rough estimate to avoid full-sentence recall for beginners).  
  * Sentence card: \>3 tokens/characters.  
* Tokenization: Language-adaptive tokenization for languages without spaces (accuracy optimized per collection/language).  
* Uniqueness: Cards are unique within a collection based on target language string (case-insensitive, trimmed). Duplicates prevented with explicit user override.

  #### 4.2.4 Status and progress

* Status states: New → Seen → Mastered.  
  * New → Seen: first encounter in any study/test/arcade session.  
  * Seen → Mastered: 5 consecutive correct answers via SRS algorithm in Test mode (Arcade excluded to avoid false positives).  
  * Regression: Mastered → Seen after 2 consecutive wrong answers; never regresses to New.  
* Individual controls: Users can reset revision history for any single card.

  #### 4.2.5 Study behaviors

* Learn mode: 50/50 bi-directional (Recognition/Recall), configurable globally. Audio on answer side only.  
* Cloze testing (Test/Arcade modes):  
  * Word cards: full target text omitted.  
  * Sentence cards: random position, 1 omission (4-8 tokens), 2 consecutive omissions (9+ tokens).  
* Collection context: Collection name always visible on cards, especially in multi-collection sessions.

  #### 4.2.6 Audio and TTS

* Playback: Speaker button on every card triggers audio (recorded first, TTS fallback).  
* TTS tagging: Set at collection level via device voice picker (queries available TTS voices/languages).  
  * Card-level override not supported (streamlined UX).  
  * No collection tag → user's default language.  
  * Preview available in collection TTS selector.

  #### 4.2.7 Creation, editing, and validation

* Manual creation or promotion from Storyblocks (promoted cards start clean, no inherited stats).  
* Bulk operations: delete, copy, move to new collection (no bulk field editing).  
* Validation: Front/Back required; no empty cards; generous sentence limit (255 characters recommended).  
* No cards with only meta-information (meta is truly optional).

  #### 4.2.8 UX notes

* Clear visual distinction between word vs sentence cards where relevant (stats, filters, cloze behavior).  
* Duplicate prevention with clear override UX.  
* Collection name as persistent UI element maintains context awareness.

  ### 4.3 Storyblocks (reading / listening blocks)

  #### 4.3.1 Summary

  Storyblocks are blocks of text (similar to “pages” or short stories) composed of multiple sentence cards within a single collection. They let users read and listen to connected text in their target language without directly engaging the spaced‑repetition study system.

  #### 4.3.2 Purpose and value

* Provide a way for users to “enjoy the fruits of their learning” through coherent reading and listening experiences in the target language.  
* Reuse existing sentence cards as part of longer texts while allowing interesting sentences to be promoted into standalone cards for study.  
* Support rich reading workflows (manual creation, import, reuse of cards) without complicating core study modes.

  #### 4.3.3 Structure and scope

* A Storyblock belongs to exactly one collection and can only contain sentence cards from that collection.  
* Each sentence in a Storyblock is a sentence card with the standard fields (target, native, meta, description, audio, status).  
* The same sentence card can appear in multiple Storyblocks, and editing that card updates it everywhere it is used.

  #### 4.3.4 Creation and editing

  Users can create and edit Storyblocks in three ways:  
* Manual entry  
  * Add sentences one by one, manually defining sentence boundaries and filling in target, native, and meta fields.  
* From existing cards  
  * Search or browse sentence cards in the collection and insert selected cards into a Storyblock.  
* Import / paste  
  * Import a tab‑separated text file where each line represents a sentence with target, native, and meta columns.

  Editing behavior:

* Users can reorder sentences within a Storyblock in a dedicated Storyblock editor.  
* Editing a sentence card from within a Storyblock updates that card everywhere it appears in the collection (including other Storyblocks and any promoted standalone use).

  #### 4.3.5 Reading and listening experience

* Display modes  
  * Users can toggle what is visible when viewing a Storyblock:  
    * Target language only.  
    * Target \+ native translation.  
    * Meta information on/off.  
  * Card descriptions are hidden in full‑block view but shown when a user opens an individual sentence card.  
* Audio playback  
  * Users can “Play block” to hear all sentences in order; audio for each card is played sequentially without overlap.  
  * For each sentence, if recorded/uploaded audio exists, it is used; otherwise, the system falls back to TTS using the card/collection language tag.  
  * A “slow playback” option is available for Storyblock audio, applied consistently across sentences (no extra per‑sentence controls beyond play and slow‑play).

  #### 4.3.6 Relationship to study and stats

* Storyblocks do not have their own progress or stats; they are not part of the Learn/Test scheduling system.  
* Reading or listening to a Storyblock does not affect SRS intervals,   
* Users can promote any sentence card from a Storyblock to a standalone collection card for inclusion in study sessions. Once promoted, that card begins accumulating normal review history and stats in Learn/Test modes.

  #### 4.3.7 UX and interaction notes

* Storyblocks are accessed from within a collection (e.g., a “Stories” or “Blocks” tab), reinforcing that they are collection‑scoped.  
* In reading mode, the UI emphasizes continuous text flow, with lightweight indications that sentences are individually selectable cards.  
* Promoting a sentence to a standalone card should be a low‑friction action (e.g., one tap/click), with clear feedback that the sentence is now available in study sessions.

### 4.4 Study sessions

#### 4.4.1 Review (flashcard spaced repetition)

##### 4.4.1.1 Summary

Review mode is an Anki‑style flashcard session that uses the FSRS spaced‑repetition algorithm to schedule and present new, review, and mastered cards from one or more collections. It is a non‑input, flip‑and‑grade experience with audio support on the answer side.

##### 4.4.1.2 Purpose and value

* Provide the primary spaced‑repetition flow for consolidating vocabulary and sentences over time.  
* Keep cognitive load low by using a familiar flashcard pattern (see → think → flip → grade) without requiring typed answers.  
* Ensure efficient long‑term retention via FSRS‑based scheduling rather than ad‑hoc review.​

  ##### 4.4.1.3 Session scope and queue

* Review sessions pull cards that are due according to the FSRS schedule, including mastered cards that have become due.  
* Queue size is fixed per session based on a user‑configurable limit (default 20 cards).  
* In multi‑collection sessions (“Review All”), cards are selected randomly across all due/new cards while respecting each collection’s daily new‑card goal.

  ##### 4.4.1.4 Scheduling and grading (FSRS)

* **Algorithm:** Uses FSRS (Free Spaced Repetition Scheduler) to determine next review dates and ease factors.  
* **Configuration:**  
  * **Hardcoded Defaults:** Advanced parameters (weights, decay rates) are fixed in the code to ensure stability and are not user‑configurable.  
  * **User‑Selectable Retention:** Users may select a "Target Retention Rate" in the collection settings (Range: 0.70 – 0.95; Default: 0.90). The algorithm calculates intervals to meet this specific probability of recall.  
* **Grading:** Uses four buttons: Again, Hard, Good, Easy.  
* **Re-queueing:** If a graded card’s next review time falls within the current session window, it is re‑inserted into the session queue.

  ##### 4.4.1.5 Review flow and bi‑directionality

* Each card is presented in one of two orientations:  
  * Recognition: show target text → on flip, show meaning and audio.  
  * Recall: show meaning → on flip, show target text and audio.  
* Bi‑directionality:  
  * Global toggle to enable/disable; when enabled, orientations are applied in a 50/50 split over time.  
* Review mode is non‑input: users think of the answer, then flip and self‑grade via the four buttons.

  ##### 4.4.1.6 Audio and UI behavior

* Card display:  
  * Front side: text only (no audio) in the selected orientation.  
  * Back side: answer text, grading buttons, and audio controls.  
* Audio:  
  * Audio auto‑plays after flip (answer side) using recorded audio if available, otherwise TTS based on collection TTS settings.  
  * Controls: play/pause and a “slow playback” button (turtle icon) on the answer side.  
* UI feedback:  
  * Session progress bar showing cards reviewed this session (x/n).  
  * Collection name is always visible on the card, especially in multi‑collection sessions.

  ##### 4.4.1.7 Session lifecycle and edge cases

* Session ends when the session queue is empty (no more due or new cards in that session).  
* Mid‑session stats: simple “cards reviewed this session (x/n)”; more detailed analytics are out of scope for MVP.  
* Session state (queue and progress) is saved if the user leaves the session or app, allowing resume later.  
* When there are no due or new cards available to fill a session, the user sees a friendly message and is encouraged to explore alternatives such as Storyblocks, Test mode, or Arcade modes.  
* All behavior works fully offline using local data and FSRS calculations on the client.

  #### 4.4.2 Test (Cloze Practice)

  ##### 4.4.2.1 Summary

  Typing Test is an active‑recall cloze practice mode where the user types missing target‑language text on previously encountered cards. It uses a custom selection strategy independent of FSRS scheduling and focuses on accuracy rather than scheduling future reviews.​

  ##### 4.4.2.2 Purpose and value

* Provide a higher‑effort, typed recall mode to complement passive Review, strengthening production skills.  
* Let users periodically “stress‑test” their knowledge on cards they have already seen, without disturbing the FSRS schedule.

  ##### 4.4.2.3 Card scope and selection

* Eligible cards: all Encountered (Seen) and Mastered cards in the chosen scope (collection or All Collections), excluding New cards.  
* When starting a session, the user chooses how many cards to test (e.g., 10, 20, 30).  
* Selection preference:  
  * Cards are sampled at random from the eligible set, but priority is given to cards with the furthest last‑review date (i.e., the oldest seen/mastered cards) until the requested session size is reached.  
* Typing Test does not change FSRS due dates or review scheduling; it uses FSRS timestamps only for card selection priority.​

  ##### 4.4.2.4 Effect on status and mastery

* FSRS data (ease, next review date) is not updated by Typing Test results.  
* Status changes within this mode:  
  * An Encountered card becomes Mastered after 5 consecutive correct answers in Typing Test.  
  * A Mastered card is downgraded back to Encountered after 2 consecutive incorrect answers in Typing Test.  
* New cards are never included in Typing Test; they must first be seen in Review mode.

  ##### 4.4.2.5 Answer format and validation

* **Input:** Always typed open input for MVP.  
* **Mobile Input Strategy:**  
  * The application relies on the native device keyboard.  
  * Users are responsible for switching their mobile keyboard to the target language (e.g., via the globe icon on iOS/Android).  
  * No custom in‑app keyboard or "word bank" is provided for this mode.  
* **Validation:** Strict, case‑insensitive string match. Accents and punctuation must be correct.  
  * 

  ##### 4.4.2.6 Sticky cloze behaviour

* For sentence cards, if the user answers incorrectly, the specific omitted target word (or consecutive words) for that card becomes “locked” for Typing Test.  
* A locked cloze cannot be considered passed until the user types that exact target word segment correctly at least once in Typing Test.  
* While locked, the same target segment continues to be omitted when that sentence card appears in Typing Test sessions, ensuring focused practice on the problematic word or phrase.

  ##### 4.4.2.7 Feedback and scoring

* After submission, the user sees:  
  * Their answer vs the correct answer, with differences highlighted.  
  * Immediate correct/incorrect feedback per item.  
* Session score:  
  * At the end (and optionally during the session), show total correct / total attempted (e.g., 17/20).  
  * No long‑term leaderboard or history in MVP; this remains a self‑assessment tool.

  ##### 4.4.2.8 Audio behavior

* Audio is not played before the answer (to avoid giving hints).  
* After answer submission and feedback display, audio is available:  
  * Uses recorded audio if present, otherwise TTS based on collection TTS settings.  
  * Standard play \+ slow‑play controls (as in Review), on the feedback view.

  ##### 4.4.2.9 Session lifecycle

* At session start: user selects scope (collection / all) and number of cards.  
* Session ends once the selected number of cards has been tested once (no intra‑session re‑queue for failed cards in MVP).  
* Pause/resume: session state (remaining cards and results so far) is saved if the user leaves, and can be resumed later.

#### 4.4.3 Speed Recall (Arcade)

##### 4.4.3.1 Summary

Speed Recall is an arcade-style, timed cloze mode where the user types missing target-language text under a strict per-card time limit. The session continues indefinitely until the user answers a card incorrectly or chooses to stop, and it does not affect spaced-repetition scheduling.

##### 4.4.3.2 Purpose and value

* Provide a high-intensity recall drill to test how quickly and accurately users can produce known words and phrases under pressure.  
* Offer a “game-like” mode with highscores and streaks that motivates rapid practice without touching FSRS data or card statuses.​

  ##### 4.4.3.3 Eligible cards and selection

* Eligible cards: Encountered (Seen) and Mastered cards only; New cards are excluded.  
* Card selection: each question draws a random card from the eligible pool; passed cards may reappear because the mode is infinite.  
* There is no pre-exposure phase; the user sees each card directly as a cloze prompt with a countdown timer.

  ##### 4.4.3.4 Answer format and timing

* Input: typed cloze, same omission rules as Typing Test (word cards \= full target word; sentence cards \= 1–2 consecutive omitted words according to global rules).  
* Timer: each card has a short, fixed time window (e.g., 5 seconds) to answer; this may be user-configurable in settings if needed for accessibility and typing speed.  
* On timeout: the answer is treated as incorrect, the correct solution is shown, and the session ends.

  ##### 4.4.3.5 Validation and feedback

* Validation: more forgiving than Typing Test.  
  * Case-insensitive; minor spacing, accent, or punctuation errors may be tolerated (implementation details in SRS).  
* After each answer (or timeout), show:  
  * User’s input and the correct answer, with differences highlighted.  
  * A brief correct/incorrect indication before moving on or ending the session.

  ##### 4.4.3.6 Audio and display options

* Orientation: always target-language cloze; the user types missing target-language text.  
* Translations: user can choose to show or hide the native-language translation alongside the cloze prompt.  
* Audio: user can choose whether the target-language audio auto-plays when the card appears, or keep the session silent; audio can also be played after answering using recorded/TTS audio and the same play/slow-play controls as other modes.

  ##### 4.4.3.7 Effect on SRS and stats

* FSRS independence: Speed Recall does not change FSRS scheduling, ease factors, or due dates and does not alter card status (New/Seen/Mastered).  
* Mode-local stats only: arcade data such as highscores, number of cards answered, and best streaks are tracked within this mode but do not affect core study statistics.

  ##### 4.4.3.8 Session lifecycle and metrics

* Session start: user chooses scope (collection or All Collections); the mode then runs until the user fails a card or manually exits.  
* Session end:  
  * Automatic when the user gives a wrong answer or times out on any card.  
  * Manual when the user chooses to stop early.  
* Session summary:  
  * Number of cards answered correctly in this run.  
  * Average time per card (based on submission time vs timer).  
  * Highscore comparison (e.g., “New best: 27 cards” or “Best: 35, Today: 19”).

#### 4.4.4 Memory Rounds (Arcade)

##### 4.4.4.1 Summary

Memory Rounds is a multi‑round “study then recall” arcade mode where users briefly study a small set of cards and then answer target‑language cloze questions on those same cards. Difficulty increases over rounds by shortening study time and eventually increasing the number of cards per round. This mode is independent of FSRS scheduling.

##### 4.4.4.2 Purpose and value

* Train short‑term and medium‑term memory by repeatedly encoding and recalling small sets of words/sentences under increasing difficulty.  
* Provide a structured, game‑like challenge that complements Review and Typing Test without modifying card statuses or SRS data.​

  ##### 4.4.4.3 Card pool and eligibility

* Eligible cards: all cards in the chosen scope (collection or All Collections), including New, Seen, and Mastered.  
* No special weighting by status; each round’s set is a true random sample from the full eligible pool.

  ##### 4.4.4.4 Round structure and difficulty

  Each round consists of two phases:  
* Study phase (timed exposure)  
  * The user sees N cards one by one.  
  * Each card shows both target‑language text and native‑language translation.  
  * Round 1: per‑card display time is 3 seconds by default.  
  * Display time decays by about 0.2 seconds per round until a minimum threshold (e.g., around 150 ms) is reached.  
  * User cannot pause during the study phase.  
* Test phase (untimed recall)  
  * The same N cards are tested in random order using target‑language cloze prompts (like Typing Test).  
  * The user is shown the native‑language side and must type the missing target‑language text.  
  * One card at a time; there is no timer in the test phase (unlimited thinking/typing time).

  Round size and progression:

* Round 1 uses a default of 10 cards; users can configure this default.  
* Once the minimum per‑card display time is reached, further difficulty increases by raising the round size (e.g., \+1 card per 2 successfully completed rounds).  
* There is currently no explicit maximum round size defined in the product scope.

  ##### 4.4.4.5 Accuracy threshold and advancement

* Before starting a session, the user sets a target accuracy threshold for each round (e.g., 80%, 90%, or 100%).  
* At the end of each round’s test phase, accuracy is computed as correct / total cards in that round.  
* If accuracy is below the chosen threshold in any round, the session ends (round failure).  
* If accuracy meets or exceeds the threshold, the user advances to the next, more difficult round (shorter study time and, after the minimum time is reached, larger round size).

  ##### 4.4.4.6 Answer format and validation

* Input format: identical to Typing Test.  
  * Word cards: user types the full target word.  
  * Sentence cards: one or two consecutive target words omitted; user types them as a single string.  
* Validation: strict but case‑insensitive (e.g., “Good” \= “good”), matching spelling, spacing, accents, and punctuation, since the test phase is untimed.

  ##### 4.4.4.7 Audio and display behavior

* Memory Rounds is a visual-only mode: no audio is played during either study or test phases.  
* Study phase: both target and native text are visible.  
* Test phase: native‑language prompt plus target‑language cloze; no audio hints.

  ##### 4.4.4.8 Effect on SRS and statuses

* Memory Rounds does not update FSRS scheduling, ease factors, or due dates, and does not change card status (New/Seen/Mastered).  
* New cards seen in this mode remain New; only Review/Typing Test affect learning statuses.

  ##### 4.4.4.9 Session lifecycle and metrics

* A Memory Rounds session ends when:  
  * The user fails a round by scoring below the target accuracy, or  
  * The user manually stops the session.  
* Session summary includes:  
  * Rounds cleared.  
  * Total cards answered correctly / total cards seen in the session.  
  * Overall accuracy percentage.  
  * Best round size achieved and effective “speed” (e.g., smallest per‑card display time reached).


  ### 4.5 Audio & TTS (high‑level capability, not implementation)

  #### 4.5.1 Summary

  Clozeflash supports card audio from three sources—user recordings, uploaded files/streams, and text‑to‑speech (TTS)—with consistent, collection‑scoped voice settings and predictable fallback rules. Audio enhances pronunciation and listening practice in study modes and reading views while remaining optional and non‑disruptive.​

  #### 4.5.2 Audio sou€rces and priority

* Users can attach one audio source per card for the target‑language text, chosen from:  
  1. Recorded audio captured via device microphone.  
  2. An uploaded local audio file.  
  3. A streaming URL to a publicly accessible audio file (e.g., from cloud storage or an audio host).  
* Playback priority per card:  
  1. If online and a valid audio URL is set → stream from URL.  
  2. Else, use uploaded file if present.  
  3. Else, use recorded audio if present.  
  4. Else, generate and play TTS based on card/collection TTS settings.  
* Every card with target text is eligible for TTS when no higher‑priority audio is available; if TTS cannot be generated or played, the user sees a visible error notification.

  #### 4.5.3 TTS configuration and fallback

* TTS is configured primarily at collection level via a voice picker that lists available voices using BCP‑47 codes and any extra metadata exposed by the device/browser.​  
* Per‑card overrides are supported for special cases (e.g., unusual words or exceptions), and take precedence over the collection‑level voice for that card.  
* Fallback rules:  
  * If the chosen voice is not available or TTS is not configured for the card/collection, Clozeflash automatically selects an alternate voice in the same language and notifies the user once.  
  * If no matching language is available, it falls back to the device’s default TTS voice.

  #### 4.5.4 When audio plays (by context)

* Card browser / details, Storyblocks (non‑study)  
  * Audio is always tap‑to‑play via a speaker button on the card/sentence; no auto‑play.  
  * In Storyblocks, users can play a whole block (sequential card audio) or an individual sentence via dedicated play buttons.  
* Review (flashcard SRS)  
  * No audio on the question side.  
  * On flip to the answer side, audio auto‑plays once using the card’s audio priority chain, with visible controls:  
    * Play/pause button at normal speed.  
    * Slow-play button (global factor 0.75×).  
  * Users can tap either button to replay audio while the answer side is visible.  
* Typing Test (Cloze Practice)  
  * No audio before answering.  
  * After submitting an answer and seeing feedback, a play button is available; users can replay audio as often as they like while on the feedback view.  
* Speed Recall  
  * When starting a session, users choose whether to include audio.  
  * If audio is enabled, the card’s audio auto‑plays once as the card appears during the countdown; no slow‑play in this mode.  
* Memory Rounds  
  * No audio in either study or test phases; Memory Rounds is purely visual.

  #### 4.5.5 Controls, caching, and offline behavior

* There is no global “audio on/off” switch; audio behavior is governed by per‑mode rules plus per‑collection/per‑card TTS configuration.  
* Slow playback uses a single global slow‑speed factor of 0.75× wherever slow‑play is supported.  
* Generated TTS audio is cached per card in local storage (within device limits) to avoid repeated synthesis; recordings and uploads are stored locally as well.​  
* Clozeflash can integrate with external TTS services for niche languages; initial generation may require connectivity, but playback of recordings, uploads, and cached TTS must work offline.

  #### 4.5.6 Error and recovery behavior

* If an audio source fails (missing file, unreachable URL, TTS error, unavailable voice), Clozeflash:  
  * Attempts the next source in the priority chain where applicable.  
  * Shows a small inline notification (e.g., “Audio unavailable; using TTS” or “No audio available”) when it cannot provide any audio.


  ### 4.6 Settings & Data Management (backup, restore, reset)

#### 4.6.1 Audio Storage Manager

##### 4.6.1.1 Purpose

Provide users with visibility and control over local audio storage (recordings and uploads) so browser storage limits do not silently break Clozeflash, without forcing deletion of cards, storyblocks, or SRS history.​

##### 4.6.1.2 Storage visualisation

* A “Storage” tab in Settings shows:  
  * Total usage: e.g. “150 MB used (browser limit \~500 MB)”.  
  * Breakdown by type:  
    * User audio (recordings \+ uploads).  
    * TTS cache (if generated and cached for offline playback).  
* Streaming URLs are not cached and do not count toward local audio usage.

##### 4.6.1.3 Management actions

* Clear audio by collection:  
  * Removes locally stored audio blobs (recordings \+ uploads \+ TTS cache) for a selected collection, while preserving card text, Storyblocks, and SRS data.  
  * Streaming audio URLs remain linked and usable (subject to connectivity).  
* Orphan cleanup (manual):  
  * User-triggered tool that scans for and deletes audio blobs no longer referenced by any card (e.g. after deletions/imports).  
  * Shows a brief “before/after” summary such as “Will remove \~35 MB of unused audio → removed 34.8 MB.”

##### 4.6.1.4 Warning thresholds

* Soft warning:  
  * When total storage usage passes a threshold (e.g. \~80% of typical browser quota), a persistent, dismissible banner appears on the Dashboard:  
    * “Storage nearly full. Visit Settings → Storage to manage audio.”  
  * This banner does not block study sessions or other actions.  
* Critical error:  
  * On a storage write failure (e.g. quota exceeded), show a modal explaining that new audio or data may not be saved and provide direct links to:  
    * Audio Storage Manager.  
    * Backup & Export flows.

#### 4.6.2 Backup and Restore

##### 4.6.2.1 Scope and purpose

Allow users to safely back up and restore all Clozeflash data—collections, cards, storyblocks, SRS history, audio metadata, and TTS settings—across devices or after resets, while giving them control over file size by including or excluding audio files.​

##### 4.6.2.2 Backup (Export)

* From Settings or Dashboard, users can start a backup flow that supports:  
  * Scope selection:  
    * All collections (full app backup).  
    * Specific collection(s) only.  
  * Audio inclusion:  
    * Structure-only: collections, cards, storyblocks, SRS history, TTS settings, and audio metadata (links and references) without embedding audio files.  
    * With audio: all the above plus embedded audio files (recordings/uploads), increasing backup size.  
* Per-collection exports are also available from collection cards on the Dashboard, using the same “with/without audio” choice and existing “with/without progress” behavior.

  ##### 4.6.2.3 Restore (Import)

* Restore options:  
  * Destructive (default): completely replace the current local database with the backup file.  
  * Non-destructive merge: attempt to merge backup content into existing data; user is warned that duplicates will be handled best-effort and some conflicts or errors may occur.  
* Audio options on restore:  
  * Structure-only restore: restore all content and history without audio blobs, using existing streaming URLs and TTS fallback.  
  * Full restore: restore embedded audio files along with structure, subject to local storage limits.  
* TTS settings from backup follow the established fallback protocol: if a restored voice is unavailable, Clozeflash selects an alternative voice in the same language when possible, or falls back to device default and notifies the user once.​

  #### 4.6.3 Reset options

  ##### 4.6.3.1 Progress reset (SRS only)

* Users can reset SRS progress while keeping content:  
  * Per-collection: set all cards in a collection back to New, clearing FSRS history and card status, but preserving cards, storyblocks, audio, and TTS settings.  
  * Global: reset all collections’ SRS progress to New.  
* Progress reset does not affect arcade stats (Typing Test, Speed Recall, Memory Rounds).

  ##### 4.6.3.2 Arcade stats reset

* Separate control to reset arcade-mode statistics (high scores, streaks, round records) without touching SRS data or card statuses.

  ##### 4.6.3.3 Full database reset

* A critical “Reset database” action remains available (as documented earlier) to wipe all local data and reinitialise the app, with strong warnings and confirmation.


  ## 5\. User experience

  ### 5.1 Navigation model (main pages and flows)

  Clozeflash uses a bottom navigation bar as the primary shell, with explicit in‑app back buttons and context-aware panels for collections and settings. The core tabs are: Dashboard, Storyblocks, and Settings.​  
  Bottom navigation  
* Dashboard tab  
  * Default landing screen after app launch.  
  * Shows global stats, global study actions, latest activity, and the collection list (with per‑collection stats and actions).  
  * Entry point to all collections and most study sessions.  
* Storyblocks tab  
  * Dedicated page listing Storyblocks, filterable by collection (e.g., collection selector at top).  
  * Allows users to browse, read, and manage Storyblocks without going through the collection view first.  
* Settings tab  
  * Houses Data & Storage, Audio & TTS, Study Defaults, and Appearance.  
  * Also reachable via deep links (e.g., storage warning banner, export/import buttons).

  Dashboard layout and flows

* Top left: Global stats  
  * Cards Due, Reviewed Today (x/n), Mastered Cards (x/n), Streak, Daily Goal.  
  * Tapping any stat can optionally open a detailed stats modal or help.  
* Top right: Global actions  
  * Buttons: “Review All”, “Typing Test All”, “Speed Recall All”, “Memory Rounds All”.  
  * Each opens a pre‑session dialog (scope confirmation, card count or thresholds), then starts the relevant study session with “All collections” scope.  
* Middle: Latest activity & resume  
  * “Latest activity” list (e.g., last 3 actions: a Storyblock read, an arcade session, a Review session), each as tappable cards.  
  * “Continue last session” widget resumes the most recent in‑progress study session (if any).  
* Lower: Collection cards list  
  * Each collection appears as a card showing:  
    * Name (tap anywhere on the card to open collection view).  
    * Stats: Total new cards, Cards due for review, Reviewed today (x/n), Mastered Cards (x/n).  
    * Action buttons:  
      * “Review” (collection‑scoped Review).  
      * “Typing Test”.  
      * “Speed Recall”.  
      * “Memory Rounds”.  
    * “⋯” menu with: Export collection, Import into collection, Reset progress, Delete collection.  
  * Scrollable; new collections can be created/imported via a button above the list.  
* Storage banner  
  * When storage crosses the soft threshold, a banner at the top or just above the collections area appears:  
    * “Storage nearly full. Manage audio in Settings.”  
    * Tapping it deep‑links to Settings → Data & Storage → Audio Storage Manager.

  Collection navigation

* Collection view (opened from Dashboard card)  
  * Header area shows:  
    * Collection name.  
    * Language and TTS voice indicator.  
    * Key stats (new, due, reviewed today, mastered).  
    * Primary action buttons: Review, Typing Test, Speed Recall, Memory Rounds.  
  * Below header:  
    * Search bar for cards.  
    * Card list (table view) with columns: target text, native text, status; filters for status, type (Word/Sentence), and “Has audio”.  
    * Collection controls (buttons or a “Settings” section): Import, Export, Reset progress (this collection), Delete collection, TTS selection.  
  * A side navigation drawer can be pulled out to switch collections without returning to the Dashboard.  
* Storyblocks tab behaviour  
  * At top: a collection filter (e.g., dropdown) used to scope which Storyblocks are shown.  
  * Below: list of Storyblocks with: Title, Number of sentences, Number of cards, Number of mastered cards.  
  * Selecting a Storyblock opens the Storyblock view.

  Storyblock view and flows

* Storyblock reading view  
  * Displays one sentence per line, in target language, optionally with native translation and meta (controlled by toggles: “Show native”, “Show meta”).  
  * Each sentence line shows: target text (required), and, when toggles are on, native and meta stacked or inline.  
  * Controls at top/bottom:  
    * “Play block” button to play audio sequentially (when audio exists).  
    * “Edit block” button to reorder/add/remove sentences or change content.  
  * On sentence tap: open sentence card detail with full fields and audio controls, plus a “Promote to cards” button.  
  * When “Promote to cards” is tapped:  
    * Show a toast “Sentence promoted to cards”.  
    * Add the card to the collection’s Card Browser; an optional filter “Recently promoted” may be applied when user returns to the Card Browser.

  Card Browser and Card Editor

* Card browser (inside Collection view)  
  * Table/list with default columns: Target, Native, Status, Type, Audio indicator.  
  * Filters: Status (New/Seen/Mastered), Type (Word/Sentence), Has audio (yes/no).  
  * Multi-select to perform bulk actions: Delete, Move to another collection, Copy to another collection, Reset SRS for selected cards.  
* Card detail/editor  
  * Dedicated page/panel with:  
    * Target text, Native text (required).  
    * Meta (optional), Description (optional).  
    * Audio section (record/upload/link \+ test button).  
    * TTS override for this card (optional).  
    * Status and any non-editable stats summary.  
  * Sentences promoted from Storyblocks appear here as normal cards; source information (Created/Imported/Promoted) may be shown as a non-critical tag.

  Study session flows

* Pre-session dialogs  
  * Review: choose card limit (with default shown) and bi‑directional on/off; scope (pre-filled based on where user started: All vs given collection).  
  * Typing Test: choose number of cards and scope.  
  * Speed Recall: choose scope and audio on/off.  
  * Memory Rounds: choose initial round size (default 10\) and accuracy target (80/90/100).  
* In-session controls  
  * Review, Typing Test:  
    * “Pause / Menu” button to temporarily suspend or exit; “End session” button visible.  
  * Speed Recall:  
    * No pause; “End session” button available but warns that current run will be lost.  
  * Memory Rounds:  
    * Pause allowed only in the untimed test phase; not during timed display phase.  
  * Leaving any session triggers a confirmation modal (“Save and exit” vs “Discard this session”), with behaviour depending on mode (Review/Typing Test sessions can be resumed; arcade sessions typically cannot).  
* Return destination  
  * On session completion or exit, user returns to the page that initiated the session: either Dashboard (for global actions) or the originating Collection view.

  Settings and contextual entry points

* Settings structure  
  * Data & Storage: Audio Storage Manager, Backup/Restore, Reset progress and full reset.  
  * Audio & TTS: global slow-play factor, per-collection voice pickers, any TTS-related defaults.  
  * Study Defaults: default session sizes, threshold defaults, bi‑directional preference.  
  * Appearance: accent colours and basic visual preferences.  
* Contextual links  
  * Storage warning banner on Dashboard → deep-links directly to Settings → Data & Storage → Audio Storage Manager.  
  * Export/Import options from collection cards and Collection view → deep‑link into Backup/Restore with that collection pre‑selected and scope pre-filled, showing the export/import dialog immediately.