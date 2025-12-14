import {
    FSRS,
    Rating,
    createEmptyCard,
    type Card as FSRSCard,
    type RecordLog,
    generatorParameters
} from 'ts-fsrs';
import type { Card } from '@/types/db';

export { Rating };

export interface ReviewResult {
    card: Card; // Updated local Card (with new stats/status)
    log: RecordLog;
}

export class FSRSService {
    private fsrs: FSRS;

    constructor() {
        const params = generatorParameters({
            request_retention: 0.9, // 90% Retention
        });
        this.fsrs = new FSRS(params);
    }

    /**
     * Calculates the next state of a card based on the user's rating.
     * @param card The current database card
     * @param rating The user's rating (Again, Hard, Good, Easy)
     * @param now Current timestamp (optional, defaults to real Date)
     */
    calculateNextReview(card: Card, rating: Rating, now: Date = new Date()): ReviewResult {
        // 1. Prepare FSRS Card
        // If card.stats is missing, it's a "New" card, so create an empty FSRS card.
        // If it exists, hydrate it.
        const currentFsrsCard: FSRSCard = card.stats
            ? { ...card.stats } // Clone to avoid mutation issues if any
            : createEmptyCard(now); // New Card

        // 2. Run Scheduler
        // We select the one matching the user's choice.
        const schedulingCards = this.fsrs.repeat(currentFsrsCard, now);

        // @ts-ignore: FSRS returns object indexed by enum, TS has trouble with dynamic keys here
        const resultLog = schedulingCards[rating].log;
        // @ts-ignore
        const nextFsrsCard = schedulingCards[rating].card;

        // 3. Map back to App Card
        const updatedCard: Card = {
            ...card,
            stats: nextFsrsCard,
            nextReviewDate: nextFsrsCard.due.toISOString(),
            status: this.mapStateToStatus(nextFsrsCard.state),
            // We don't update collectionId, front, back, etc.
        };

        return {
            card: updatedCard,
            log: resultLog
        };
    }

    /**
     * Maps FSRS State (0=New, 1=Learning, 2=Review, 3=Relearning) to our String Status
     */
    private mapStateToStatus(state: number): Card['status'] {
        switch (state) {
            case 0: return 'new';
            case 1: return 'learning';
            case 2: return 'review';
            case 3: return 'relearning';
            default: return 'review'; // Fallback
        }
    }
}

export const fsrsService = new FSRSService();
