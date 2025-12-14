import { Dialog, DialogContent } from "@/components/ui/dialog"
import { CardEditor } from "./card-editor"

interface AddCardModalProps {
    open: boolean
    onOpenChange: (open: boolean) => void
    collectionId: string
    onSuccess?: () => void
}

export function AddCardModal({ open, onOpenChange, collectionId }: AddCardModalProps) {
    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-3xl p-0 border-0 bg-transparent shadow-none">
                {/* CardEditor has its own Card UI, so we strip Dialog styling */}
                <CardEditor
                    collectionId={collectionId}
                    onCancel={() => onOpenChange(false)}
                />
            </DialogContent>
        </Dialog>
    )
}
