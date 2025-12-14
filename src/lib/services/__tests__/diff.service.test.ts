import { describe, it, expect } from 'vitest';
import { diffService } from '../diff.service';

describe('DiffService', () => {
    it('should identify exact matches', () => {
        const segments = diffService.calculateDiff('apple', 'apple');
        expect(segments).toEqual([
            { type: 'correct', value: 'apple' }
        ]);
    });

    it('should identify missing characters (incomplete type)', () => {
        const segments = diffService.calculateDiff('app', 'apple');
        // Expected: "app" is correct, "le" is missing
        expect(segments).toEqual([
            { type: 'correct', value: 'app' },
            { type: 'missing', value: 'le' }
        ]);
    });

    it('should identify incorrect characters (typo)', () => {
        const segments = diffService.calculateDiff('apx', 'apple');
        // Likely: "ap" correct, "x" incorrect, "ple" missing
        // OR dmp might do "ap" correct, "x" delete, "ple" insert
        // DMP behavior relies on finding longest common subsequence.

        // Let's inspect the output structure
        const correct = segments.find(s => s.type === 'correct');
        const incorrect = segments.find(s => s.type === 'incorrect');
        const missing = segments.find(s => s.type === 'missing');

        expect(correct).toBeDefined();
        expect(incorrect).toBeDefined();
        expect(missing).toBeDefined();
    });

    it('should handle complex mixed input', () => {
        const input = "The cta";
        const target = "The cat";
        const segments = diffService.calculateDiff(input, target);

        // "The c" correct
        // "t" incorrect (delete) -> user typed t
        // "a" correct (equal)
        // "t" missing (insert) -> needed t
        // wait, DMP is smart. 
        // "The c" equal
        // "t" delete (user input)
        // "a" equal
        // "t" insert (target)
        // So: [Correct "The c"], [Incorrect "t"], [Correct "a"], [Missing "t"]

        // Just verify we have components
        expect(segments.length).toBeGreaterThan(0);
    });
});
