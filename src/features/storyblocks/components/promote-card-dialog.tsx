import { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { CardsRepository } from '@/db/repositories/cards.repository';
import { StoryblocksRepository } from '@/db/repositories/storyblocks.repository';

interface PromoteCardDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    storyId: string;
    collectionId: string;
    initialFront: string;
    onSuccess: (cardId: string) => void;
}

export function PromoteCardDialog({
    open,
    onOpenChange,
    storyId,
    collectionId,
    initialFront,
    onSuccess
}: PromoteCardDialogProps) {
    const [front, setFront] = useState(initialFront);
    const [back, setBack] = useState('');
    const [meta, setMeta] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSave = async () => {
        if (!back.trim()) return;

        setIsSubmitting(true);
        try {
            const cardId = uuidv4();
            await CardsRepository.create({
                id: cardId,
                collectionId,
                type: 'sentence', // Usually sentences
                front: front.trim(),
                back: back.trim(),
                meta: meta.trim() || undefined,
                status: 'new',
                createdAt: new Date().toISOString()
            });

            await StoryblocksRepository.addLinkedCard(storyId, cardId);

            onSuccess(cardId);
            onOpenChange(false);
            setBack('');
            setMeta('');
        } catch (error) {
            console.error("Failed to promote card", error);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Promote to Flashcard</DialogTitle>
                    <DialogDescription>
                        Create a new card from this sentence.
                    </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    <div className="grid gap-2">
                        <Label htmlFor="front">Front (Target)</Label>
                        <Textarea
                            id="front"
                            value={front}
                            onChange={(e) => setFront(e.target.value)}
                            className="resize-none"
                        />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="back">Back (Native / Translation)</Label>
                        <Input
                            id="back"
                            value={back}
                            onChange={(e) => setBack(e.target.value)}
                            placeholder="e.g. The cat eats the mouse."
                            autoFocus
                        />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="meta">Notes (Optional)</Label>
                        <Input
                            id="meta"
                            value={meta}
                            onChange={(e) => setMeta(e.target.value)}
                            placeholder="Grammar notes..."
                        />
                    </div>
                </div>
                <DialogFooter>
                    <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
                    <Button onClick={handleSave} disabled={isSubmitting || !back.trim()}>
                        {isSubmitting ? 'Saving...' : 'Create Card'}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
