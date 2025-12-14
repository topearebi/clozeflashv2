import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { CardsRepository } from '@/db/repositories/cards.repository';
import type { EntityId } from '@/types/db';

export function useCards(collectionId: EntityId) {
    const queryClient = useQueryClient();

    const { data: cards, isLoading, error } = useQuery({
        queryKey: ['cards', collectionId],
        queryFn: () => CardsRepository.getByCollection(collectionId),
        enabled: !!collectionId,
        refetchOnMount: 'always',
    });

    const deleteCardMutation = useMutation({
        mutationFn: (id: EntityId) => CardsRepository.delete(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['cards', collectionId] });
        },
    });

    return {
        cards: cards || [],
        isLoading,
        error,
        deleteCard: deleteCardMutation.mutate,
    };
}
