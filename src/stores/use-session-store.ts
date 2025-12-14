import { create } from 'zustand';
import { CardsRepository } from '@/db/repositories/cards.repository';
import { fsrsService, Rating } from '@/lib/services/fsrs.service';
import type { Card } from '@/types/db';

export type SessionStatus = 'idle' | 'loading' | 'active' | 'summary';

interface ReviewResultLog {
    cardId: string;
    rating: Rating;
}

interface SessionState {
    status: SessionStatus;
    queue: Card[];
    currentIndex: number;
    results: ReviewResultLog[];

    // Actions
    initSession: (collectionId: string) => Promise<void>;
    submitGrade: (rating: Rating) => Promise<void>;
    endSession: () => void;
    currentCard: () => Card | undefined;
}

export const useSessionStore = create<SessionState>((set, get) => ({
    status: 'idle',
    queue: [],
    currentIndex: 0,
    results: [],

    initSession: async (collectionId: string) => {
        set({ status: 'loading', queue: [], currentIndex: 0, results: [] });

        try {
            // 1. Fetch Due Cards (Review Phase)
            const dueCards = await CardsRepository.getDueCardsByCollection(collectionId, 15);

            // 2. Fetch New Cards (To learn) - Limit total to ~20
            const slotsRemaining = 20 - dueCards.length;
            const newCards = slotsRemaining > 0
                ? await CardsRepository.getNewCardsByCollection(collectionId, slotsRemaining)
                : [];

            // 3. Shuffle (Optional, but usually better to mix or put due first)
            // For now: Due first, then New.
            const queue = [...dueCards, ...newCards];

            if (queue.length === 0) {
                set({ status: 'summary', queue: [] });
                return;
            }

            set({ status: 'active', queue, currentIndex: 0 });
        } catch (error) {
            console.error("Failed to init session", error);
            set({ status: 'idle' });
        }
    },

    submitGrade: async (rating: Rating) => {
        const { queue, currentIndex, results } = get();
        const currentCard = queue[currentIndex];

        if (!currentCard) return;

        // 1. Calculate new stats
        const { card: updatedCard } = fsrsService.calculateNextReview(currentCard, rating);

        // 2. Persist to DB
        await CardsRepository.update(updatedCard);

        // 3. Update Results Log
        const newResults = [...results, { cardId: currentCard.id, rating }];

        // 4. Handle Interleaving / Re-queueing
        let newQueue = [...queue];
        let nextIndex = currentIndex + 1;

        if (rating === Rating.Again) {
            // "Again" means we failed. We need to see this card again in this session.
            // Insert it ~3 slots ahead (or at end if < 3 left).
            // Update the card in the queue to refect new stats (e.g. learning step)
            // But fundamentally it's the same card content.
            const reinsertedCard = { ...updatedCard };

            const reinsertPosition = Math.min(currentIndex + 3, newQueue.length);
            newQueue.splice(reinsertPosition, 0, reinsertedCard);
        } else {
            // Pass (Hard/Good/Easy). 
            // In a strict short-term scheduler, even 'Hard' might repeat, 
            // but for MVP FSRS, usually only Again repeats immediately in session.
        }

        // 5. Check Completion
        if (nextIndex >= newQueue.length) {
            set({ status: 'summary', results: newResults, queue: newQueue, currentIndex: nextIndex });
        } else {
            set({ queue: newQueue, currentIndex: nextIndex, results: newResults });
        }
    },

    endSession: () => {
        set({ status: 'idle', queue: [], currentIndex: 0, results: [] });
    },

    currentCard: () => {
        const { queue, currentIndex } = get();
        return queue[currentIndex];
    }
}));
