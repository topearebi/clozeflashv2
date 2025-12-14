import { createRoute, createFileRoute } from '@tanstack/react-router'
import { Route as rootRoute } from './__root'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Trash2, HardDrive, RefreshCw, Download, Upload } from "lucide-react"
import { useAudioStorage, formatBytes } from "@/hooks/use-audio-storage"
import { ExportService } from "@/lib/services/io/export.service"
import { ImportService } from "@/lib/services/io/import.service"
import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import type { ExportFile } from "@/lib/services/io/schemas"
import { useAppSettingsStore } from "@/stores/app-settings.store"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"

export const Route = createRoute("/settings")({
    getParentRoute: () => rootRoute,
    path: '/settings',
    component: Settings,
})

function Settings() {
    const { stats, isLoading, cleanup, isCleaning } = useAudioStorage()
    const [importData, setImportData] = useState<ExportFile | null>(null)
    const [isImporting, setIsImporting] = useState(false)
    const { audio, setAudioPreference } = useAppSettingsStore()

    const handleCleanup = async () => {
        try {
            const result = await cleanup()
            if (result.freedCount > 0) {
                // Use simple alert if toast not configured yet, but plan implies simple flow
                // Let's use window.confirm result style for now or console
                // If the user hasn't set up Sonner in AppShell, this might be silent.
                alert(`Cleanup Complete: Removed ${result.freedCount} orphaned files (${formatBytes(result.freedSize)} freed).`)
            } else {
                alert("No orphaned audio files found.")
            }
        } catch (e) {
            console.error(e)
            alert("Failed to cleanup audio storage.")
        }
    }

    const handleExport = async () => {
        try {
            await ExportService.generateBackup()
        } catch (error) {
            console.error(error)
            alert("Failed to export data.")
        }
    }

    const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (!file) return

        try {
            const data = await ImportService.parseAndValidate(file)
            setImportData(data)
        } catch (error) {
            alert((error as Error).message)
        } finally {
            e.target.value = '' // Reset input
        }
    }

    const confirmImport = async () => {
        if (!importData) return
        setIsImporting(true)
        try {
            const result = await ImportService.executeImport(importData)
            if (result.success) {
                alert(result.message) // Or nice toast
                setImportData(null)
            } else {
                alert(result.message)
            }
        } catch (error) {
            alert("Import failed unexpectedly.")
        } finally {
            setIsImporting(false)
        }
    }

    return (
        <div className="p-6 max-w-4xl mx-auto space-y-6">
            <h1 className="text-3xl font-bold tracking-tight">Settings</h1>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">
                            Total Audio Files
                        </CardTitle>
                        <HardDrive className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{isLoading ? "..." : stats.count}</div>
                        <p className="text-xs text-muted-foreground">
                            Recorded or imported clips
                        </p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">
                            Storage Used
                        </CardTitle>
                        <HardDrive className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{isLoading ? "..." : formatBytes(stats.totalSize)}</div>
                        <p className="text-xs text-muted-foreground">
                            Local IndexedDB Usage
                        </p>
                    </CardContent>
                </Card>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Backup & Restore</CardTitle>
                    <CardDescription>
                        Export your data to JSON or restore from a backup. Audio files are NOT included in exports.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                        <div className="space-y-1">
                            <p className="font-medium leading-none">Export Data</p>
                            <p className="text-sm text-muted-foreground">
                                Download a JSON file of your collections, cards, and stories.
                            </p>
                        </div>
                        <Button variant="outline" onClick={handleExport}>
                            <Download className="mr-2 h-4 w-4" />
                            Download Backup
                        </Button>
                    </div>
                    <div className="flex items-center justify-between border-t pt-4">
                        <div className="space-y-1">
                            <p className="font-medium leading-none">Import Data</p>
                            <p className="text-sm text-muted-foreground">
                                Restore from a .json backup file.
                            </p>
                        </div>
                        <div className="flex items-center gap-2">
                            <input
                                type="file"
                                id="import-file"
                                className="hidden"
                                accept=".json"
                                onChange={handleFileSelect}
                            />
                            <Button variant="outline" onClick={() => document.getElementById('import-file')?.click()}>
                                <Upload className="mr-2 h-4 w-4" />
                                Restore Backup
                            </Button>
                        </div>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Audio Preferences</CardTitle>
                    <CardDescription>
                        Customize how audio plays during review.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                        <div className="space-y-0.5">
                            <Label className="text-base">Auto-play Audio</Label>
                            <p className="text-sm text-muted-foreground">
                                Automatically play audio when flipping the card.
                            </p>
                        </div>
                        <Switch
                            checked={audio.autoPlay}
                            onCheckedChange={(c: boolean) => setAudioPreference('autoPlay', c)}
                        />
                    </div>
                    <div className="flex items-center justify-between border-t pt-4">
                        <div className="space-y-0.5">
                            <Label className="text-base">TTS Fallback</Label>
                            <p className="text-sm text-muted-foreground">
                                Use Text-to-Speech if no recording exists.
                            </p>
                        </div>
                        <Switch
                            checked={audio.enableTts}
                            onCheckedChange={(c: boolean) => setAudioPreference('enableTts', c)}
                        />
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Storage Management</CardTitle>
                    <CardDescription>
                        Manage your local storage. Deleting unused audio helps keep the app fast.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="flex items-center justify-between">
                        <div className="space-y-1">
                            <p className="font-medium leading-none">Clean Orphans</p>
                            <p className="text-sm text-muted-foreground">
                                Scan for and remove audio files not linked to any flashcard.
                            </p>
                        </div>
                        <Button
                            variant="destructive"
                            onClick={handleCleanup}
                            disabled={isCleaning || isLoading}
                        >
                            {isCleaning ? (
                                <>
                                    <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                                    Cleaning...
                                </>
                            ) : (
                                <>
                                    <Trash2 className="mr-2 h-4 w-4" />
                                    Clean Unused Audio
                                </>
                            )}
                        </Button>
                    </div>
                </CardContent>
            </Card>

            <div className="rounded-lg border bg-card p-6 shadow-sm">
                <p className="text-muted-foreground mb-2">App Info</p>
                <div className="p-4 bg-muted rounded">
                    <p className="text-xs font-mono">Version: 0.2.0 (Alpha)</p>
                    <p className="text-xs font-mono">Build: Phase 2 Complete</p>
                </div>
            </div>
            {/* Import Dialog */}
            <Dialog open={!!importData} onOpenChange={(open) => !open && setImportData(null)}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Confirm Import</DialogTitle>
                        <DialogDescription>
                            This will import:
                            <ul className="list-disc list-inside mt-2">
                                <li>{importData?.collections.length} Collections</li>
                                <li>{importData?.cards.length} Cards</li>
                                <li>{importData?.storyblocks.length} Storyblocks</li>
                            </ul>
                            <p className="mt-2 font-medium text-amber-600">
                                Note: Existing collections with the same ID will be skipped or renamed with "(Imported)".
                            </p>
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setImportData(null)}>Cancel</Button>
                        <Button onClick={confirmImport} disabled={isImporting}>
                            {isImporting ? (
                                <>
                                    <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                                    Importing...
                                </>
                            ) : "Confirm Restore"}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    )
}
