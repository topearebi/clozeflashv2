---
description: # Visual QA & Arcade Testing Workflow
---

**Trigger:** `/play-game`

## Context
The Arcade modes ("Speed Recall", "Typing Test") use high-frequency timers and transient state (Zustand) that unit tests cannot fully verify. We use the Browser Agent to simulate a user session.

## Instructions for Browser Agent
1.  **Launch "Speed Recall":**
    * Navigate to the Dashboard.
    * Click the "Speed Recall" action button on a Collection card.
    * **Action:** Start the session.

2.  **Gameplay Simulation (Active):**
    * **Observe:** Verify the Countdown Timer bar is visible and decreasing.
    * **Action:** Type a *correct* answer for the first card (cheat by reading the 'front' prop if necessary, or use "test" if seeding generic data).
    * **Expectation:** The score counter should increment. The timer should reset for the next card.

3.  **Gameplay Simulation (Failure/End):**
    * **Action:** Wait for the timer to reach 0 OR type an intentionally *incorrect* answer.
    * **Expectation:** The session must end immediately ("Sudden Death").
    * **Verify Screen:** A "Session Summary" modal must appear showing:
        * Cards Answered.
        * High Score (Personal Best).

4.  **Visual Diff Check (Typing Test Mode):**
    * Navigate to "Typing Test".
    * Submit an incorrect answer.
    * **Verify Visuals:**
        * The user's wrong input should be highlighted (Red/Rose).
        * The missed target word should be shown (Green/Indigo).
    * **Action:** Take a screenshot of this feedback state.

5.  **Reporting:**
    * Confirm: "Timer Animation: VISIBLE / BROKEN".
    * Confirm: "Game Over Trigger: SUCCESS / FAILED".