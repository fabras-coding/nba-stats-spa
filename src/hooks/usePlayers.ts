import { useQuery } from '@tanstack/react-query';
import { apiClient } from '../services/apiClient';
import type { ExtendedPlayer } from '../mocks/mockPlayers';

export function usePlayers() {
    return useQuery<ExtendedPlayer[]>({
        queryKey: ['players'],
        queryFn: apiClient.fetchPlayers,
        staleTime: 1000 * 60 * 30, // 30 mins
    });
}
