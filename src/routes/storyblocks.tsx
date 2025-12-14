
import { createRoute, createFileRoute } from '@tanstack/react-router'
import { Route as rootRoute } from './__root'

// We will simulate storyblocks route for now so the nav link works
export const Route = createRoute('/storyblocks')({
    getParentRoute: () => rootRoute,
    path: '/storyblocks',
    component: Storyblocks,
})

function Storyblocks() {
    return (
        <div className="p-6" >
            <h1 className="text-2xl font-bold mb-4">Storyblocks</h1>
            <p>Reading mode coming soon.</p>
        </div >
    )
}

