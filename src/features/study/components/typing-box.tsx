import React, { useRef, useEffect, useState } from 'react';
import { diffService, type DiffSegment } from '@/lib/services/diff.service';
import { cn } from '@/lib/utils';
// import { Input } from '@/components/ui/input'; // Unused, we use native input element

interface TypingBoxProps {
    target: string;
    onComplete?: (isCorrect: boolean) => void;
    className?: string;
}

export function TypingBox({ target, onComplete, className }: TypingBoxProps) {
    const [input, setInput] = useState('');
    const [segments, setSegments] = useState<DiffSegment[]>([]);
    const inputRef = useRef<HTMLInputElement>(null);
    const [isShaking, setIsShaking] = useState(false);

    // Initial diff (all missing)
    useEffect(() => {
        setSegments(diffService.calculateDiff(input, target));
    }, [input, target]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setInput(e.target.value);
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            // Check correctness
            if (input === target) {
                onComplete?.(true);
                setInput(''); // Reset or let parent handle
            } else {
                // Shake animation
                setIsShaking(true);
                setTimeout(() => setIsShaking(false), 500);
            }
        }
    };

    // Auto-focus on mount
    useEffect(() => {
        inputRef.current?.focus();
    }, []);

    // Focus keeper: ensure clicking the div focuses input
    const handleContainerClick = () => {
        inputRef.current?.focus();
    };

    return (
        <div
            className={cn(
                "relative font-mono text-2xl leading-relaxed cursor-text min-h-[64px] flex items-center p-4 border rounded-md bg-card transition-all",
                isShaking && "animate-shake border-destructive",
                className
            )}
            onClick={handleContainerClick}
        >
            {/* The invisible input receiving events */}
            <input
                ref={inputRef}
                value={input}
                onChange={handleChange}
                onKeyDown={handleKeyDown}
                className="absolute inset-0 w-full h-full opacity-0 z-10 block caret-transparent cursor-text p-4"
                spellCheck={false}
                autoComplete="off"
            />

            {/* The rendered feedback layer */}
            <div className="flex flex-wrap break-all pointer-events-none z-0">
                {segments.map((seg, idx) => {
                    if (seg.type === 'correct') {
                        return <span key={idx} className="bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300 rounded-[2px]">{seg.value}</span>;
                    }
                    if (seg.type === 'incorrect') {
                        return <span key={idx} className="bg-rose-100 text-rose-800 line-through decoration-2 decoration-rose-500 dark:bg-rose-900/40 dark:text-rose-300 rounded-[2px]">{seg.value}</span>;
                    }
                    if (seg.type === 'missing') {
                        return <span key={idx} className="opacity-40 text-muted-foreground">{seg.value}</span>;
                    }
                    return null;
                })}
            </div>
            {/* Custom Caret... tricky to position exactly. 
                 Native caret is hidden because input is opacity 0. 
                 But focusing opacity 0 input might show native caret if color not set? 
                 Actually `caret-transparent` handles it.
                 We might want a blinking cursor at the end of the Last Correct/Incorrect segment? 
                 For MVP, let's stick to just the feedback.
              */}
        </div>
    );
}
