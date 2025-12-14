import { describe, it, expect } from 'vitest';
import { TokenizerService } from '../tokenizer.service';

describe('TokenizerService', () => {
    it('classifies single words as word', () => {
        expect(TokenizerService.classify('Cat')).toBe('word');
        expect(TokenizerService.classify('Bonjour')).toBe('word');
    });

    it('classifies short phrases (<= 3 words) as word', () => {
        expect(TokenizerService.classify('The black cat')).toBe('word'); // 3 tokens
        expect(TokenizerService.classify('Le chat noir')).toBe('word');
    });

    it('classifies sentences (> 3 words) as sentence', () => {
        expect(TokenizerService.classify('The cat eats the mouse')).toBe('sentence'); // 5 tokens
        expect(TokenizerService.classify('Le chat mange la souris')).toBe('sentence');
    });

    it('handles extra whitespace correctly', () => {
        expect(TokenizerService.classify('  The   cat  ')).toBe('word'); // 2 tokens actual
    });

    it('handles empty strings as word', () => {
        expect(TokenizerService.classify('')).toBe('word');
    });
});
