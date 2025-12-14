import { useEffect } from 'react';
import { Rating } from '@/lib/services/fsrs.service';
import { Button } from '@/components/ui/button';

interface GradingControlsProps {
    isRevealed: boolean;
    onReveal: () => void;
    onGrade: (rating: Rating) => void;
    disabled?: boolean;
}

export function GradingControls({ isRevealed, onReveal, onGrade, disabled }: GradingControlsProps) {
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (disabled) return;

            if (e.code === 'Space') {
                e.preventDefault();
                if (!isRevealed) {
                    onReveal();
                }
            }

            if (isRevealed) {
                switch (e.key) {
                    case '1': onGrade(Rating.Again); break;
                    case '2': onGrade(Rating.Hard); break;
                    case '3': onGrade(Rating.Good); break;
                    case '4': onGrade(Rating.Easy); break;
                }
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isRevealed, onReveal, onGrade, disabled]);

    if (!isRevealed) {
        return (
            <div className="w-full max-w-md pb-safe">
                <Button
                    size="lg"
                    className="w-full h-14 text-lg font-semibold"
                    onClick={onReveal}
                    disabled={disabled}
                >
                    Show Answer (Space)
                </Button>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-4 gap-2 w-full max-w-md pb-safe">
            <div className="flex flex-col gap-1">
                <Button
                    variant="ghost"
                    className="h-14 flex flex-col items-center justify-center bg-rose-100 hover:bg-rose-200 text-rose-800 dark:bg-rose-900/20 dark:text-rose-200 dark:hover:bg-rose-900/40"
                    onClick={() => onGrade(Rating.Again)}
                    disabled={disabled}
                >
                    <span className="font-bold">Again</span>
                    <span className="text-[10px] opacity-70">1m</span>
                </Button>
                <span className="text-center text-xs text-muted-foreground font-mono">1</span>
            </div>

            <div className="flex flex-col gap-1">
                <Button
                    variant="ghost"
                    className="h-14 flex flex-col items-center justify-center bg-amber-100 hover:bg-amber-200 text-amber-800 dark:bg-amber-900/20 dark:text-amber-200 dark:hover:bg-amber-900/40"
                    onClick={() => onGrade(Rating.Hard)}
                    disabled={disabled}
                >
                    <span className="font-bold">Hard</span>
                    <span className="text-[10px] opacity-70">2d</span>
                </Button>
                <span className="text-center text-xs text-muted-foreground font-mono">2</span>
            </div>

            <div className="flex flex-col gap-1">
                <Button
                    variant="ghost"
                    className="h-14 flex flex-col items-center justify-center bg-emerald-100 hover:bg-emerald-200 text-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-200 dark:hover:bg-emerald-900/40"
                    onClick={() => onGrade(Rating.Good)}
                    disabled={disabled}
                >
                    <span className="font-bold">Good</span>
                    <span className="text-[10px] opacity-70">3d</span>
                </Button>
                <span className="text-center text-xs text-muted-foreground font-mono">3</span>
            </div>

            <div className="flex flex-col gap-1">
                <Button
                    variant="ghost"
                    className="h-14 flex flex-col items-center justify-center bg-sky-100 hover:bg-sky-200 text-sky-800 dark:bg-sky-900/20 dark:text-sky-200 dark:hover:bg-sky-900/40"
                    onClick={() => onGrade(Rating.Easy)}
                    disabled={disabled}
                >
                    <span className="font-bold">Easy</span>
                    <span className="text-[10px] opacity-70">5d</span>
                </Button>
                <span className="text-center text-xs text-muted-foreground font-mono">4</span>
            </div>
        </div>
    );
}
