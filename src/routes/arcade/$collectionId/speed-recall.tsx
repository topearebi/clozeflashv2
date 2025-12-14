import { useParams, createFileRoute } from '@tanstack/react-router';
import { useArcadeStore } from '@/features/arcade/stores/use-arcade-store';
import { CountdownBar } from '@/features/arcade/components/countdown-bar';
import { TypingBox } from '@/features/study/components/typing-box';
import { Card as UICard, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Trophy, RefreshCw, Flame } from 'lucide-react';
import { useEffect } from 'react';

// Route Definition
export const Route = createFileRoute('/arcade/speed-recall')({
    component: SpeedRecallPage,
});

function SpeedRecallPage() {
    const { collectionId } = useParams({ from: Route.id });
    const {
        gameState,
        score,
        streak,
        currentCard,
        startGame,
        submitAnswer,
        timeOut,
        reset
    } = useArcadeStore();

    // Auto-cleanup on unmount
    useEffect(() => {
        return () => reset();
    }, [reset]);

    if (gameState === 'lobby') {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-8 p-4">
                <div className="text-center space-y-4">
                    <h1 className="text-4xl font-extrabold tracking-tight text-indigo-600">Speed Recall</h1>
                    <p className="text-muted-foreground text-lg max-w-md mx-auto">
                        Sudden Death Mode. Race against the clock. One mistake and it's over.
                    </p>
                </div>
                <Button size="lg" onClick={() => startGame(collectionId)} className="w-full max-w-xs text-lg h-14">
                    <Flame className="w-5 h-5 mr-2 fill-orange-500 text-orange-500" />
                    Start Game
                </Button>
            </div>
        );
    }

    if (gameState === 'game-over') {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-8 p-4 animate-in fade-in zoom-in duration-300">
                <Trophy className="w-24 h-24 text-yellow-400" />
                <div className="text-center space-y-2">
                    <h2 className="text-3xl font-bold">Game Over!</h2>
                    <p className="text-xl text-muted-foreground">Final Score: <span className="text-foreground font-mono font-bold">{score}</span></p>
                    <p className="text-sm text-muted-foreground">Best Streak: {streak}</p>
                </div>
                <div className="flex gap-4">
                    <Button variant="outline" onClick={reset}>Exit</Button>
                    <Button onClick={() => startGame(collectionId)}>
                        <RefreshCw className="w-4 h-4 mr-2" />
                        Play Again
                    </Button>
                </div>
            </div>
        );
    }

    // PLAYING STATE
    if (!currentCard) return <div>Loading...</div>;

    return (
        <div className="max-w-md mx-auto p-4 flex flex-col h-[calc(100vh-4rem)]">
            {/* Header Stats */}
            <div className="flex justify-between items-center mb-6">
                <div className="flex items-center space-x-2">
                    <Flame className={cn("w-6 h-6", streak > 5 ? "text-orange-500 fill-orange-500 animate-pulse" : "text-slate-400")} />
                    <span className="font-mono text-xl font-bold">{streak}</span>
                </div>
                <div className="font-mono text-2xl font-black text-indigo-600">
                    {score}
                </div>
            </div>

            {/* Timer */}
            <div className="mb-6">
                <CountdownBar
                    duration={5000} // 5 Seconds
                    isRunning={true}
                    onComplete={timeOut}
                    resetKey={currentCard.id + streak} // Unique key to force reset
                    className="h-3"
                />
            </div>

            {/* Card Area */}
            <div className="flex-1 flex flex-col justify-center space-y-8">
                <UICard className="w-full shadow-lg border-2 border-indigo-50/50">
                    <CardHeader>
                        <CardTitle className="text-center text-sm uppercase tracking-widest text-muted-foreground">Translate this</CardTitle>
                    </CardHeader>
                    <CardContent className="text-center py-12">
                        <span className="text-3xl font-medium">{currentCard.front}</span>
                    </CardContent>
                </UICard>

                <div className="space-y-2">
                    <TypingBox
                        key={currentCard.id} // Reset input on new card
                        target={currentCard.back}
                        onComplete={(success) => submitAnswer(success)}
                        className="text-center"
                    />
                    <p className="text-center text-xs text-muted-foreground">Press Enter to submit</p>
                </div>
            </div>
        </div>
    );
}

// Helper need for conditional class in component
import { cn } from '@/lib/utils';
