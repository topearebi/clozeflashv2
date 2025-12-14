import { useNavigate, createFileRoute, useParams } from '@tanstack/react-router'
import { CardEditor } from '@/features/collections/components/card-editor'

export const Route = createFileRoute('/add-card')({
    component: AddCardPage,
})

function AddCardPage() {
    const { collectionId } = useParams({ from: Route.id })
    const navigate = useNavigate()

    const handleCancel = () => {
        navigate({ to: '/collections/$collectionId', params: { collectionId } })
    }

    return (
        <div className="p-6">
            <CardEditor collectionId={collectionId} onCancel={handleCancel} />
        </div>
    )
}
