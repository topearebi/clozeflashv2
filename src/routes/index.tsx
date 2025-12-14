import { createRoute, createFileRoute } from '@tanstack/react-router'
import { Route as rootRoute } from './__root'
import { CollectionList } from '@/features/collections/components/collection-list'
import { CreateCollectionDialog } from '@/features/collections/components/create-collection-dialog'

export const Route = createRoute('/')({
    getParentRoute: () => rootRoute,
    path: '/',
    component: Index,
})

function Index() {
    return (
        <div className="p-6">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
                    <p className="text-muted-foreground">Manage your language learning journey.</p>
                </div>
                <CreateCollectionDialog />
            </div>

            <CollectionList />
        </div>
    )
}
