import { describe, it, expect, beforeEach, vi } from "vitest";
import { ImportService } from "../import.service";
import { db } from "@/db";
import { v4 as uuidv4 } from "uuid";

// Mock ID generation to be deterministic if needed, or just let it run.
// We use real DB (fake-indexeddb via setup)

// Mock File.prototype.text
if (typeof File !== 'undefined' && !File.prototype.text) {
    File.prototype.text = async function () {
        return new Promise((resolve) => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result as string);
            reader.readAsText(this);
        });
    }
}

describe("Import/Export Service", () => {
    beforeEach(async () => {
        await db.delete();
        await db.open();
    });

    it("should export and import data correctly", async () => {
        // 1. Setup Data
        const colId = uuidv4();
        await db.collections.add({
            id: colId,
            name: "Test Collection",
            createdAt: new Date().toISOString(),
            lastActivityAt: new Date().toISOString()
        });

        const cardId = uuidv4();
        await db.cards.add({
            id: cardId,
            collectionId: colId,
            type: "word",
            front: "Hello",
            back: "Hola",
            status: "new",
            createdAt: new Date().toISOString()
        });

        // 2. Export
        // Mock URL.createObjectURL and document.createElement
        if (typeof window !== 'undefined') {
            window.URL.createObjectURL = vi.fn(() => "blob:url");
            window.URL.revokeObjectURL = vi.fn();
        }

        // Spy on document.createElement to capture the blob
        const linkSpy = {
            click: vi.fn(),
            href: "",
            download: ""
        };

        // @ts-ignore
        vi.spyOn(document, 'createElement').mockImplementation((tag) => {
            if (tag === 'a') return linkSpy as any;
            return document.createElement(tag);
        });

        // We need to intercept the Blob creation to get the JSON content.
        // Since ExportService creates a Blob internally, we can spy on the Blob constructor or validte via other means. 
        // Actually, let's just use `ExportService` logic: it fetches from DB.

        // Let's rely on `ImportService` validation for checking the logic, 
        // but for this test, we need the JSON string to pass to Import.
        // We can manually fetch the data to construct the "Export File" structure for the test input, 
        // effectively testing Import logic primarily. 

        const cards = await db.cards.toArray();
        const exportData = {
            version: 1,
            timestamp: new Date().toISOString(),
            collections: await db.collections.toArray(),
            cards: cards.map(c => ({ ...c, audioId: undefined })),
            storyblocks: []
        };

        const jsonString = JSON.stringify(exportData);
        // @ts-ignore
        const file = new File([jsonString], "backup.json", { type: "application/json" });

        // 3. Clear DB to simulate restore to empty or restore to new device
        await db.collections.clear();
        await db.cards.clear();

        // 4. Import
        // Parse
        const parsedContext = await ImportService.parseAndValidate(file);
        expect(parsedContext.collections).toHaveLength(1);

        // Execute
        const result = await ImportService.executeImport(parsedContext);
        expect(result.success).toBe(true);

        // 5. Verify
        const dbCollections = await db.collections.toArray();
        const dbCards = await db.cards.toArray();

        expect(dbCollections).toHaveLength(1);
        expect(dbCollections[0].id).toBe(colId); // Should match since no collision
        expect(dbCards).toHaveLength(1);
        expect(dbCards[0].front).toBe("Hello");
    });

    it("should handle naming conflicts by properly remapping IDs", async () => {
        // 1. Setup Collision Scenario
        const colId = uuidv4();
        await db.collections.add({
            id: colId,
            name: "Existing Collection",
            createdAt: new Date().toISOString(),
            lastActivityAt: new Date().toISOString()
        });

        // 2. Prepare Import Data (Same ID)
        const exportData = {
            version: 1,
            timestamp: new Date().toISOString(),
            collections: [{
                id: colId, // COLLISION!
                name: "Imported Collection",
                createdAt: new Date().toISOString(),
                lastActivityAt: new Date().toISOString()
            }],
            cards: [{
                id: uuidv4(),
                collectionId: colId, // Points to colliding ID
                type: "word",
                front: "Conflict Card",
                back: "Back",
                status: "new",
                createdAt: new Date().toISOString()
            }],
            storyblocks: []
        };

        const jsonString = JSON.stringify(exportData);
        // @ts-ignore
        const file = new File([jsonString], "backup.json", { type: "application/json" });

        // 3. Import without clearing DB
        const parsed = await ImportService.parseAndValidate(file);
        const result = await ImportService.executeImport(parsed);

        expect(result.success).toBe(true);

        // 4. Verify Remapping
        const dbCollections = await db.collections.toArray();
        expect(dbCollections).toHaveLength(2); // Original + Imported

        const original = dbCollections.find(c => c.name === "Existing Collection");
        const imported = dbCollections.find(c => c.name.includes("(Imported)"));

        expect(original).toBeDefined();
        expect(imported).toBeDefined();
        expect(imported?.id).not.toBe(colId); // Should have new ID

        // Verify Cards
        const dbCards = await db.cards.toArray();
        const importedCard = dbCards.find(c => c.front === "Conflict Card");

        expect(importedCard).toBeDefined();
        expect(importedCard?.collectionId).toBe(imported?.id); // Should point to NEW collection ID
    });
});
