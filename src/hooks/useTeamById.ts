import { useQuery } from '@tanstack/react-query';
import { apiClient } from '../services/apiClient';
import type { Team } from '../types/nba';

export function useTeamById(id: number) {
    return useQuery<Team | undefined>({
        queryKey: ['team', id],
        queryFn: () => apiClient.fetchTeamById(id),
        enabled: !!id,
    });
}
