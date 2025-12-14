import { createRoute, Link, useParams, createFileRoute } from '@tanstack/react-router';
import { Route as rootRoute } from '../../../routes/__root';
import { StoryEditor } from '@/features/storyblocks/components/story-editor';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

export const Route = createRoute('/collections/stories/new')({
    getParentRoute: () => rootRoute,
    path: '/collections/$collectionId/stories/new',
    component: NewStoryPage,
});

function NewStoryPage() {
    const { collectionId } = useParams({ from: Route.id });

    return (
        <div className="container max-w-4xl mx-auto py-8 px-4">
            <div className="mb-8">
                <Button asChild variant="ghost" className="mb-4 pl-0 hover:bg-transparent hover:text-indigo-600">
                    <Link to="/collections/$collectionId" params={{ collectionId }}>
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Back to Collection
                    </Link>
                </Button>
                <h1 className="text-3xl font-bold tracking-tight">New Story</h1>
            </div>

            <StoryEditor collectionId={collectionId} />
        </div>
    );
}
