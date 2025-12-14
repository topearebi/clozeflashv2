import { useState } from "react"
import { useForm } from "react-hook-form"
import { useCreateCollection } from "@/hooks/use-collections"
import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Plus } from "lucide-react"

type FormData = {
    name: string
}

export function CreateCollectionDialog() {
    const [open, setOpen] = useState(false)
    const createCollection = useCreateCollection()
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<FormData>()

    const onSubmit = (data: FormData) => {
        createCollection.mutate(data.name, {
            onSuccess: () => {
                setOpen(false)
                reset()
            },
        })
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button>
                    <Plus className="mr-2 h-4 w-4" />
                    Initialise Collection
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Initialise Collection</DialogTitle>
                    <DialogDescription>
                        Create a new language collection. You can add cards and storyblocks to it later.
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <div className="grid gap-4 py-4">
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="name" className="text-right">
                                Name
                            </Label>
                            <Input
                                id="name"
                                className="col-span-3"
                                placeholder="e.g. French Basics"
                                {...register("name", { required: "Name is required" })}
                            />
                        </div>
                        {errors.name && (
                            <div className="text-right text-xs text-red-500">
                                {errors.name.message}
                            </div>
                        )}
                    </div>
                    <DialogFooter>
                        <Button type="submit" disabled={createCollection.isPending}>
                            {createCollection.isPending ? "Creating..." : "Initialise"}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    )
}
