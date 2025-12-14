import { createFileRoute } from '@tanstack/react-router'
import { TypingSession } from '@/features/study/typing-test/typing-session'

export const Route = createFileRoute('/arcade/typing')({
    component: TypingTestPage,
})

function TypingTestPage() {
    const { collectionId } = Route.useParams()
    return <TypingSession collectionId={collectionId} />
}
