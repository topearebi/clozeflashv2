import type { Card as FSRSCard } from 'ts-fsrs';

export type EntityId = string; // UUID v4

export interface Collection {
    id: EntityId;
    name: string;
    ttsVoiceId?: string;
    createdAt: string; // ISO Date
    lastActivityAt: string; // ISO Date
}

export type CardType = 'word' | 'sentence';
export type CardStatus = 'new' | 'learning' | 'review' | 'relearning' | 'mastered';

export interface Card {
    id: EntityId;
    collectionId: EntityId;
    type: CardType;
    front: string;
    back: string;
    meta?: string; // Additional context/notes

    // FSRS Core Data
    status: CardStatus;
    nextReviewDate?: string; // ISO Date or null if new. INDEXED for queries.

    // FSRS Internal Stats (JSON stored as object)
    stats?: FSRSCard;

    // Media Linking
    audioId?: EntityId;

    createdAt: string;
}

export interface Storyblock {
    id: EntityId;
    collectionId: EntityId;
    title: string;
    content: string; // The full text
    linkedCardIds: EntityId[];
    createdAt: string;
}

export interface AudioBlob {
    id: EntityId;
    blob: Blob;
    mimeType: string;
    size: number;
    createdAt: string;
}
