import { db } from '@/db';
import type { Collection, EntityId } from '@/types/db';
import { v4 as uuidv4 } from 'uuid';

export class CollectionsRepository {
    static async create(name: string, ttsVoiceId?: string): Promise<EntityId> {
        const id = uuidv4();
        const now = new Date().toISOString();

        const collection: Collection = {
            id,
            name,
            ttsVoiceId,
            createdAt: now,
            lastActivityAt: now
        };

        await db.collections.add(collection);
        return id;
    }

    static async getAll(): Promise<Collection[]> {
        return db.collections.toArray();
    }

    static async getById(id: EntityId): Promise<Collection | undefined> {
        return db.collections.get(id);
    }

    static async delete(id: EntityId): Promise<void> {
        await db.transaction('rw', db.collections, db.cards, db.storyblocks, async () => {
            // Cascade delete cards
            await db.cards.where('collectionId').equals(id).delete();

            // Cascade delete storyblocks
            await db.storyblocks.where('collectionId').equals(id).delete();

            // Delete the collection itself
            await db.collections.delete(id);
        });
    }
}
