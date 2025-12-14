import { db } from "@/db";
import { v4 as uuidv4 } from "uuid";
import { ExportFileSchema } from "./schemas";
import type { ExportFile } from "./schemas";

export interface ImportResult {
    success: boolean;
    message: string;
    stats?: {
        collections: number;
        cards: number;
        storyblocks: number;
    };
}

export const ImportService = {
    /**
     * Parses and validates a JSON file without importing.
     */
    async parseAndValidate(file: File): Promise<ExportFile> {
        const text = await file.text();
        const json = JSON.parse(text);

        const result = ExportFileSchema.safeParse(json);

        if (!result.success) {
            console.error("Validation failed:", result.error);
            const missingFields = result.error.issues.map(i => i.path.join('.')).join(', ');
            throw new Error(`Invalid file format. Issues with fields: ${missingFields}. Please ensure this is a valid Clozeflash backup.`);
        }

        return result.data;
    },

    /**
     * Execute the import on validated data.
     */
    async executeImport(data: ExportFile): Promise<ImportResult> {
        // 2. Process Data (Transactional)
        try {
            return await db.transaction(
                "rw",
                [db.collections, db.cards, db.storyblocks],
                async () => {
                    const collectionIdMap = new Map<string, string>(); // Old -> New
                    const processedCollections = [];

                    // A. Handle Collections
                    for (const col of data.collections) {
                        const existing = await db.collections.get(col.id);

                        if (existing) {
                            // Collision: Remap
                            const newId = uuidv4();
                            collectionIdMap.set(col.id, newId);

                            processedCollections.push({
                                ...col,
                                id: newId,
                                name: `${col.name} (Imported)`,
                                lastActivityAt: col.lastActivityAt || new Date().toISOString()
                            });
                        } else {
                            // no collision
                            processedCollections.push({
                                ...col,
                                lastActivityAt: col.lastActivityAt || new Date().toISOString()
                            });
                        }
                    }

                    const cardIdMap = new Map<string, string>(); // Old -> New

                    // B. Handle Cards
                    const finalCards = data.cards.map((card) => {
                        const remappedCollectionId = collectionIdMap.get(card.collectionId);
                        let processedCard = { ...card };

                        if (remappedCollectionId) {
                            const newCardId = uuidv4();
                            cardIdMap.set(card.id, newCardId);
                            processedCard = {
                                ...processedCard,
                                id: newCardId,
                                collectionId: remappedCollectionId
                            };
                        }
                        // Ensure stats are compatible (Convert String -> Date)
                        if (processedCard.stats) {
                            processedCard.stats = {
                                ...processedCard.stats,
                                due: new Date(processedCard.stats.due),
                                last_review: processedCard.stats.last_review ? new Date(processedCard.stats.last_review) : undefined
                            } as any;
                        }

                        // Force cast to any to bypass strict status checks if schema diverges slightly from DB
                        return processedCard as any;
                    });

                    // C. Handle Storyblocks
                    const finalStoryblocks = data.storyblocks.map((block) => {
                        const remappedCollectionId = collectionIdMap.get(block.collectionId);
                        if (remappedCollectionId) {
                            // Remap Storyblock ID
                            const newBlockId = uuidv4();

                            // Remap linked cards
                            const newLinkedIds = block.linkedCardIds.map(oldCardId => cardIdMap.get(oldCardId) || oldCardId).filter(Boolean);

                            return {
                                ...block,
                                id: newBlockId,
                                collectionId: remappedCollectionId,
                                linkedCardIds: newLinkedIds
                            };
                        }
                        return block;
                    });


                    // D. Bulk Insert
                    await db.collections.bulkAdd(processedCollections);
                    await db.cards.bulkAdd(finalCards);
                    await db.storyblocks.bulkAdd(finalStoryblocks);

                    return {
                        success: true,
                        message: "Import successful",
                        stats: {
                            collections: processedCollections.length,
                            cards: finalCards.length,
                            storyblocks: finalStoryblocks.length
                        }
                    };
                }
            );
        } catch (error) {
            console.error("Import failed:", error);
            return {
                success: false,
                message: "Failed to import data. " + (error as Error).message,
            };
        }
    },
};
