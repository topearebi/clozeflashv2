import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { AudioStorageService } from '@/lib/services/audio-storage.service';

export function useAudioStorage() {
    const queryClient = useQueryClient();

    const { data: stats, isLoading } = useQuery({
        queryKey: ['storage-stats'],
        queryFn: AudioStorageService.getStats,
        refetchOnWindowFocus: true, // Should keep up to date
    });

    const cleanupMutation = useMutation({
        mutationFn: AudioStorageService.cleanupOrphans,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['storage-stats'] });
        },
    });

    return {
        stats: stats || { count: 0, totalSize: 0 },
        isLoading,
        cleanup: cleanupMutation.mutateAsync,
        isCleaning: cleanupMutation.isPending,
    };
}

export function formatBytes(bytes: number, decimals = 2) {
    if (!+bytes) return '0 Bytes';
    const k = 1024;
    const dm = decimals < 0 ? 0 : decimals;
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return `${parseFloat((bytes / Math.pow(k, i)).toFixed(dm))} ${sizes[i]}`;
}
