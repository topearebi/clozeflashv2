import { db } from "@/db";
import type { ExportFile } from "./schemas";

export const ExportService = {
    /**
     * Generates a JSON backup of all collections, cards, and storyblocks.
     * Note: Audio blobs are NOT included in this version.
     */
    async generateBackup(): Promise<void> {
        const collections = await db.collections.toArray();
        const cards = await db.cards.toArray();
        const storyblocks = await db.storyblocks.toArray();

        const timestamp = new Date().toISOString();

        // We strictly type this to match our Zod schema
        const exportData: ExportFile = {
            version: 1,
            timestamp,
            collections: collections.map(c => ({
                ...c,
                // Ensure consistency if optional fields are missing
                ttsVoiceId: c.ttsVoiceId || undefined,
                lastActivityAt: c.lastActivityAt || undefined
            })),
            cards: cards.map(c => ({
                ...c,
                audioId: undefined, // Explicitly strip audioId
                meta: c.meta || undefined,
                nextReviewDate: c.nextReviewDate || undefined,
                // Ensure stats compatibility (Convert Date -> String)
                stats: c.stats ? {
                    due: new Date(c.stats.due).toISOString(),
                    stability: c.stats.stability,
                    difficulty: c.stats.difficulty,
                    elapsed_days: c.stats.elapsed_days,
                    scheduled_days: c.stats.scheduled_days,
                    reps: c.stats.reps,
                    lapses: c.stats.lapses,
                    state: c.stats.state,
                    last_review: c.stats.last_review ? new Date(c.stats.last_review).toISOString() : undefined
                } : undefined,
                // Cast status to any to bypass generic enum issues if they persist, but schema is updated now
                status: c.status as any
            })),
            storyblocks: storyblocks.map(s => ({
                ...s
            }))
        };

        const fileName = `clozeflash_backup_${timestamp.split('T')[0]}.json`;
        downloadJson(exportData, fileName);
    }
};

/**
 * Helper to trigger browser file download
 */
function downloadJson(data: object, filename: string) {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();

    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}
