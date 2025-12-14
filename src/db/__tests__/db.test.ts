import Dexie from 'dexie';
import { describe, it, expect, beforeEach } from 'vitest';
import { db } from '../index';
import { v4 as uuidv4 } from 'uuid';
import type { Collection, Card } from '@/types/db';

// Note: fake-indexeddb is automatically handled by vitest via setup (we'll ensure that next), 
// but for now we just import the db and try to use it. 
// If setup is missing, we might need to verify that in the next step.
// Based on instructions, we assume environment is ready or we just run it.

describe('Database Schema (Dexie)', () => {
    beforeEach(async () => {
        await db.delete();
        await db.open();
    });

    it('should create a collection', async () => {
        const id = uuidv4();
        const collection: Collection = {
            id,
            name: 'Test French',
            createdAt: new Date().toISOString(),
            lastActivityAt: new Date().toISOString()
        };

        await db.collections.add(collection);
        const retrieved = await db.collections.get(id);

        expect(retrieved).toBeDefined();
        expect(retrieved?.name).toBe('Test French');
    });

    it('should support compound index queries for FSRS', async () => {
        const collectionId = uuidv4();

        // Items to insert
        const card1: Card = {
            id: uuidv4(),
            collectionId,
            type: 'word',
            front: 'Hello',
            back: 'Bonjour',
            status: 'review',
            nextReviewDate: '2023-01-01T00:00:00Z', // Past
            createdAt: new Date().toISOString()
        };

        const card2: Card = {
            id: uuidv4(),
            collectionId,
            type: 'word',
            front: 'World',
            back: 'Monde',
            status: 'review',
            nextReviewDate: '2050-01-01T00:00:00Z', // Future
            createdAt: new Date().toISOString()
        };

        const card3: Card = {
            id: uuidv4(),
            collectionId,
            type: 'word',
            front: 'New One',
            back: 'Nouveau',
            status: 'new', // Not review
            createdAt: new Date().toISOString()
        };

        await db.cards.bulkAdd([card1, card2, card3]);

        // Query: status 'review' AND nextReviewDate < '2024-01-01'
        // Using Dexie where() clause with compound index if possible, or simple chaining
        // Dexie compound index usage: where('['status+nextReviewDate']').between(...)

        // Actually, for compound indexes in Dexie, we query like this:
        const dueCards = await db.cards
            .where('[status+nextReviewDate]')
            .between(
                ['review', Dexie.minKey],
                ['review', '2024-01-01T00:00:00Z']
            )
            .toArray();

        expect(dueCards.length).toBe(1);
        expect(dueCards[0].id).toBe(card1.id);
    });

    it('should store audio blobs separated from cards', async () => {
        // This test ensures the table exists and accepts blobs
        // Note: in JSDOM/Node 'Blob' might be tricky without polyfills, 
        // but vitest-environment-jsdom provides it.

        const blob = new Blob(["test audio content"], { type: 'text/plain' });
        const id = uuidv4();

        await db.audio_blobs.add({
            id,
            blob,
            mimeType: 'text/plain',
            size: 100,
            createdAt: new Date().toISOString()
        });

        const retrieved = await db.audio_blobs.get(id);
        expect(retrieved).toBeDefined();
        expect(retrieved?.id).toBe(id);
    });
});
