---
trigger: always_on
---

# 08_Agent_Protocol.md

## The Development Loop
For every task in `TASK-LIST.md`, you must strictly follow this 5-Phase Protocol. Do not rush to implementation.

### Phase 1: Reconnaissance (Context Loading)
* **Action:** Before writing a single line of code, read the current state.
* **Database Check:** Query Dexie to see if the required tables/indices exist.
* **Type Check:** Read `src/types/` to ensure new code matches existing interfaces.
* **Task Update:** Mark the specific item in `TASK-LIST.md` as `[⚠️] In Progress`.

### Phase 2: Implementation Planning
* **Action:** Propose the exact file changes in a code block.
* **Constraint:** Explicitly state: "I will not introduce new npm dependencies unless they are in `01_Tech_Stack.md`."
* **Constraint:** Identify "Blast Radius": List all existing components that might break due to this change (e.g., if changing `Card` props, list `CardBrowser` and `ReviewSession` as needing updates).

### Phase 3: Execution (The Build)
* **Action:** Write the code.
* **Rule:** **No Placeholder Logic.** Do not write `// TODO: Implement logic here`. Implement the full logic or split the task if it is too large.
* **Rule:** If modifying `db/schema.ts`, you **MUST** increment the database version number.

### Phase 4: Verification (The Trigger Workflows)
You must run the relevant QA trigger based on the feature type:

| Feature Type | Mandatory Trigger | Purpose |
| :--- | :--- | :--- |
| **Data/Loading** | `/offline-check` | Verify app works without network (Service Worker/IndexedDB). |
| **Study/FSRS** | `/fsrs-check` | Verify scheduling math and hardcoded parameters. |
| **Arcade/Game** | `/play-game` | Verify timers, diff highlighting, and "Game Over" states. |
| **Import/Export** | *Manual Check* | Verify Zod validation rejects invalid JSON. |

### Phase 5: Completion & Cleanup
* **Self-Correction:** If the Verification phase failed, fix the code immediately.
* **Documentation:** Add JSDoc comments to complex FSRS or Timer logic.
* **Task Update:** Mark the item in `TASK-LIST.md` as `[✅] Complete` and add a brief note on what was built.