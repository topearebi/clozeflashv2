import { db } from '@/db';
import type { Storyblock } from '@/types/db';
import { v4 as uuidv4 } from 'uuid';

export const StoryblocksRepository = {
    async getByCollection(collectionId: string): Promise<Storyblock[]> {
        return await db.storyblocks.where('collectionId').equals(collectionId).toArray();
    },

    async getById(id: string): Promise<Storyblock | undefined> {
        return await db.storyblocks.get(id);
    },

    async create(data: Omit<Storyblock, 'id' | 'createdAt' | 'linkedCardIds'>): Promise<string> {
        const id = uuidv4();
        const storyblock: Storyblock = {
            ...data,
            id,
            linkedCardIds: [],
            createdAt: new Date().toISOString()
        };
        await db.storyblocks.add(storyblock);
        return id;
    },

    async delete(id: string): Promise<void> {
        await db.storyblocks.delete(id);
    },

    async addLinkedCard(storyId: string, cardId: string): Promise<void> {
        const story = await db.storyblocks.get(storyId);
        if (story) {
            const updatedLinks = [...story.linkedCardIds, cardId];
            await db.storyblocks.update(storyId, { linkedCardIds: updatedLinks });
        }
    }
};
