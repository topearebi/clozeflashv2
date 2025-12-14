import { create } from 'zustand';
import { type Card } from '@/types/db';
import { CardsRepository } from '@/db/repositories/cards.repository';

type GameState = 'lobby' | 'playing' | 'game-over';
type GameMode = 'speed-recall' | 'memory-rounds';
type MemoryPhase = 'study' | 'recall';

interface ArcadeState {
    gameState: GameState;
    gameMode: GameMode;
    score: number;
    streak: number;
    currentCard: Card | null;
    queue: Card[];
    isLoading: boolean;

    // Memory Rounds Specific
    round: number;
    memoryPhase: MemoryPhase;
    studyQueue: Card[];     // Cards to memorize in this round
    recallQueue: Card[];    // Cards left to recall
    studyIndex: number;     // Current card index in study phase
    batchSize: number;      // Cards per round (starts at 3)

    // Actions
    startGame: (collectionId: string, mode?: GameMode) => Promise<void>;
    submitAnswer: (isCorrect: boolean) => void;
    timeOut: () => void; // Used by Speed Recall
    advanceStudy: () => void; // Used by Memory Rounds
    reset: () => void;
}

export const useArcadeStore = create<ArcadeState>((set, get) => ({
    gameState: 'lobby',
    gameMode: 'speed-recall',
    score: 0,
    streak: 0,
    currentCard: null,
    queue: [],
    isLoading: false,

    // Memory Defaults
    round: 1,
    memoryPhase: 'study',
    studyQueue: [],
    recallQueue: [],
    studyIndex: 0,
    batchSize: 3,

    startGame: async (collectionId: string, mode: GameMode = 'speed-recall') => {
        set({ isLoading: true, gameMode: mode });

        const cards = await CardsRepository.getDueCardsByCollection(collectionId, 50);
        let pool = cards;
        if (pool.length < 5) {
            const newCards = await CardsRepository.getNewCardsByCollection(collectionId, 20);
            pool = [...pool, ...newCards];
        }

        pool = pool.sort(() => Math.random() - 0.5); // Shuffle initial pool

        console.log("Arcade Start:", mode, "Pool Size", pool.length);

        if (pool.length === 0) {
            console.warn("No cards available for arcade mode");
            set({ isLoading: false });
            return;
        }

        if (mode === 'speed-recall') {
            set({
                gameState: 'playing',
                score: 0,
                streak: 0,
                queue: pool,
                currentCard: pool[0] || null,
                isLoading: false
            });
        } else {
            // Memory Rounds Init
            const initialBatchSize = 3;
            // Ensure we have enough cards, if strictly creating unique batches, we might need a larger pool.
            // For now, simple slice.
            const batch = pool.slice(0, initialBatchSize);

            set({
                gameState: 'playing',
                round: 1,
                score: 0,
                streak: 0,
                queue: pool, // Keep full pool for restocking
                batchSize: initialBatchSize,
                studyQueue: batch,
                recallQueue: [], // Populated after study
                memoryPhase: 'study',
                studyIndex: 0,
                currentCard: batch[0],
                isLoading: false
            });
        }
    },

    submitAnswer: (isCorrect: boolean) => {
        const { gameMode } = get();

        if (gameMode === 'speed-recall') {
            // ... (Existing Speed Recall Logic) ...
            const { score, streak, queue } = get();

            if (isCorrect) {
                const points = 10 + (streak * 2);
                const nextQueue = queue.slice(1);
                if (get().currentCard) nextQueue.push(get().currentCard!);

                const nextCard = nextQueue[0];

                set({
                    score: score + points,
                    streak: streak + 1,
                    queue: nextQueue,
                    currentCard: nextCard
                });
            } else {
                set({ gameState: 'game-over' });
            }

        } else {
            // Memory Rounds Logic
            const { recallQueue, score, round, batchSize, queue } = get();

            if (isCorrect) {
                // Correct!
                const nextRecallQueue = recallQueue.slice(1);

                if (nextRecallQueue.length === 0) {
                    // Round Complete! Level Up.
                    const newRound = round + 1;
                    const newBatchSize = batchSize + 1;

                    // Reshuffle main pool to get random cards
                    const reshuffledPool = [...queue].sort(() => Math.random() - 0.5);
                    const newBatch = reshuffledPool.slice(0, newBatchSize);

                    set({
                        score: score + (batchSize * 10), // Bonus for round completion
                        round: newRound,
                        batchSize: newBatchSize,
                        queue: reshuffledPool, // update pool order
                        studyQueue: newBatch,
                        memoryPhase: 'study',
                        studyIndex: 0,
                        currentCard: newBatch[0]
                    });
                } else {
                    // Next Card in Recall
                    set({
                        score: score + 10,
                        recallQueue: nextRecallQueue,
                        currentCard: nextRecallQueue[0]
                    });
                }

            } else {
                // Fail -> Game Over (Sudden Death style for now)
                set({ gameState: 'game-over' });
            }
        }
    },

    advanceStudy: () => {
        const { studyQueue, studyIndex } = get();
        const nextIndex = studyIndex + 1;

        if (nextIndex >= studyQueue.length) {
            // End of Study Phase -> Start Recall
            // Shuffle the study queue for recall so order isn't identical (harder!)
            const recallBatch = [...studyQueue].sort(() => Math.random() - 0.5);

            set({
                memoryPhase: 'recall',
                recallQueue: recallBatch,
                currentCard: recallBatch[0]
            });
        } else {
            // Next study card
            set({
                studyIndex: nextIndex,
                currentCard: studyQueue[nextIndex]
            });
        }
    },

    timeOut: () => {
        // Only for Speed Recall
        if (get().gameMode === 'speed-recall') {
            set({ gameState: 'game-over' });
        }
    },

    reset: () => {
        set({
            gameState: 'lobby',
            gameMode: 'speed-recall',
            score: 0,
            streak: 0,
            currentCard: null,
            queue: [],
            round: 1,
            memoryPhase: 'study',
            studyQueue: [],
            recallQueue: [],
            studyIndex: 0,
            batchSize: 3,
        });
    }
}));
