---
description: # Verify Offline Capability Workflow
---

**Trigger:** `/offline-check`

## Context
This application is **Local-First**. It must function 100% without an internet connection, relying on Service Workers for assets and IndexedDB for data.

## Instructions for Browser Agent
1.  **Setup Network Conditions:**
    * Open the Application.
    * Open DevTools or use Browser Control to set **Network Throttling** to **Offline**.
    * **Action:** Reload the page (Hard Refresh).

2.  **Critical Path Verification:**
    * **App Shell:** Verify that the layout (Bottom Nav, Header) renders immediately.
    * **Assets:** Check console for "Failed to load resource" errors regarding fonts, icons, or CSS.
    * **Dashboard Data:** Verify that the "Collection List" loads cards from the local database. If a spinner spins indefinitely, **FAIL**.

3.  **Audio Failure Test:**
    * **Action:** Navigate to a Card with a "Stream URL" audio source (if available) or simply try to generate TTS.
    * **Expectation:** The network request will fail.
    * **Verification:**
        * The app **MUST NOT** crash (White Screen of Death).
        * The app **MUST** display a "Toast" notification (e.g., "Audio unavailable offline") OR silently fallback to the next available source (Local File/TTS) .

4.  **Reporting:**
    * Take a screenshot of the Dashboard in Offline mode.
    * List any uncaught exceptions found in the Console.
    * Confirm: "Offline Mode: PASS/FAIL".