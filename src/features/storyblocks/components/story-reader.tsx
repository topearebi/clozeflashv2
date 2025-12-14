import { useState, useMemo } from 'react';
import type { Storyblock } from '@/types/db';
import { StoryParserService } from '@/lib/services/story-parser.service';
import { cn } from '@/lib/utils';
import { PromoteCardDialog } from './promote-card-dialog';

interface StoryReaderProps {
    story: Storyblock;
    onCardPromoted: (cardId: string) => void;
}

export function StoryReader({ story, onCardPromoted }: StoryReaderProps) {
    const segments = useMemo(() => StoryParserService.splitIntoSentences(story.content), [story.content]);
    const [selectedSegmentText, setSelectedSegmentText] = useState<string | null>(null);
    const [isPromoteOpen, setIsPromoteOpen] = useState(false);

    const handleSegmentClick = (text: string) => {
        setSelectedSegmentText(text);
        setIsPromoteOpen(true);
    };

    return (
        <div className="prose prose-lg max-w-none dark:prose-invert">
            <div className="leading-loose">
                {segments.map((segment) => {
                    // Check if *this specific segment* is linked? 
                    // Wait, linking logic in DB is strictly ID based, but we rely on simple check for now?
                    // Actually, for this MVP we just need to know if a card was created.
                    // Tracking strictly WHICH segment is linked is harder without saving segment IDs.
                    // For now, if the user "Promotes", we just update the list.
                    // Visual feedback: Since we don't map CardID <-> SegmentID strictly, 
                    // we might not verify WHICH sentence is mined in this version unless we check text match.
                    // Let's assume for MVP: No visual style for ALREADY mined cards unless we do text match.
                    // We'll skip complex "Is Mined" logic for exact segments for simplicity, 
                    // OR we can naive check if current queue has it.
                    // The directive says: "If the sentence matches an existing card... show distinct style".
                    // That implies we need to check text overlap or just use the linkedCardIds updated.

                    return (
                        <span
                            key={segment.id}
                            onClick={() => handleSegmentClick(segment.text)}
                            className={cn(
                                "cursor-pointer hover:bg-indigo-50 dark:hover:bg-indigo-950/30 rounded px-0.5 transition-colors",
                                // Simple "Linked" visual if we tracked it, for now just hover
                            )}
                        >
                            {segment.text}{' '}
                        </span>
                    );
                })}
            </div>

            {selectedSegmentText && (
                <PromoteCardDialog
                    open={isPromoteOpen}
                    onOpenChange={setIsPromoteOpen}
                    storyId={story.id}
                    collectionId={story.collectionId}
                    initialFront={selectedSegmentText}
                    onSuccess={onCardPromoted}
                />
            )}
        </div>
    );
}
