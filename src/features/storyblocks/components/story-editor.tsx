import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { StoryblocksRepository } from '@/db/repositories/storyblocks.repository';
import { Save } from 'lucide-react';

interface StoryEditorProps {
    collectionId: string;
    existingStory?: { id: string, title: string, content: string };
    onCancel?: () => void;
}

export function StoryEditor({ collectionId, existingStory, onCancel }: StoryEditorProps) {
    const navigate = useNavigate();
    const [title, setTitle] = useState(existingStory?.title || '');
    const [content, setContent] = useState(existingStory?.content || '');
    const [isSaving, setIsSaving] = useState(false);

    const handleSave = async () => {
        if (!title.trim() || !content.trim()) return;

        setIsSaving(true);
        try {
            // For now only creation logic
            const id = await StoryblocksRepository.create({
                collectionId,
                title: title.trim(),
                content: content.trim()
            });

            navigate({ to: '/collections/$collectionId/stories/$storyId', params: { collectionId, storyId: id } });
        } catch (error) {
            console.error("Failed to save story", error);
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <div className="space-y-6 max-w-2xl mx-auto">
            <div className="space-y-4">
                <Input
                    placeholder="Story Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="text-2xl font-bold h-14 border-0 border-b rounded-none px-0 focus-visible:ring-0"
                />
                <Textarea
                    placeholder="Paste your text here..."
                    value={content}
                    onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setContent(e.target.value)}
                    className="min-h-[400px] text-lg leading-relaxed resize-y p-4 border-0 focus-visible:ring-0 shadow-none"
                />
            </div>

            <div className="flex justify-end gap-4">
                {onCancel && <Button variant="ghost" onClick={onCancel}>Cancel</Button>}
                <Button onClick={handleSave} disabled={isSaving || !title || !content} className="w-full sm:w-auto">
                    <Save className="w-4 h-4 mr-2" />
                    {isSaving ? 'Saving...' : 'Save Story'}
                </Button>
            </div>
        </div>
    );
}
