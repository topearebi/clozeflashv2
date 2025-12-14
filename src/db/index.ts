import Dexie, { type Table } from 'dexie';
import type { Collection, Card, Storyblock, AudioBlob } from '@/types/db';

export class ClozeflashDB extends Dexie {
    collections!: Table<Collection>;
    cards!: Table<Card>;
    storyblocks!: Table<Storyblock>;
    audio_blobs!: Table<AudioBlob>;

    constructor() {
        super('ClozeflashDB');

        // Version 1
        this.version(1).stores({
            collections: 'id, name', // Primary Key: id
            cards: 'id, collectionId, status, nextReviewDate, type, [status+nextReviewDate]',
            // Indexes explained:
            // collectionId: To list cards in a deck
            // status: To Filter "New" vs "Review"
            // nextReviewDate: To query "Due < Now"
            // [status+nextReviewDate]: Efficiently fetch "Due Reviews" 
            storyblocks: 'id, collectionId',
            audio_blobs: 'id'
        });
    }
}

export const db = new ClozeflashDB();
