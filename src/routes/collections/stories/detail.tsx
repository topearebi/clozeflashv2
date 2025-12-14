import { createRoute, Link, useParams, createFileRoute } from '@tanstack/react-router';
import { Route as rootRoute } from '../../../routes/__root';
import { StoryReader } from '@/features/storyblocks/components/story-reader';
import { StoryblocksRepository } from '@/db/repositories/storyblocks.repository';
import { Button } from '@/components/ui/button';
import { ArrowLeft, BookOpen } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { Storyblock } from '@/types/db';

export const Route = createRoute('/collections/stories/detail')({
    getParentRoute: () => rootRoute,
    path: '/collections/$collectionId/stories/$storyId',
    component: StoryDetailPage,
});

function StoryDetailPage() {
    const { collectionId, storyId } = useParams({ from: Route.id });
    const [story, setStory] = useState<Storyblock | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    const fetchStory = async () => {
        setIsLoading(true);
        const s = await StoryblocksRepository.getById(storyId);
        setStory(s || null);
        setIsLoading(false);
    }

    useEffect(() => {
        fetchStory();
    }, [storyId]);

    const handleCardPromoted = () => {
        // Refresh story to update linked IDs if we want to show visual feedback later
        fetchStory();
    };

    if (isLoading) return <div className="p-8 text-center text-muted-foreground">Loading story...</div>;
    if (!story) return <div className="p-8 text-center text-red-500">Story not found.</div>;

    return (
        <div className="container max-w-3xl mx-auto py-8 px-4">
            <div className="mb-8 border-b pb-6">
                <Button asChild variant="ghost" className="mb-4 pl-0 hover:bg-transparent hover:text-indigo-600">
                    <Link to="/collections/$collectionId" params={{ collectionId }}>
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Back to Collection
                    </Link>
                </Button>
                <div className="flex items-center gap-3">
                    <BookOpen className="w-8 h-8 text-indigo-600" />
                    <h1 className="text-3xl font-bold tracking-tight">{story.title}</h1>
                </div>
            </div>

            <StoryReader story={story} onCardPromoted={handleCardPromoted} />
        </div>
    );
}
