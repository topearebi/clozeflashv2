import { db } from '@/db';

export interface StorageStats {
    count: number;
    totalSize: number; // Bytes
}

export interface CleanupReport {
    freedCount: number;
    freedSize: number;
}

export class AudioStorageService {
    static async getStats(): Promise<StorageStats> {
        const blobs = await db.audio_blobs.toArray();
        const count = blobs.length;
        const totalSize = blobs.reduce((sum, blob) => sum + (blob.size || 0), 0);

        return { count, totalSize };
    }

    static async cleanupOrphans(): Promise<CleanupReport> {
        // 1. Get all utilized audio IDs from Cards
        const cards = await db.cards.toArray();
        const usedAudioIds = new Set(
            cards
                .filter(c => c.audioId)
                .map(c => c.audioId!)
        );

        // 2. Get all existing audio blobs
        const allBlobs = await db.audio_blobs.toArray();

        // 3. Identify Orphans
        const orphans = allBlobs.filter(blob => !usedAudioIds.has(blob.id));

        if (orphans.length === 0) {
            return { freedCount: 0, freedSize: 0 };
        }

        // 4. Delete Orphans
        const freedSize = orphans.reduce((sum, blob) => sum + (blob.size || 0), 0);
        const orphanIds = orphans.map(blob => blob.id);

        await db.audio_blobs.bulkDelete(orphanIds);

        return {
            freedCount: orphans.length,
            freedSize
        };
    }
}
