import { diff_match_patch, DIFF_INSERT, DIFF_DELETE, DIFF_EQUAL } from 'diff-match-patch';

export type DiffType = 'correct' | 'incorrect' | 'missing';

export interface DiffSegment {
    type: DiffType;
    value: string;
}

export class DiffService {
    private dmp: any; // diff-match-patch types are tricky with esModuleInterop, using any to bypass for now as behavior is tested

    constructor() {
        this.dmp = new diff_match_patch();
    }

    /**
     * Calculates the difference between the user input and target text.
     * Returns an array of segments for rendering colored feedback.
     */
    calculateDiff(input: string, target: string): DiffSegment[] {
        // Compute standard diff
        const diffs = this.dmp.diff_main(input, target);
        this.dmp.diff_cleanupSemantic(diffs);

        const segments: DiffSegment[] = [];

        for (const [operation, text] of diffs) {
            switch (operation) {
                case DIFF_EQUAL:
                    // Matched text -> Correct
                    segments.push({ type: 'correct', value: text });
                    break;
                case DIFF_DELETE:
                    // Text present in input but NOT in target -> Incorrect (User typed extra/wrong)
                    segments.push({ type: 'incorrect', value: text });
                    break;
                case DIFF_INSERT:
                    // Text present in target but NOT in input -> Missing (User hasn't typed yet or skipped)
                    segments.push({ type: 'missing', value: text });
                    break;
            }
        }

        return segments;
    }
}

export const diffService = new DiffService();
