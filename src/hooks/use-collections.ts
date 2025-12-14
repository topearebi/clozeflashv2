import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { CollectionsRepository } from '@/db/repositories/collections.repository';


export function useCollections() {
    return useQuery({
        queryKey: ['collections'],
        queryFn: () => CollectionsRepository.getAll(),
    });
}

export function useCreateCollection() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (name: string) => {
            const id = await CollectionsRepository.create(name);
            return id;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['collections'] });
        },
    });
}

export function useDeleteCollection() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (id: string) => {
            await CollectionsRepository.delete(id);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['collections'] });
        }
    })
}
