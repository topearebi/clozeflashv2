import { Link } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import type { Storyblock } from '@/types/db';
import { BookOpen, Plus } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

interface StoryListProps {
    collectionId: string;
    stories: Storyblock[];
}

export function StoryList({ collectionId, stories }: StoryListProps) {
    if (!stories || stories.length === 0) {
        return (
            <div className="text-center py-8 border-2 border-dashed rounded-lg">
                <p className="text-muted-foreground mb-4">No stories yet.</p>
                <Button asChild variant="outline">
                    <Link to="/collections/$collectionId/stories/new" params={{ collectionId }}>
                        <Plus className="w-4 h-4 mr-2" />
                        Write Story
                    </Link>
                </Button>
            </div>
        );
    }

    return (
        <div className="space-y-4">
            <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold">Stories</h3>
                <Button asChild size="sm" variant="outline">
                    <Link to="/collections/$collectionId/stories/new" params={{ collectionId }}>
                        <Plus className="w-4 h-4 mr-2" />
                        New
                    </Link>
                </Button>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {stories.map(story => (
                    <Card key={story.id} className="hover:border-indigo-300 transition-colors">
                        <Link
                            to="/collections/$collectionId/stories/$storyId"
                            params={{ collectionId, storyId: story.id }}
                            className="block h-full"
                        >
                            <CardHeader className="pb-2">
                                <CardTitle className="text-base flex items-start gap-2">
                                    <BookOpen className="w-4 h-4 mt-1 text-indigo-500 shrink-0" />
                                    <span className="line-clamp-1">{story.title}</span>
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-sm text-muted-foreground line-clamp-3">
                                    {story.content}
                                </p>
                            </CardContent>
                        </Link>
                    </Card>
                ))}
            </div>
        </div>
    );
}
