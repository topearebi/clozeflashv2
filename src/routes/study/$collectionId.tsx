import { useParams, Link, createFileRoute } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import { useSessionStore } from '@/stores/use-session-store'
import { Flashcard } from '@/features/study/components/flashcard'
import { GradingControls } from '@/features/study/components/grading-controls'
import { Button } from '@/components/ui/button'
import { Trophy, ChevronLeft, RotateCcw } from 'lucide-react'
import { Rating } from '@/lib/services/fsrs.service'

export const Route = createFileRoute('/study')({
    component: StudyPage,
})

function StudyPage() {
    // We can't use route params directly because we're inside the component
    // but React Router's hooks work.
    // However, createRoute passes params via hook usually.
    // Let's use useParams inside.
    const { collectionId } = useParams({ from: Route.id })
    const { status, queue, currentIndex, initSession, submitGrade, currentCard } = useSessionStore()

    // Local state for flip
    const [isFlipped, setIsFlipped] = useState(false)

    useEffect(() => {
        if (collectionId) {
            initSession(collectionId)
        }
    }, [collectionId, initSession])

    const handleFlip = () => setIsFlipped(!isFlipped)
    const handleReveal = () => setIsFlipped(true)

    const handleGrade = async (rating: Rating) => {
        await submitGrade(rating)
        setIsFlipped(false) // Reset for next card
    }

    if (status === 'loading' || status === 'idle') {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh]">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
                <p className="mt-4 text-muted-foreground">Preparing session...</p>
            </div>
        )
    }

    if (status === 'summary') {
        const { results } = useSessionStore.getState()
        const accuracy = Math.round(
            (results.filter(r => r.rating !== Rating.Again).length / results.length) * 100
        ) || 0

        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] max-w-md mx-auto p-6 text-center space-y-8 animate-in fade-in zoom-in duration-300">
                <div className="bg-yellow-100 p-6 rounded-full dark:bg-yellow-900/20">
                    <Trophy className="h-12 w-12 text-yellow-600 dark:text-yellow-400" />
                </div>

                <div className="space-y-2">
                    <h1 className="text-3xl font-bold">Session Complete!</h1>
                    <p className="text-muted-foreground">
                        You reviewed {results.length} cards.
                    </p>
                </div>

                <div className="grid grid-cols-2 gap-4 w-full">
                    <div className="bg-card border rounded-lg p-4">
                        <p className="text-sm text-muted-foreground">Accuracy</p>
                        <p className="text-2xl font-bold text-emerald-600">{accuracy}%</p>
                    </div>
                    <div className="bg-card border rounded-lg p-4">
                        <p className="text-sm text-muted-foreground">Cards</p>
                        <p className="text-2xl font-bold">{queue.length}</p>
                    </div>
                </div>

                <div className="flex flex-col gap-3 w-full">
                    <Link to="/collections/$collectionId" params={{ collectionId }} className="w-full">
                        <Button className="w-full" size="lg">
                            <ChevronLeft className="mr-2 h-4 w-4" />
                            Back to Collection
                        </Button>
                    </Link>
                    <Button variant="outline" size="lg" onClick={() => initSession(collectionId)}>
                        <RotateCcw className="mr-2 h-4 w-4" />
                        Restart Session
                    </Button>
                </div>
            </div>
        )
    }

    const card = currentCard()

    if (!card) return null; // Should not happen in 'active' unless queue empty handled in Init

    return (
        <div className="flex flex-col items-center min-h-[calc(100vh-4rem)] p-4 max-w-2xl mx-auto">
            <div className="w-full flex justify-between items-center mb-6 text-sm text-muted-foreground">
                <span>Card {currentIndex + 1} of {queue.length}</span>
                <span>{queue.length - currentIndex - 1} Remaining</span>
            </div>

            <div className="flex-1 flex flex-col justify-center w-full items-center mb-8">
                <Flashcard
                    card={card}
                    isFlipped={isFlipped}
                    onFlip={handleFlip}
                />
            </div>

            <GradingControls
                isRevealed={isFlipped}
                onReveal={handleReveal}
                onGrade={handleGrade}
                disabled={status !== 'active'}
            />
        </div>
    )
}
