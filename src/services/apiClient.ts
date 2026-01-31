import { mockPlayers, type ExtendedPlayer } from '../mocks/mockPlayers';
import { mockTeams } from '../mocks/mockData';
import type { Team } from '../types/nba';

const USE_MOCK = true; // Toggle this or use env variable

// const RAPIDAPI_KEY = import.meta.env.VITE_RAPIDAPI_KEY;
// const RAPIDAPI_HOST = 'api-nba-v1.p.rapidapi.com';

export const apiClient = {
    fetchPlayers: async (): Promise<ExtendedPlayer[]> => {
        if (USE_MOCK) {
            return new Promise((resolve) => {
                setTimeout(() => resolve(mockPlayers), 500); // Simulate network delay
            });
        }
        // TODO: Replace with real API call
        // const response = await fetch(`https://${RAPIDAPI_HOST}/players`, {
        //   headers: {
        //     'X-RapidAPI-Key': RAPIDAPI_KEY,
        //     'X-RapidAPI-Host': RAPIDAPI_HOST
        //   }
        // });
        // return response.json();
        return [];
    },

    fetchPlayerById: async (id: number): Promise<ExtendedPlayer | undefined> => {
        if (USE_MOCK) {
            return new Promise((resolve) => {
                setTimeout(() => resolve(mockPlayers.find(p => p.id === id)), 300);
            });
        }
        // TODO: Replace with real API call
        // const response = await fetch(`https://${RAPIDAPI_HOST}/players?id=${id}`, ...);
        return undefined;
    },

    fetchTeams: async (): Promise<Team[]> => {
        if (USE_MOCK) {
            return new Promise((resolve) => {
                setTimeout(() => resolve(mockTeams), 500);
            });
        }
        // TODO: Replace with real API call
        return [];
    },

    fetchTeamById: async (id: number): Promise<Team | undefined> => {
        if (USE_MOCK) {
            return new Promise((resolve) => {
                setTimeout(() => resolve(mockTeams.find(t => t.id === id)), 300);
            })
        }
        return undefined;
    }
};
