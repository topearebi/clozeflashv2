import Dexie from 'dexie';
import { db } from '@/db';
import type { Card, CardStatus, EntityId } from '@/types/db';

export class CardsRepository {
    static async create(card: Card): Promise<EntityId> {
        await db.cards.add(card);
        return card.id;
    }

    static async getById(id: EntityId): Promise<Card | undefined> {
        return db.cards.get(id);
    }

    static async getByCollection(collectionId: EntityId): Promise<Card[]> {
        return db.cards.where('collectionId').equals(collectionId).toArray();
    }

    static async getDueCards(limit: number = 20): Promise<Card[]> {
        const now = new Date().toISOString();

        // Query compound index [status+nextReviewDate]
        // We want cards where status='review' AND nextReviewDate <= now
        return db.cards
            .where('[status+nextReviewDate]')
            .between(
                ['review', Dexie.minKey],
                ['review', now],
                true, // include lower bound
                true  // include upper bound
            )
            .limit(limit)
            .toArray();
    }

    static async getNewCards(limit: number = 20): Promise<Card[]> {
        // We want cards where status='new'
        // Since 'status' is indexed, we can just use equals
        return db.cards
            .where('status')
            .equals('new' as CardStatus)
            .limit(limit)
            .toArray();
    }

    static async getDueCardsByCollection(collectionId: EntityId, limit: number = 20): Promise<Card[]> {
        const now = new Date().toISOString();
        // Since we don't have a [collectionId+status+nextReviewDate] index, we filter manually after a broader query
        // OR better: use the 'collectionId' index and filter in JS if the set is small.
        // Given offline-first/IndexedDB limits, filtering on 'collectionId' first is usually fastest if decks aren't massive.
        // Let's rely on Dexie's compound capabilities if we had them.
        // For now, simple filter chain.

        return db.cards
            .where('collectionId').equals(collectionId)
            .filter(card => card.status === 'review' && (card.nextReviewDate ? card.nextReviewDate <= now : false))
            .limit(limit)
            .toArray();
    }

    static async getNewCardsByCollection(collectionId: EntityId, limit: number = 20): Promise<Card[]> {
        return db.cards
            .where('collectionId').equals(collectionId)
            .filter(card => card.status === 'new')
            .limit(limit)
            .toArray();
    }

    static async delete(id: EntityId): Promise<void> {
        await db.cards.delete(id);
    }

    static async update(card: Card): Promise<void> {
        await db.cards.put(card);
    }
}
