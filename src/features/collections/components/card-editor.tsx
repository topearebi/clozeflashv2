import { useState } from "react"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { CardsRepository } from "@/db/repositories/cards.repository"
import { AudioRepository } from "@/db/repositories/audio.repository"
import { TokenizerService } from "@/lib/services/tokenizer.service"
import { useAudioRecorder } from "@/hooks/use-audio-recorder"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Mic, Square, Trash2, ArrowLeft } from "lucide-react"

const cardSchema = z.object({
    front: z.string().min(1, "Front text is required"),
    back: z.string().min(1, "Back text is required"),
    meta: z.string().optional(),
})

type CardFormData = z.infer<typeof cardSchema>

type CardEditorProps = {
    collectionId: string
    onCancel: () => void
}

export function CardEditor({ collectionId, onCancel }: CardEditorProps) {
    const { register, handleSubmit, formState: { errors }, reset } = useForm<CardFormData>({
        resolver: zodResolver(cardSchema),
    })

    const [isSaving, setIsSaving] = useState(false)

    const {
        isRecording,
        duration,
        audioBlob,
        startRecording,
        stopRecording,
        resetRecording,
    } = useAudioRecorder()

    const audioUrl = audioBlob ? URL.createObjectURL(audioBlob) : null

    const onSubmit = async (data: CardFormData) => {
        setIsSaving(true)
        try {
            let audioId = undefined;

            // 1. Save Audio if exists
            if (audioBlob) {
                audioId = await AudioRepository.saveAudio(audioBlob)
            }

            // 2. Classify Type
            const type = TokenizerService.classify(data.front)

            // 3. Create Card
            const now = new Date().toISOString()

            await CardsRepository.create({
                id: crypto.randomUUID(),
                collectionId,
                type,
                front: data.front,
                back: data.back,
                meta: data.meta || undefined,
                audioId: audioId || undefined,
                status: 'new',
                nextReviewDate: undefined,
                stats: undefined,
                createdAt: now,
            });

            // Success: Reset form for next entry
            reset()
            resetRecording()
            // Optional: Add toast success here
            alert("Card saved!") // Hard feedback for now

        } catch (error) {
            console.error("Failed to save card:", error)
            alert("Failed to save card. Check console.")
        } finally {
            setIsSaving(false)
        }
    }

    return (
        <Card className="max-w-2xl mx-auto">
            <CardHeader>
                <div className="flex items-center gap-4">
                    <Button variant="ghost" size="icon" onClick={onCancel} className="shrink-0">
                        <ArrowLeft className="h-4 w-4" />
                    </Button>
                    <div>
                        <CardTitle>Add New Card</CardTitle>
                        <CardDescription>Create a new flashcard for this collection.</CardDescription>
                    </div>
                </div>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">

                    {/* Front (Native) */}
                    <div className="space-y-2">
                        <Label htmlFor="front">Front (Native Language)</Label>
                        <Input
                            id="front"
                            placeholder="e.g. Chat"
                            {...register("front")}
                            className={errors.front ? "border-destructive" : ""}
                        />
                        {errors.front && <p className="text-xs text-destructive">{errors.front.message}</p>}
                    </div>

                    {/* Back (Target) */}
                    <div className="space-y-2">
                        <Label htmlFor="back">Back (Target Language)</Label>
                        <Input
                            id="back"
                            placeholder="e.g. Cat"
                            {...register("back")}
                            className={errors.back ? "border-destructive" : ""}
                        />
                        {errors.back && <p className="text-xs text-destructive">{errors.back.message}</p>}
                    </div>

                    {/* Meta (Context) */}
                    <div className="space-y-2">
                        <Label htmlFor="meta">Meta (Context, Gender, etc.)</Label>
                        <Input
                            id="meta"
                            placeholder="e.g. Masculine Noun"
                            {...register("meta")}
                        />
                    </div>

                    {/* Audio Section */}
                    <div className="rounded-md border p-4 bg-muted/20 space-y-4">
                        <Label>Audio (Optional)</Label>

                        <div className="flex items-center gap-4">
                            {!isRecording && !audioBlob && (
                                <Button
                                    type="button"
                                    variant="secondary"
                                    onClick={() => startRecording()}
                                    className="w-full sm:w-auto"
                                >
                                    <Mic className="mr-2 h-4 w-4" />
                                    Record Audio
                                </Button>
                            )}

                            {isRecording && (
                                <Button
                                    type="button"
                                    variant="destructive"
                                    onClick={stopRecording}
                                    className="w-full sm:w-auto animate-pulse"
                                >
                                    <Square className="mr-2 h-4 w-4 fill-current" />
                                    Type: {duration.toFixed(1)}s
                                </Button>
                            )}

                            {audioBlob && (
                                <div className="flex items-center gap-4 w-full">
                                    {audioUrl && (
                                        // eslint-disable-next-line jsx-a11y/media-has-caption
                                        <audio src={audioUrl} controls className="h-10 w-full max-w-[200px]" />
                                    )}
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        size="icon"
                                        onClick={resetRecording}
                                        className="text-muted-foreground hover:text-destructive"
                                    >
                                        <Trash2 className="h-4 w-4" />
                                    </Button>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="flex justify-end pt-4">
                        <Button type="submit" disabled={isSaving}>
                            {isSaving ? "Saving..." : "Save Card"}
                        </Button>
                    </div>

                </form>
            </CardContent>
        </Card>
    )
}
