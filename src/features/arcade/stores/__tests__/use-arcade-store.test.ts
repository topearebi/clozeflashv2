import { describe, it, expect, beforeEach, vi } from 'vitest';
import { useArcadeStore } from '../use-arcade-store';
import { CardsRepository } from '@/db/repositories/cards.repository';

// Mock dependencies
vi.mock('@/db/repositories/cards.repository', () => ({
    CardsRepository: {
        getDueCardsByCollection: vi.fn(),
        getNewCardsByCollection: vi.fn(),
    },
}));

describe('useArcadeStore (Memory Rounds)', () => {
    const mockCards = [
        { id: '1', front: 'A', back: 'Alpha' },
        { id: '2', front: 'B', back: 'Beta' },
        { id: '3', front: 'C', back: 'Charlie' },
        { id: '4', front: 'D', back: 'Delta' },
        { id: '5', front: 'E', back: 'Echo' },
    ];

    beforeEach(() => {
        useArcadeStore.getState().reset();
        vi.clearAllMocks();
    });

    it('initializes memory game correctly', async () => {
        // Setup mock return
        (CardsRepository.getDueCardsByCollection as any).mockResolvedValue([...mockCards]);

        await useArcadeStore.getState().startGame('col1', 'memory-rounds');

        const state = useArcadeStore.getState();
        expect(state.gameState).toBe('playing');
        expect(state.gameMode).toBe('memory-rounds');
        expect(state.round).toBe(1);
        expect(state.batchSize).toBe(3);
        expect(state.memoryPhase).toBe('study');
        expect(state.studyQueue).toHaveLength(3);
        expect(state.recallQueue).toHaveLength(0);
        expect(state.currentCard?.id).toBe(state.studyQueue[0].id);
    });

    it('advances through study phase and switches to recall', async () => {
        (CardsRepository.getDueCardsByCollection as any).mockResolvedValue([...mockCards]);
        await useArcadeStore.getState().startGame('col1', 'memory-rounds');

        // Study Card 1
        expect(useArcadeStore.getState().studyIndex).toBe(0);

        // Advance to 2
        useArcadeStore.getState().advanceStudy();
        expect(useArcadeStore.getState().studyIndex).toBe(1);

        // Advance to 3
        useArcadeStore.getState().advanceStudy();
        expect(useArcadeStore.getState().studyIndex).toBe(2);

        // Advance to Recall
        useArcadeStore.getState().advanceStudy();

        const state = useArcadeStore.getState();
        expect(state.memoryPhase).toBe('recall');
        expect(state.recallQueue).toHaveLength(3);
        expect(state.currentCard).toBeDefined();
        // Recall queue should be shuffled, but contained in original batch
        // We compare against the studyQueue because we know that's what was just studied.
        // The store likely shuffles the initial pool, so we can't rely on mockCards.slice(0,3) match.
        expect(useArcadeStore.getState().studyQueue).toContainEqual(state.currentCard);
    });

    it('handles correct recall answers and levels up', async () => {
        (CardsRepository.getDueCardsByCollection as any).mockResolvedValue([...mockCards]);
        await useArcadeStore.getState().startGame('col1', 'memory-rounds');

        // Fast forward to recall
        useArcadeStore.getState().advanceStudy();
        useArcadeStore.getState().advanceStudy();
        useArcadeStore.getState().advanceStudy();

        // Verify in recall
        expect(useArcadeStore.getState().memoryPhase).toBe('recall');

        // Submit 3 correct answers
        // Submit 3 correct answers

        // 1st Correct
        useArcadeStore.getState().submitAnswer(true);
        expect(useArcadeStore.getState().recallQueue).toHaveLength(2);
        expect(useArcadeStore.getState().score).toBe(10); // 10 pts

        // 2nd Correct
        useArcadeStore.getState().submitAnswer(true);
        expect(useArcadeStore.getState().recallQueue).toHaveLength(1);
        expect(useArcadeStore.getState().score).toBe(20);

        // 3rd Correct (Last one) -> Level Up
        useArcadeStore.getState().submitAnswer(true);

        const nextState = useArcadeStore.getState();
        expect(nextState.round).toBe(2);
        expect(nextState.batchSize).toBe(4); // 3 + 1
        expect(nextState.memoryPhase).toBe('study');
        expect(nextState.studyQueue).toHaveLength(4);
        expect(nextState.score).toBeGreaterThan(20); // Bonus added
    });

    it('triggers game over on incorrect recall', async () => {
        (CardsRepository.getDueCardsByCollection as any).mockResolvedValue([...mockCards]);
        await useArcadeStore.getState().startGame('col1', 'memory-rounds');

        // Fast forward to recall
        useArcadeStore.getState().advanceStudy();
        useArcadeStore.getState().advanceStudy();
        useArcadeStore.getState().advanceStudy();

        // Wrong Answer
        useArcadeStore.getState().submitAnswer(false);

        expect(useArcadeStore.getState().gameState).toBe('game-over');
    });
});
