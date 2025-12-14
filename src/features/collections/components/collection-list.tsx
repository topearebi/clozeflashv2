import { useCollections, useDeleteCollection } from "@/hooks/use-collections"
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Link } from "@tanstack/react-router"
import { formatDistanceToNow } from "date-fns"
import { Play, Trash2 } from "lucide-react"
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

export function CollectionList() {
    const { data: collections, isLoading } = useCollections()
    const deleteCollection = useDeleteCollection()

    if (isLoading) {
        return <div className="text-sm text-muted-foreground">Loading collections...</div>
    }

    if (!collections || collections.length === 0) {
        return (
            <div className="mt-8 text-center">
                <p className="text-muted-foreground">No collections found. Initialise one to get started.</p>
            </div>
        )
    }

    return (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {collections.map((collection) => (
                <div key={collection.id} className="group relative">
                    <Link
                        to="/collections/$collectionId"
                        params={{ collectionId: collection.id }}
                        className="block h-full transition-transform hover:scale-[1.02]"
                    >
                        <Card className="h-full cursor-pointer hover:border-primary/50">
                            <CardHeader className="pb-2">
                                <CardTitle className="pr-8 truncate">{collection.name}</CardTitle>
                            </CardHeader>
                            <CardFooter className="pt-0">
                                <Link to="/study/$collectionId" params={{ collectionId: collection.id }} className="w-full">
                                    <Button size="sm" className="w-full">
                                        <Play className="mr-2 h-4 w-4" />
                                        Study
                                    </Button>
                                </Link>
                            </CardFooter>
                            <CardContent>
                                <div className="grid grid-cols-2 gap-4 text-sm text-muted-foreground">
                                    <div className="flex flex-col">
                                        <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground/70">
                                            New
                                        </span>
                                        <span className="text-lg font-bold text-foreground">0</span>
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground/70">
                                            Due
                                        </span>
                                        <span className="text-lg font-bold text-foreground">0</span>
                                    </div>
                                </div>
                                <div className="mt-4 pt-4 border-t text-xs text-muted-foreground">
                                    Last activity: {formatDistanceToNow(new Date(collection.lastActivityAt), { addSuffix: true })}
                                </div>
                            </CardContent>
                        </Card>
                    </Link>

                    <AlertDialog>
                        <div onClick={(e) => e.stopPropagation()}>
                            <AlertDialogTrigger asChild>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="absolute right-2 top-2 opacity-0 transition-opacity group-hover:opacity-100 hover:text-destructive hover:bg-destructive/10"
                                >
                                    <Trash2 className="h-4 w-4" />
                                    <span className="sr-only">Delete</span>
                                </Button>
                            </AlertDialogTrigger>
                        </div>
                        <AlertDialogContent onClick={(e) => e.stopPropagation()}>
                            <AlertDialogHeader>
                                <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                                <AlertDialogDescription>
                                    This action cannot be undone. This will permanently delete the
                                    <span className="font-semibold text-foreground"> {collection.name} </span>
                                    collection and all associated cards and audio.
                                </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction
                                    className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                                    onClick={() => deleteCollection.mutate(collection.id)}
                                >
                                    Delete
                                </AlertDialogAction>
                            </AlertDialogFooter>
                        </AlertDialogContent>
                    </AlertDialog>
                </div>
            ))}
        </div>
    )
}
