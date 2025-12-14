import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

interface CountdownBarProps {
    duration: number; // in ms
    isRunning: boolean;
    onComplete: () => void;
    resetKey: string | number; // Changing this resets the animation
    className?: string;
}

export function CountdownBar({ duration, isRunning, onComplete, resetKey, className }: CountdownBarProps) {
    const [active, setActive] = useState(false);

    useEffect(() => {
        // console.log("Timer Effect", { isRunning, resetKey });
        if (isRunning) {
            // Trigger reflow/activation
            // Small timeout to ensure DOM paints before animation starts? 
            const timer = setTimeout(() => setActive(true), 50);
            return () => clearTimeout(timer);
        } else {
            setActive(false);
        }

        // Cleanup
        return () => setActive(false);
    }, [isRunning, resetKey]);

    return (
        <div className={cn("w-full h-2 bg-slate-100 rounded-full overflow-hidden", className)}>
            <div
                key={resetKey} // Crucial: forces DOM replacement to restart CSS animation from 100%
                className={cn(
                    "h-full bg-indigo-500 origin-left",
                    active && "animate-shrink"
                )}
                style={{
                    animationDuration: `${duration}ms`,
                    animationTimingFunction: 'linear',
                    animationFillMode: 'forwards'
                }}
                onAnimationEnd={onComplete}
            />
        </div>
    );
}
