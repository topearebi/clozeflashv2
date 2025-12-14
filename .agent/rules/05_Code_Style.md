---
trigger: always_on
---

# 05_Code_Style_Guide.md

## 1. General Philosophy
* **Clarity over Cleverness:** Write code that is easy to read. Avoid obscure one-liners.
* **Functional Paradigm:** Prefer pure functions. Avoid classes (except for Error boundaries or complex Services).
* **Strict Typing:** No `any`. If a type is complex, define it in `src/types/`.

## 2. React Components
* **Syntax:** Use `const` with Arrow Functions.
    ```tsx
    // Good
    export const ReviewCard = () => { ... }
    
    // Bad
    export default function ReviewCard() { ... }
    ```
* **Exports:** Use **Named Exports** only. This makes refactoring easier and prevents naming conflicts.
* **Props:**
    * Always define a `type` named `[ComponentName]Props`.
    * Destructure props immediately in the function signature.
    ```tsx
    type ReviewCardProps = {
        card: Card;
        onGrade: (rating: Grade) => void;
    };
    
    export const ReviewCard = ({ card, onGrade }: ReviewCardProps) => { ... }
    ```

## 3. Styling (Tailwind CSS)
* **Ordering:** Follow the standard logical order (Layout -> Box Model -> Typography -> Visuals).
    * *Example:* `className="flex flex-col p-4 text-lg bg-white"`
* **Conditionals:** Use `clsx` or `cn()` (shadcn helper) for conditional classes. Do not use template literals with messy ternaries.
    ```tsx
    // Good
    <div className={cn("p-4", isActive && "bg-blue-500")} />
    ```
* **Colors:** Use the semantic variables defined in `globals.css` (e.g., `bg-primary`, `text-muted-foreground`) rather than hardcoded hex codes.

## 4. Naming Conventions
* **Files:** `kebab-case` for everything (components, hooks, utils).
    * `review-card.tsx`, `use-session.ts`, `date-format.ts`
* **Variables/Functions:** `camelCase`
    * `isLoading`, `calculateNextReview`
* **Types/Interfaces:** `PascalCase`
    * `ReviewSession`, `CardStatus`
* **Booleans:** Prefix with `is`, `has`, or `should`.
    * `isMastered`, `hasAudio`, `shouldRetry`

## 5. Async & Error Handling
* **Promises:** Prefer `async/await` over `.then()`.
* **Database Calls:** All Repository methods must return a typed Promise.
* **Services:** Use explicit return types.
    ```typescript
    // Good
    async getDueCards(): Promise<Card[]> { ... }
    ```

## 6. Project Specifics
* **Imports:** Group imports in this order:
    1.  React / Third-party libraries
    2.  Local Alias Imports (`@/components`, `@/features`)
    3.  Relative Imports (`./styles`)
* **British English:** Ensure string literals in the UI use British spelling (e.g., "Colour", "Initialise").