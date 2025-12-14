export type CardType = 'word' | 'sentence';

export class TokenizerService {
    /**
     * Classifies text as 'word' or 'sentence' based on token count.
     * Rule: <= 3 words = 'word', > 3 words = 'sentence'.
     * Splits by spaces, filters out empty strings.
     */
    static classify(text: string): CardType {
        const trimmed = text.trim();
        if (!trimmed) return 'word'; // Default empty to word

        // Split by whitespace and filter empty strings to handle multiple spaces
        const tokens = trimmed.split(/\s+/).filter(Boolean);

        return tokens.length > 3 ? 'sentence' : 'word';
    }
}
