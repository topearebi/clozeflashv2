export interface ParsedSegment {
    id: string; // generated index-based ID
    text: string;
    index: number;
}

export const StoryParserService = {
    splitIntoSentences(text: string): ParsedSegment[] {
        if (!text) return [];

        // Ideally use Intl.Segmenter if widely supported, defaulting to Regex for now
        // Simple regex split for MVP. Handles '.', '?', '!' followed by space or EOF.
        // Captures dimensions of what is a "sentence".

        // This regex splits on common sentence terminators but keeps the terminator.
        // (?<=[.!?])\s+ splits AFTER a terminator followed by whitespace.
        // Note: This is a basic heuristic.

        const rawSegments = text.split(/(?<=[.!?])\s+/);

        return rawSegments
            .map((seg, i) => ({
                id: `seg-${i}`,
                text: seg.trim(),
                index: i
            }))
            .filter(seg => seg.text.length > 0);
    }
};
