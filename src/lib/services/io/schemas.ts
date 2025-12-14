import { z } from "zod";

// Base entity schema with common fields might be useful, 
// but we'll define specific schemas to be strict about what we import.

export const CollectionImportSchema = z.object({
    id: z.string().uuid(),
    name: z.string().min(1),
    ttsVoiceId: z.string().optional(),
    createdAt: z.string(), // ISO Date string
    lastActivityAt: z.string().optional(),
});

export const CardImportSchema = z.object({
    id: z.string().uuid(),
    collectionId: z.string().uuid(),
    type: z.enum(["word", "sentence"]),
    front: z.string(),
    back: z.string(),
    meta: z.string().optional(),
    status: z.enum(["new", "learning", "review", "relearning", "mastered"]),
    nextReviewDate: z.string().optional(), // ISO Date string
    // We validate stats structure but make it optional as it might be reset or missing
    stats: z.object({
        due: z.string(),
        stability: z.number(),
        difficulty: z.number(),
        elapsed_days: z.number(),
        scheduled_days: z.number(),
        reps: z.number(),
        lapses: z.number(),
        state: z.number(),
        last_review: z.string().optional(),
    }).optional(),
    createdAt: z.string(),
    // We exclude audioId for now as we aren't exporting audio blobs in this version
    audioId: z.string().optional(),
});

export const StoryblockImportSchema = z.object({
    id: z.string().uuid(),
    collectionId: z.string().uuid(),
    title: z.string(),
    content: z.string(),
    linkedCardIds: z.array(z.string().uuid()),
    createdAt: z.string(),
});

export const ExportFileSchema = z.object({
    version: z.number().int().positive(),
    timestamp: z.string(),
    collections: z.array(CollectionImportSchema),
    cards: z.array(CardImportSchema),
    storyblocks: z.array(StoryblockImportSchema),
});

export type ExportFile = z.infer<typeof ExportFileSchema>;
export type CollectionImport = z.infer<typeof CollectionImportSchema>;
export type CardImport = z.infer<typeof CardImportSchema>;
export type StoryblockImport = z.infer<typeof StoryblockImportSchema>;
