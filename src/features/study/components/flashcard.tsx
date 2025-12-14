import { useState, useEffect, useRef } from 'react';
import type { Card, Collection } from '@/types/db';
import { Volume2, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { AudioEngine } from '@/lib/audio-engine';
import { CollectionsRepository } from '@/db/repositories/collections.repository';
import { useAppSettingsStore } from '@/stores/app-settings.store';
import { cn } from '@/lib/utils';

interface FlashcardProps {
    card: Card;
    isFlipped: boolean;
    onFlip: () => void;
}

export function Flashcard({ card, isFlipped, onFlip }: FlashcardProps) {
    const [isPlaying, setIsPlaying] = useState(false);
    const [collection, setCollection] = useState<Collection | null>(null);
    const { audio: audioPrefs } = useAppSettingsStore();

    // Fetch Collection for TTS settings
    useEffect(() => {
        async function fetchCol() {
            if (card.collectionId) {
                const col = await CollectionsRepository.getById(card.collectionId);
                setCollection(col || null);
            }
        }
        fetchCol();
    }, [card.collectionId]);

    const playAudio = async (e?: React.MouseEvent) => {
        e?.stopPropagation();
        if (isPlaying || !collection) return;

        setIsPlaying(true);
        try {
            await AudioEngine.play(card, collection, {
                enableTts: audioPrefs.enableTts,
                ttsSpeed: audioPrefs.ttsSpeed
            });
        } catch (error) {
            console.error("Audio playback error", error);
        } finally {
            setIsPlaying(false);
        }
    };

    // Autoplay on flip to back (if enabled)
    useEffect(() => {
        if (isFlipped && audioPrefs.autoPlay && collection) {
            // Small delay to allow flip animation to start/finish? 
            // Better UX to start immediately or slightly delayed.
            const timer = setTimeout(() => {
                playAudio();
            }, 300);
            return () => clearTimeout(timer);
        }
    }, [isFlipped, card.id, collection]); // Re-run if flipped state changes or new card

    return (
        <div
            className="w-full max-w-md h-[400px] cursor-pointer perspective-1000 group"
            onClick={onFlip}
        >
            <div
                className={cn(
                    "relative w-full h-full duration-500 [transform-style:preserve-3d]",
                    isFlipped && "[transform:rotateY(180deg)]"
                )}
            >
                {/* Front Face */}
                <div className="absolute w-full h-full backface-hidden bg-card border rounded-xl shadow-sm flex flex-col items-center justify-center p-8 text-center hover:border-primary/50 transition-colors">
                    <span className="text-xs font-medium text-muted-foreground uppercase tracking-widest mb-4">
                        {card.type}
                    </span>
                    <h2 className="text-3xl font-bold leading-tight">
                        {card.front}
                    </h2>
                    {card.status === 'new' && (
                        <div className="absolute top-4 right-4 px-2 py-0.5 bg-blue-100 text-blue-800 text-xs rounded-full dark:bg-blue-900/30 dark:text-blue-200">
                            NEW
                        </div>
                    )}
                </div>

                {/* Back Face */}
                <div className="absolute w-full h-full backface-hidden [transform:rotateY(180deg)] bg-card border rounded-xl shadow-sm flex flex-col items-center justify-center p-8 text-center">
                    <h2 className="text-3xl font-bold leading-tight mb-6">
                        {card.back}
                    </h2>

                    {card.meta && (
                        <p className="text-muted-foreground text-sm italic mb-6">
                            {card.meta}
                        </p>
                    )}

                    <Button
                        variant="outline"
                        size="lg"
                        className="rounded-full w-12 h-12 p-0"
                        onClick={playAudio}
                        disabled={isPlaying}
                    >
                        {isPlaying ? <Loader2 className="h-6 w-6 animate-spin" /> : <Volume2 className="h-6 w-6" />}
                    </Button>
                </div>
            </div>
        </div>
    );
}
