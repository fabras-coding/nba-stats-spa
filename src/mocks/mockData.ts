import type { Team } from '../types/nba';

export const mockTeams: Team[] = [
    {
        id: 1,
        name: 'Boston Celtics',
        nickname: 'Celtics',
        code: 'BOS',
        city: 'Boston',
        logo: 'https://upload.wikimedia.org/wikipedia/en/8/8f/Boston_Celtics.svg',
        allStar: false,
        nbaFranchise: true,
        leagues: {
            standard: {
                conference: 'East',
                division: 'Atlantic',
            },
        },
    },
    {
        id: 2,
        name: 'Los Angeles Lakers',
        nickname: 'Lakers',
        code: 'LAL',
        city: 'Los Angeles',
        logo: 'https://upload.wikimedia.org/wikipedia/commons/3/3c/Los_Angeles_Lakers_logo.svg',
        allStar: false,
        nbaFranchise: true,
        leagues: {
            standard: {
                conference: 'West',
                division: 'Pacific',
            },
        },
    },
    {
        id: 3,
        name: 'Golden State Warriors',
        nickname: 'Warriors',
        code: 'GSW',
        city: 'San Francisco',
        logo: 'https://upload.wikimedia.org/wikipedia/en/0/01/Golden_State_Warriors_logo.svg',
        allStar: false,
        nbaFranchise: true,
        leagues: {
            standard: {
                conference: 'West',
                division: 'Pacific',
            },
        },
    },
    {
        id: 4,
        name: 'Chicago Bulls',
        nickname: 'Bulls',
        code: 'CHI',
        city: 'Chicago',
        logo: 'https://upload.wikimedia.org/wikipedia/en/6/67/Chicago_Bulls_logo.svg',
        allStar: false,
        nbaFranchise: true,
        leagues: {
            standard: {
                conference: 'East',
                division: 'Central',
            },
        },
    },
    {
        id: 5,
        name: 'Miami Heat',
        nickname: 'Heat',
        code: 'MIA',
        city: 'Miami',
        logo: 'https://upload.wikimedia.org/wikipedia/en/f/fb/Miami_Heat_logo.svg',
        allStar: false,
        nbaFranchise: true,
        leagues: {
            standard: {
                conference: 'East',
                division: 'Southeast',
            },
        },
    },
    {
        id: 6,
        name: 'Brooklyn Nets',
        nickname: 'Nets',
        code: 'BKN',
        city: 'Brooklyn',
        logo: 'https://upload.wikimedia.org/wikipedia/commons/4/44/Brooklyn_Nets_newlogo.svg',
        allStar: false,
        nbaFranchise: true,
        leagues: {
            standard: {
                conference: 'East',
                division: 'Atlantic',
            },
        },
    },
    {
        id: 7,
        name: 'Denver Nuggets',
        nickname: 'Nuggets',
        code: 'DEN',
        city: 'Denver',
        logo: 'https://upload.wikimedia.org/wikipedia/en/7/76/Denver_Nuggets.svg',
        allStar: false,
        nbaFranchise: true,
        leagues: {
            standard: {
                conference: 'West',
                division: 'Northwest',
            },
        },
    },
    {
        id: 8,
        name: 'Milwaukee Bucks',
        nickname: 'Bucks',
        code: 'MIL',
        city: 'Milwaukee',
        logo: 'https://upload.wikimedia.org/wikipedia/en/4/4a/Milwaukee_Bucks_logo.svg',
        allStar: false,
        nbaFranchise: true,
        leagues: {
            standard: {
                conference: 'East',
                division: 'Central',
            },
        },
    },
];
