---
trigger: always_on
---

# 04_Testing_Standards.md

## 1. Testing Strategy: "The Testing Trophy"
We prioritise **Integration** and **Unit** tests over broad E2E tests or brittle UI snapshots.
* **Static Analysis:** TypeScript strict mode + ESLint (Standard).
* **Unit Tests:** Pure logic (Algorithms, Services).
* **Integration Tests:** Components + Store + Database (The core of the app).
* **E2E Tests:** Critical User Journeys (Offline, Export/Import).

## 2. Unit Testing Rules (Vitest)
**Scope:** `src/lib/services/`, `src/lib/utils.ts`

### **Mandatory Coverage**
1.  **FSRS Algorithm (`fsrs.service.ts`):**
    * **Logic Verification:** Verify that `calculateNextReview()` returns valid `due` dates and `stability` updates for all 4 ratings (Again, Hard, Good, Easy).
    * **Constraint:** Do not rely on "real" time. Use `vi.useFakeTimers()` or dependency injection for dates to ensure deterministic results.
2.  **Import/Export (`io-manager.service.ts`):**
    * **Schema Validation:** Verify that the Zod schema correctly rejects malformed JSON (missing fields, invalid types).
    * **Data Integrity:** Verify that a "Destructive Import" correctly clears existing tables before writing new data.
3.  **Tokenization:**
    * **Classification:** Test that sentences with punctuation (e.g., "Hello, world!") are correctly split and classified as "Sentence" cards (>3 tokens) or "Word" cards.

## 3. Integration Testing Rules (RTL + fake-indexeddb)
**Scope:** `src/db/repositories/`, `src/features/**/components`

### **Database Testing**
* **Tool:** Use `fake-indexeddb` to run full Dexie queries in Node.js.
* **Rule:** NEVER mock the Repository methods themselves when testing the Service layer. Mock the *database interface* so we test the actual query logic.
* **Scenario:** Add a card -> Call `CardsRepository.getDueCards()` -> Assert the card appears in the result only if the date is correct.

### **Component Testing**
* **Tool:** `@testing-library/react`
* **Rule:** Test user interactions, not implementation details.
    * *Bad:* `expect(wrapper.state('flipped')).toBe(true)`
    * *Good:* `fireEvent.click(screen.getByText('Show Answer')); expect(screen.getByText('My Answer')).toBeVisible();`
* **Arcade Modes:** For "Speed Recall", use fake timers to simulate the 5-second countdown and assert the "Time's Up" state triggers correctly.

## 4. E2E Testing Rules (Playwright)
**Scope:** Critical flows only.

### **Critical User Journeys (CUJs)**
1.  **The "Zero-Auth" Start:** Open app -> Create Collection -> Add Card.
2.  **Data Safety:** Create data -> Export -> Delete -> Import -> Verify data persists.
3.  **Offline Capability:**
    * Use `context.setOffline(true)`.
    * Verify that the App Shell loads and Study Sessions function without network errors.

## 5. Mocking Strategy (Browser APIs)
Since the CI environment (Node/Linux) lacks browser APIs, you must use the following standard mocks in `vitest.setup.ts`:

### **Audio Stub**
`window.Audio` and `window.speechSynthesis` do not exist in Node.
* Create a global Mock that logs calls (e.g., `play()`, `pause()`) so we can assert that "Audio started playing" without hearing sound.

### **Blob & URL APIs**
* **Rule:** You MUST mock `window.URL.createObjectURL` and `window.URL.revokeObjectURL`.
* **Reasoning:** The Audio Manager heavily relies on these for handling recorded blobs. Without mocks, component tests involving audio will crash.

### **IndexedDB**
* Automatically attach `fake-indexeddb` to the global scope so Dexie works transparently in all tests.