import { AudioEngine } from "@/lib/audio-engine"
import { Link, useNavigate, createFileRoute } from '@tanstack/react-router'
import { Button } from '@/components/ui/button'
import { Play, ArrowLeft, Plus, Flame, BrainCircuit, Keyboard } from "lucide-react"
import { CardBrowser } from '@/features/collections/components/card-browser'
import { useCollections } from "@/hooks/use-collections"
import { AddCardModal } from '@/features/collections/components/add-card-modal'
import { StoryList } from '@/features/storyblocks/components/story-list'
import { useState, useEffect } from 'react'

// This is the route for viewing a specific collection detail
// It corresponds to the path /collections/$collectionId
export const Route = createFileRoute('/collection-detail')({
    component: CollectionView,
})

function CollectionView() {
    const { collectionId } = Route.useParams()
    const navigate = useNavigate()
    const { data: collections } = useCollections()
    const collection = collections?.find(c => c.id === collectionId) || { name: 'Loading...', cards: [] }
    const [editingCard, setEditingCard] = useState<any>(null)
    const [isCreateOpen, setIsCreateOpen] = useState(false)

    const handleEdit = (card: any) => {
        setEditingCard(card)
        setIsCreateOpen(true)
    }

    const handleClose = () => {
        setIsCreateOpen(false)
        setEditingCard(null)
    }

    return (
        <div className="space-y-6 pb-20">
            {/* Header */}
            <div className="flex items-center gap-4">
                <Button variant="ghost" size="icon" asChild>
                    <Link to="/">
                        <ArrowLeft className="h-4 w-4" />
                    </Link>
                </Button>
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">{collection.name}</h1>
                    <p className="text-muted-foreground">
                        Manage your collection
                    </p>
                </div>
            </div>

            {/* Actions */}
            <div className="flex gap-2">
                <Button
                    className="flex-1"
                    onClick={() => {
                        AudioEngine.initialize();
                        navigate({ to: "/study/$collectionId", params: { collectionId } });
                    }}
                >
                    <Play className="mr-2 h-4 w-4" />
                    Study
                </Button>
                <Button
                    variant="secondary"
                    className="flex-1"
                    onClick={() => {
                        AudioEngine.initialize();
                        navigate({ to: "/arcade/$collectionId/typing", params: { collectionId } });
                    }}
                >
                    <Keyboard className="mr-2 h-4 w-4" />
                    Typing
                </Button>
                <Button
                    variant="secondary"
                    className="flex-1"
                    onClick={() => {
                        AudioEngine.initialize();
                        navigate({ to: "/arcade/$collectionId/speed-recall", params: { collectionId } });
                    }}
                >
                    <Flame className="mr-2 h-4 w-4" />
                    Speed Recall
                </Button>
                <Button
                    variant="secondary"
                    className="flex-1"
                    onClick={() => {
                        AudioEngine.initialize();
                        navigate({ to: "/arcade/$collectionId/memory-rounds", params: { collectionId } });
                    }}
                >
                    <BrainCircuit className="mr-2 h-4 w-4" />
                    Memory
                </Button>
                <div className="flex-1" />
                <Button variant="outline" size="icon" onClick={() => setIsCreateOpen(true)}>
                    <Plus className="h-4 w-4" />
                </Button>
            </div>

            <div className="flex justify-end">
                <Button variant="outline" size="sm" onClick={() => setIsCreateOpen(true)}>
                    <Plus className="mr-2 h-4 w-4" />
                    Add Card
                </Button>
            </div>

            <div className="mt-8">
                <CardBrowser collectionId={collectionId} onEdit={handleEdit} />
            </div>

            <div className="pt-8 border-t">
                <StoryListWrapper collectionId={collectionId} />
            </div>

            <AddCardModal
                open={isCreateOpen}
                onOpenChange={(open) => !open && handleClose()}
                collectionId={collectionId}
                initialData={editingCard}
                onSuccess={() => {
                    handleClose()
                }}
            />
        </div>
    )

}

function StoryListWrapper({ collectionId }: { collectionId: string }) {
    const [stories, setStories] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        import('@/db/repositories/storyblocks.repository').then(({ StoryblocksRepository }) => {
            StoryblocksRepository.getByCollection(collectionId).then(data => {
                setStories(data);
                setLoading(false);
            });
        });
    }, [collectionId]);

    if (loading) return <div>Loading stories...</div>;

    return <StoryList collectionId={collectionId} stories={stories} />;
}
