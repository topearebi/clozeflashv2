---
trigger: always_on
---

# 06_UI_Design_System.md

## 1. Visual Language & Typography
* **Font Family:** `Inter` (Sans) for UI, `JetBrains Mono` or `Fira Code` (Monospace) for Cloze Inputs and Code.
* **Weights:**
    * **Headings:** Bold (`font-bold`), tight tracking (`-tracking-tight`).
    * **Body (UI):** Regular, standard leading.
    * **Body (Storyblocks):** Regular, relaxed line-height (`leading-relaxed`, `text-lg`) for comfortable long-form reading.
* **Text Colours:**
    * **Primary:** `slate-900` (Light Mode), `slate-50` (Dark Mode).
    * **Muted:** `slate-500` (Metadata, Stats).
    * **Cloze Blank:** `slate-200` (Background for omitted words).

## 2. Colour Palette (Tailwind Semantic Mappings)
Use these semantic names in your code. Define the actual hex values in `globals.css` using CSS variables (e.g., `--color-primary`).

### **Brand & UI**
* **Primary:** `indigo-600` (Actions, Active Tab, Primary Buttons).
* **Background:** `slate-50` (App Background), `white` (Cards/Modals).
* **Border:** `slate-200`.

### **SRS Grading (Review Mode)**
* **Again (Fail):** `rose-500` (Text/Icon), `rose-100` (Background/Hover).
* **Hard:** `amber-500`.
* **Good:** `emerald-500`.
* **Easy:** `sky-500`.

### **Feedback States (Typing Test / Arcade)**
* **Correct Input:** `emerald-100` bg with `emerald-800` text.
* **Incorrect Input:** `rose-100` bg with `rose-800` text (strikethrough).
* **Missing Target:** `indigo-50` bg (revealed answer).

## 3. Component Mappings (Shadcn/UI)
Use these specific library components to implement PRD features:

* **Dashboard Cards:** `Card`, `CardHeader` (Title), `CardContent` (Stats Grid).
* **Collection Menu:** `DropdownMenu` (Export, Import, Delete).
* **Modals:**
    * **Desktop:** `Dialog` (Centered).
    * **Mobile:** `Drawer` (Bottom-sheet) for smoother touch UX on phones.
* **Inputs:**
    * **Search/Forms:** `Input`.
    * **Audio Volume/Speed:** `Slider`.
* **Feedback:** `Sonner` (Toast) for non-blocking errors ("Audio unavailable").

## 4. Layout Patterns

### **App Shell (Mobile First)**
* **Navigation:** Fixed Bottom Bar (`h-16`).
    * *Z-Index:* `z-50`.
    * *Items:* Dashboard (Home), Storyblocks (Book), Settings (Cog).
* **Content Area:** `pb-20` (Padding Bottom) to prevent content being hidden behind the nav bar.
* **Safe Areas:** Use `pt-safe` and `pb-safe` utilities to respect device notches and home indicators.

### **Study Session Layout**
* **Container:** `max-w-md mx-auto h-[calc(100vh-4rem)] flex flex-col`.
* **Card Face:** `flex-1 flex items-center justify-center p-6 text-center`.
* **Controls:** Sticky bottom container.
    * *Review Mode:* 4-button grid (Again/Hard/Good/Easy).
    * *Typing Mode:* Input field + Submit button (or Keyboard return).

### **Arcade Mode Visuals (Speed Recall)**
* **Aesthetic:** Distinct "Gamified" look. Use darker backgrounds or vibrant borders to distinguish from standard Review.
* **Timer Bar:** A full-width progress bar at the top of the screen.
    * *Animation:* Use CSS `transform: scaleX` or `width` with `transition-linear`.
    * *Colour:* Green (>50%) -> Yellow -> Red (<20%).

## 5. Animation Guidelines
* **Page Transitions:** Simple opacity fade (`duration-200`).
* **Card Flip:** CSS 3D Transform (`preserve-3d`, `backface-hidden`).
* **Arcade Timer:** MUST use `requestAnimationFrame` or CSS transitions for smoothness; do not rely on React state updates for the visual bar 60fps movement.