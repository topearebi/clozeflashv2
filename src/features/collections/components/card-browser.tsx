import { Play, Trash2, StopCircle } from "lucide-react"
import { useState, useRef } from "react"
import { useCards } from "@/hooks/use-cards"
import { AudioRepository } from "@/db/repositories/audio.repository"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { Button } from "@/components/ui/button"

export function CardBrowser({ collectionId }: { collectionId: string }) {
    const { cards, isLoading, deleteCard } = useCards(collectionId)
    const [playingId, setPlayingId] = useState<string | null>(null)
    const audioRef = useRef<HTMLAudioElement | null>(null)

    const handlePlayAudio = async (cardId: string, audioId: string) => {
        // If already playing this card, stop it
        if (playingId === cardId && audioRef.current) {
            audioRef.current.pause()
            audioRef.current.currentTime = 0
            setPlayingId(null)
            return
        }

        try {
            const blob = await AudioRepository.getAudio(audioId)
            if (!blob) {
                alert("Audio not found!")
                return
            }

            const url = URL.createObjectURL(blob)

            if (audioRef.current) {
                audioRef.current.pause()
            }

            audioRef.current = new Audio(url)
            audioRef.current.onended = () => setPlayingId(null)

            setPlayingId(cardId)
            await audioRef.current.play()

        } catch (e) {
            console.error("Failed to play audio", e)
            setPlayingId(null)
        }
    }

    const handleDelete = (id: string) => {
        // Simple confirm for now - can use AlertDialog later if we want consistency
        if (confirm("Are you sure you want to delete this card?")) {
            deleteCard(id)
        }
    }

    if (isLoading) {
        return <div className="p-4 text-center text-muted-foreground">Loading cards...</div>
    }

    if (cards.length === 0) {
        return (
            <div className="p-8 text-center border rounded-md border-dashed text-muted-foreground">
                No cards in this collection yet. Click "Add Card" to create one.
            </div>
        )
    }

    return (
        <div className="rounded-md border">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead className="w-[100px]">Status</TableHead>
                        <TableHead>Front</TableHead>
                        <TableHead>Back</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead className="text-right">Audio</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {cards.map((card) => (
                        <TableRow key={card.id}>
                            <TableCell>
                                <BadgeVariant status={card.status} />
                            </TableCell>
                            <TableCell className="font-medium max-w-[200px] truncate" title={card.front}>
                                {card.front}
                            </TableCell>
                            <TableCell className="max-w-[200px] truncate" title={card.back}>
                                {card.back}
                            </TableCell>
                            <TableCell>
                                <span className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ring-1 ring-inset ${card.type === 'sentence'
                                    ? 'bg-green-50 text-green-700 ring-green-600/20'
                                    : 'bg-blue-50 text-blue-700 ring-blue-700/10'
                                    }`}>
                                    {card.type}
                                </span>
                            </TableCell>
                            <TableCell className="text-right">
                                {card.audioId && (
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        onClick={() => handlePlayAudio(card.id, card.audioId!)}
                                    >
                                        {playingId === card.id ? (
                                            <StopCircle className="h-4 w-4 text-primary animate-pulse" />
                                        ) : (
                                            <Play className="h-4 w-4 text-muted-foreground" />
                                        )}
                                    </Button>
                                )}
                            </TableCell>
                            <TableCell className="text-right">
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    onClick={() => handleDelete(card.id)}
                                    className="text-muted-foreground hover:text-destructive"
                                >
                                    <Trash2 className="h-4 w-4" />
                                </Button>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    )
}

function BadgeVariant({ status }: { status: string }) {
    const styles = {
        new: "bg-gray-100 text-gray-600 ring-gray-500/10",
        learning: "bg-yellow-100 text-yellow-800 ring-yellow-600/20",
        review: "bg-orange-100 text-orange-700 ring-orange-600/20",
        mastered: "bg-green-100 text-green-700 ring-green-600/20",
    }[status] || "bg-gray-100 text-gray-600 ring-gray-500/10"

    return (
        <span className={`inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset ${styles} capitalize`}>
            {status}
        </span>
    )
}
