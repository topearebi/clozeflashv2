import { db } from '@/db';
import type { EntityId } from '@/types/db';
import { v4 as uuidv4 } from 'uuid';

export class AudioRepository {
    static async saveAudio(blob: Blob): Promise<EntityId> {
        const id = uuidv4();
        const now = new Date().toISOString();

        await db.audio_blobs.add({
            id,
            blob,
            mimeType: blob.type,
            size: blob.size,
            createdAt: now
        });

        return id;
    }

    static async getAudio(id: EntityId): Promise<Blob | undefined> {
        const record = await db.audio_blobs.get(id);
        return record?.blob;
    }

    static async deleteAudio(id: EntityId): Promise<void> {
        await db.audio_blobs.delete(id);
    }
}
