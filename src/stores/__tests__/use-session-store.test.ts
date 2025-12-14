import { describe, it, expect, vi, beforeEach } from 'vitest';
import { useSessionStore } from '../use-session-store';
import { CardsRepository } from '@/db/repositories/cards.repository';
import { Rating } from '@/lib/services/fsrs.service';
import type { Card } from '@/types/db';

// Mock Dependencies
vi.mock('@/db/repositories/cards.repository', () => ({
    CardsRepository: {
        getDueCardsByCollection: vi.fn(),
        getNewCardsByCollection: vi.fn(),
        update: vi.fn(),
    }
}));

const mockCards: Card[] = [
    { id: '1', front: 'A', back: 'B', status: 'new', type: 'word', collectionId: 'c1', createdAt: '' },
    { id: '2', front: 'C', back: 'D', status: 'new', type: 'word', collectionId: 'c1', createdAt: '' },
];

describe('useSessionStore', () => {
    beforeEach(() => {
        useSessionStore.getState().endSession(); // Reset
        vi.clearAllMocks();
    });

    it('initializes session with cards', async () => {
        (CardsRepository.getDueCardsByCollection as any).mockResolvedValue([]);
        (CardsRepository.getNewCardsByCollection as any).mockResolvedValue(mockCards);

        await useSessionStore.getState().initSession('c1');

        const state = useSessionStore.getState();
        expect(state.status).toBe('active');
        expect(state.queue.length).toBe(2);
        expect(state.currentIndex).toBe(0);
        expect(CardsRepository.getDueCardsByCollection).toHaveBeenCalled();
    });

    it('moves to next card on Good rating', async () => {
        // Setup manual state
        useSessionStore.setState({
            status: 'active',
            queue: [...mockCards],
            currentIndex: 0,
            results: []
        });

        await useSessionStore.getState().submitGrade(Rating.Good);

        const state = useSessionStore.getState();
        expect(state.currentIndex).toBe(1);
        expect(CardsRepository.update).toHaveBeenCalledWith(expect.objectContaining({ id: '1' }));
    });

    it('re-queues card on Again rating', async () => {
        // Setup manual state
        useSessionStore.setState({
            status: 'active',
            queue: [...mockCards], // 2 cards
            currentIndex: 0,
            results: []
        });

        // Act: Grade "Again" on 1st card
        await useSessionStore.getState().submitGrade(Rating.Again);

        const state = useSessionStore.getState();

        // Assert:
        // Original Queue: [1, 2]
        // After Again: [1(done), 2, 1(reinserted)] -> Length 3
        expect(state.queue.length).toBe(3);
        expect(state.queue[2].id).toBe('1'); // Should appear at end (since 0+3 > 2)
        expect(state.currentIndex).toBe(1); // Pointer moves to next
    });

    it('completes session when queue finished', async () => {
        useSessionStore.setState({
            status: 'active',
            queue: [mockCards[0]],
            currentIndex: 0,
            results: []
        });

        await useSessionStore.getState().submitGrade(Rating.Good);

        const state = useSessionStore.getState();
        expect(state.status).toBe('summary');
    });
});
