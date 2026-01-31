import { useQuery } from '@tanstack/react-query';
import { apiClient } from '../services/apiClient';
import type { Team } from '../types/nba';

export function useTeams() {
    return useQuery<Team[]>({
        queryKey: ['teams'],
        queryFn: apiClient.fetchTeams,
        staleTime: 1000 * 60 * 60 * 24, // 24 hours
    });
}
