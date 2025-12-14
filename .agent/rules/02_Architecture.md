---
trigger: always_on
---

# 02_Architecture_Guidelines.md

## 1. Directory Structure Strategy
We strictly follow a **Feature-Based Architecture**. Do not group files by technology (e.g., "all components", "all hooks"); group them by domain feature to keep related logic collocated.

### **Approved Tree Structure**
```text
src/
├── assets/                  # Imported assets (images/icons) processed by Vite
├── components/              # Shared "dumb" UI components
│   ├── ui/                  # Shadcn primitives (Button, Dialog, Slider)
│   └── shared/              # App-specific shared UI (AudioPlayer, CardFace)
│
├── db/                      # The "Local Backend" (Dexie.js)
│   ├── schema.ts            # Database schema definitions (Versioning required)
│   ├── index.ts             # Database instance initialization
│   └── repositories/        # Data Access Layer (The ONLY place that touches db.*)
│       ├── audio.repository.ts # Blob storage handling
│       ├── cards.repository.ts
│       ├── collections.repository.ts
│       └── stats.repository.ts
│
├── features/                # Core Business Features
│   ├── collections/         # Collection management (Dashboard cards, Create Modal)
│   ├── storyblocks/         # Reading mode logic & UI
│   ├── study/               # The 4 Study Modes
│   │   ├── common/          # Shared study UI (SessionSummary, AnswerFeedback)
│   │   ├── review/          # FSRS Flashcard Mode logic
│   │   ├── typing-test/     # Cloze test logic
│   │   ├── speed-recall/    # Arcade: Speed Recall logic
│   │   └── memory-rounds/   # Arcade: Memory Rounds logic
│   └── settings/            # Data Management & Preferences
│       ├── audio-manager/   # Storage visualization & cleanup
│       └── backup/          # Import/Export logic
│
├── hooks/                   # Global utility hooks (useKeyboard, useTheme)
├── lib/                     # Pure business logic & configs
│   ├── services/            # Domain Services (FSRS, Import/Export, Tokenizer)
│   ├── audio-engine.ts      # Howler class wrapper (Priority Chain)
│   └── utils.ts             # Generic helpers (formatting, validation)
│
├── routes/                  # TanStack Router file-based routes
├── stores/                  # Global Zustand stores (Session, Settings)
└── types/                   # TypeScript interfaces (DB models, FSRS types)