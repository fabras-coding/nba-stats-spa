import { useQuery } from '@tanstack/react-query';
import { apiClient } from '../services/apiClient';
import type { ExtendedPlayer } from '../mocks/mockPlayers';

export function usePlayerById(id: number) {
    return useQuery<ExtendedPlayer | undefined>({
        queryKey: ['player', id],
        queryFn: () => apiClient.fetchPlayerById(id),
        enabled: !!id,
    });
}
