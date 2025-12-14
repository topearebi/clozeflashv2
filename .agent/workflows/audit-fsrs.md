---
description: # Audit FSRS Implementation Workflow
---

**Trigger:** `/fsrs-check`

## Context
The application uses the **FSRS (Free Spaced Repetition Scheduler)** algorithm via the `ts-fsrs` library. Correct implementation is critical for the "Review" mode.

## Instructions for Agent
1.  **Code Configuration Review:**
    * Open `src/lib/services/fsrs.service.ts`.
    * **Verify Constraints:** Confirm that the FSRS generator is initialized with **hardcoded weights** (defaults). Ensure strict types are used for the generator parameters.
    * **Verify User Input:** Confirm that the `request_retention` parameter is dynamic and retrieved from the Collection's settings (Default: 0.9).

2.  **Simulation & Logic Check:**
    * Create a temporary test unit (in memory).
    * **Scenario:** Take a "New" card. Grade it as "Good".
    * **Expectation:** The `stability` should increase. The `nextReviewDate` should be in the future.
    * **Scenario:** Take a "Mastered" card. Grade it as "Again" (Fail).
    * **Expectation:** The `nextReviewDate` should be reset to near-now (or adhering to the re-learning steps defined in `ts-fsrs`).

3.  **Database Query Audit:**
    * Open `src/db/repositories/cards.repository.ts`.
    * Inspect the `getDueCards` method.
    * **Verify Filter:** Ensure the query filters for `nextReviewDate <= Date.now()`.
    * **Verify Indexing:** Ensure `nextReviewDate` is being used as a Dexie Index for performance.

4.  **Reporting:**
    * Confirm: "FSRS Parameters: FIXED / USER-OVERRIDABLE" (Should be FIXED).
    * Confirm: "Retention Rate: DYNAMIC / FIXED" (Should be DYNAMIC).
    * Output the calculated next interval for a generic "Good" rating on a new card as a sanity check.