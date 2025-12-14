import { createFileRoute, useParams } from '@tanstack/react-router';
import { useArcadeStore } from '@/features/arcade/stores/use-arcade-store';
import { CountdownBar } from '@/features/arcade/components/countdown-bar';
import { TypingBox } from '@/features/study/components/typing-box';
import { Card as UICard, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Trophy, RefreshCw, BrainCircuit, Eye } from 'lucide-react';
import { useEffect } from 'react';
import { cn } from '@/lib/utils';

// Route Definition
export const Route = createFileRoute('/arcade/memory-rounds')({
    component: MemoryRoundsPage,
});

function MemoryRoundsPage() {
    const { collectionId } = useParams({ from: Route.id });
    const {
        gameState,
        round,
        memoryPhase,
        score,
        currentCard,
        startGame,
        submitAnswer,
        advanceStudy,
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
                    <h1 className="text-4xl font-extrabold tracking-tight text-indigo-600">Memory Rounds</h1>
                    <p className="text-muted-foreground text-lg max-w-md mx-auto">
                        Memorize the batch. Recall them all. It gets harder every round.
                    </p>
                </div>
                <Button
                    size="lg"
                    onClick={() => startGame(collectionId, 'memory-rounds')}
                    className="w-full max-w-xs text-lg h-14 bg-indigo-600 hover:bg-indigo-700"
                >
                    <BrainCircuit className="w-5 h-5 mr-2" />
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
                    <h2 className="text-3xl font-bold">Round {round} Complete!</h2>
                    <p className="text-xl text-muted-foreground">Final Score: <span className="text-foreground font-mono font-bold">{score}</span></p>
                </div>
                <div className="flex gap-4">
                    <Button variant="outline" onClick={reset}>Exit</Button>
                    <Button onClick={() => startGame(collectionId, 'memory-rounds')}>
                        <RefreshCw className="w-4 h-4 mr-2" />
                        Try Again
                    </Button>
                </div>
            </div>
        );
    }

    // PLAYING STATE
    if (!currentCard) return <div>Loading...</div>;

    const isStudy = memoryPhase === 'study';

    return (
        <div className="max-w-md mx-auto p-4 flex flex-col h-[calc(100vh-4rem)]">
            {/* Header Stats */}
            <div className="flex justify-between items-center mb-6">
                <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-2 text-indigo-600">
                        <BrainCircuit className="w-5 h-5" />
                        <span className="font-bold">Round {round}</span>
                    </div>
                    <span className="text-xs text-muted-foreground uppercase tracking-wider font-semibold border px-2 py-0.5 rounded-full bg-slate-100">
                        {isStudy ? 'Memorize' : 'Recall'}
                    </span>
                </div>
                <div className="font-mono text-xl font-bold text-slate-700">
                    {score}
                </div>
            </div>

            {/* Study Timer - Auto Advance */}
            {isStudy && (
                <div className="mb-6">
                    <CountdownBar
                        duration={3000} // 3 Seconds per card
                        isRunning={true}
                        onComplete={advanceStudy}
                        resetKey={currentCard.id} // Reset on card change
                        className="h-2 bg-indigo-100"
                    />
                    <p className="text-center text-xs text-muted-foreground mt-2 animate-pulse">
                        Memorize this...
                    </p>
                </div>
            )}

            {/* Card Area */}
            <div className="flex-1 flex flex-col justify-center space-y-8">
                <UICard className={cn(
                    "w-full shadow-lg border-2 transition-colors duration-500",
                    isStudy ? "border-indigo-200 bg-indigo-50/10" : "border-slate-200"
                )}>
                    <CardHeader>
                        <CardTitle className="text-center text-sm uppercase tracking-widest text-muted-foreground">
                            {isStudy ? 'Target' : 'Translate'}
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="text-center py-12 space-y-4">
                        {isStudy ? (
                            <>
                                <div className="text-2xl font-medium text-slate-800">{currentCard.front}</div>
                                <div className="text-xl text-indigo-600 font-bold">{currentCard.back}</div>
                                {currentCard.meta && <div className="text-sm text-muted-foreground">{currentCard.meta}</div>}
                            </>
                        ) : (
                            <span className="text-3xl font-medium">{currentCard.front}</span>
                        )}
                    </CardContent>
                </UICard>

                {!isStudy && (
                    <div className="space-y-2 animate-in slide-in-from-bottom-4 fade-in">
                        <TypingBox
                            key={currentCard.id}
                            target={currentCard.back}
                            onComplete={(success) => submitAnswer(success)}
                            className="text-center"
                        />
                        <p className="text-center text-xs text-muted-foreground">Type the answer you memorized</p>
                    </div>
                )}

                {isStudy && (
                    <div className="h-20 flex items-center justify-center text-indigo-400">
                        <Eye className="w-8 h-8 opacity-20" />
                    </div>
                )}
            </div>
        </div>
    );
}
