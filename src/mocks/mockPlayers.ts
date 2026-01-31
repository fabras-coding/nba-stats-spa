import type { Player, RadarStats } from '../types/nba';

export interface ExtendedPlayer extends Player {
    imageUrl: string;
    stats: {
        ppg: number;
        rpg: number;
        apg: number;
        spg: number;
        bpg: number;
        fgp: number;
        tpp: number;
        ftp: number;
    };
    radar: RadarStats;
    recentGames: {
        date: string;
        points: number;
    }[];
}

export const mockPlayers: ExtendedPlayer[] = [
    {
        id: 265, // LeBron James
        firstname: 'LeBron',
        lastname: 'James',
        birth: { date: '1984-12-30', country: 'USA' },
        nba: { start: 2003, pro: 20 },
        height: { feets: '6', inches: '9', meters: '2.06' },
        weight: { pounds: '250', kilograms: '113.4' },
        college: 'No College',
        affiliation: 'St. Vincent-St. Mary HS (OH)',
        leagues: { standard: { jersey: 23, active: true, pos: 'F' } },
        imageUrl: 'https://cdn.nba.com/headshots/nba/latest/1040x760/2544.png',
        stats: { ppg: 25.0, rpg: 7.5, apg: 8.0, spg: 1.2, bpg: 0.6, fgp: 52.0, tpp: 35.0, ftp: 75.0 },
        radar: { offense: 90, defense: 75, playmaking: 95, rebounding: 80, efficiency: 92, impact: 98 },
        recentGames: Array.from({ length: 10 }, (_, i) => ({ date: `2024-01-${10 + i}`, points: 20 + Math.floor(Math.random() * 15) })),
    },
    {
        id: 124, // Stephen Curry
        firstname: 'Stephen',
        lastname: 'Curry',
        birth: { date: '1988-03-14', country: 'USA' },
        nba: { start: 2009, pro: 14 },
        height: { feets: '6', inches: '2', meters: '1.88' },
        weight: { pounds: '185', kilograms: '83.9' },
        college: 'Davidson',
        affiliation: 'Davidson/USA',
        leagues: { standard: { jersey: 30, active: true, pos: 'G' } },
        imageUrl: 'https://cdn.nba.com/headshots/nba/latest/1040x760/201939.png',
        stats: { ppg: 27.5, rpg: 4.5, apg: 5.0, spg: 1.0, bpg: 0.3, fgp: 45.0, tpp: 41.0, ftp: 92.0 },
        radar: { offense: 98, defense: 60, playmaking: 85, rebounding: 50, efficiency: 95, impact: 97 },
        recentGames: Array.from({ length: 10 }, (_, i) => ({ date: `2024-01-${10 + i}`, points: 25 + Math.floor(Math.random() * 15) })),
    },
    {
        id: 20, // Giannis Antetokounmpo
        firstname: 'Giannis',
        lastname: 'Antetokounmpo',
        birth: { date: '1994-12-06', country: 'Greece' },
        nba: { start: 2013, pro: 10 },
        height: { feets: '6', inches: '11', meters: '2.11' },
        weight: { pounds: '242', kilograms: '109.8' },
        college: 'Filathlitikos',
        affiliation: 'Filathlitikos/Greece',
        leagues: { standard: { jersey: 34, active: true, pos: 'F' } },
        imageUrl: 'https://cdn.nba.com/headshots/nba/latest/1040x760/203507.png',
        stats: { ppg: 31.0, rpg: 11.5, apg: 6.0, spg: 1.1, bpg: 1.0, fgp: 60.0, tpp: 28.0, ftp: 65.0 },
        radar: { offense: 95, defense: 90, playmaking: 75, rebounding: 98, efficiency: 96, impact: 99 },
        recentGames: Array.from({ length: 10 }, (_, i) => ({ date: `2024-01-${10 + i}`, points: 28 + Math.floor(Math.random() * 20) })),
    },
    {
        id: 216, // Nikola Jokic
        firstname: 'Nikola',
        lastname: 'Jokic',
        birth: { date: '1995-02-19', country: 'Serbia' },
        nba: { start: 2015, pro: 8 },
        height: { feets: '6', inches: '11', meters: '2.11' },
        weight: { pounds: '284', kilograms: '128.8' },
        college: 'Mega Basket',
        affiliation: 'Mega Basket/Serbia',
        leagues: { standard: { jersey: 15, active: true, pos: 'C' } },
        imageUrl: 'https://cdn.nba.com/headshots/nba/latest/1040x760/203999.png',
        stats: { ppg: 26.0, rpg: 12.0, apg: 9.0, spg: 1.3, bpg: 0.7, fgp: 58.0, tpp: 35.0, ftp: 82.0 },
        radar: { offense: 94, defense: 70, playmaking: 99, rebounding: 95, efficiency: 99, impact: 99 },
        recentGames: Array.from({ length: 10 }, (_, i) => ({ date: `2024-01-${10 + i}`, points: 20 + Math.floor(Math.random() * 15) })),
    },
    {
        id: 172, // Luka Doncic
        firstname: 'Luka',
        lastname: 'Doncic',
        birth: { date: '1999-02-28', country: 'Slovenia' },
        nba: { start: 2018, pro: 5 },
        height: { feets: '6', inches: '7', meters: '2.01' },
        weight: { pounds: '230', kilograms: '104.3' },
        college: 'Real Madrid',
        affiliation: 'Real Madrid/Slovenia',
        leagues: { standard: { jersey: 77, active: true, pos: 'G-F' } },
        imageUrl: 'https://cdn.nba.com/headshots/nba/latest/1040x760/1629029.png',
        stats: { ppg: 33.9, rpg: 9.2, apg: 9.8, spg: 1.4, bpg: 0.5, fgp: 48.7, tpp: 38.2, ftp: 78.6 },
        radar: { offense: 99, defense: 60, playmaking: 98, rebounding: 80, efficiency: 94, impact: 98 },
        recentGames: Array.from({ length: 10 }, (_, i) => ({ date: `2024-01-${10 + i}`, points: 25 + Math.floor(Math.random() * 25) })),
    },
    {
        id: 140, // Kevin Durant
        firstname: 'Kevin',
        lastname: 'Durant',
        birth: { date: '1988-09-29', country: 'USA' },
        nba: { start: 2007, pro: 16 },
        height: { feets: '6', inches: '10', meters: '2.08' },
        weight: { pounds: '240', kilograms: '108.9' },
        college: 'Texas',
        affiliation: 'Texas/USA',
        leagues: { standard: { jersey: 35, active: true, pos: 'F' } },
        imageUrl: 'https://cdn.nba.com/headshots/nba/latest/1040x760/201142.png',
        stats: { ppg: 28.5, rpg: 6.5, apg: 5.5, spg: 0.9, bpg: 1.2, fgp: 51.0, tpp: 42.0, ftp: 89.0 },
        radar: { offense: 97, defense: 75, playmaking: 70, rebounding: 65, efficiency: 96, impact: 95 },
        recentGames: Array.from({ length: 10 }, (_, i) => ({ date: `2024-01-${10 + i}`, points: 20 + Math.floor(Math.random() * 15) })),
    },
    {
        id: 490, // Jayson Tatum
        firstname: 'Jayson',
        lastname: 'Tatum',
        birth: { date: '1998-03-03', country: 'USA' },
        nba: { start: 2017, pro: 6 },
        height: { feets: '6', inches: '8', meters: '2.03' },
        weight: { pounds: '210', kilograms: '95.3' },
        college: 'Duke',
        affiliation: 'Duke/USA',
        leagues: { standard: { jersey: 0, active: true, pos: 'F-G' } },
        imageUrl: 'https://cdn.nba.com/headshots/nba/latest/1040x760/1628369.png',
        stats: { ppg: 27.5, rpg: 8.5, apg: 4.5, spg: 1.0, bpg: 0.8, fgp: 47.0, tpp: 36.0, ftp: 85.0 },
        radar: { offense: 92, defense: 85, playmaking: 70, rebounding: 75, efficiency: 88, impact: 92 },
        recentGames: Array.from({ length: 10 }, (_, i) => ({ date: `2024-01-${10 + i}`, points: 20 + Math.floor(Math.random() * 10) })),
    },
    {
        id: 724, // Joel Embiid
        firstname: 'Joel',
        lastname: 'Embiid',
        birth: { date: '1994-03-16', country: 'Cameroon' },
        nba: { start: 2014, pro: 7 },
        height: { feets: '7', inches: '0', meters: '2.13' },
        weight: { pounds: '280', kilograms: '127.0' },
        college: 'Kansas',
        affiliation: 'Kansas/Cameroon',
        leagues: { standard: { jersey: 21, active: true, pos: 'C-F' } },
        imageUrl: 'https://cdn.nba.com/headshots/nba/latest/1040x760/203954.png',
        stats: { ppg: 35.0, rpg: 11.0, apg: 5.6, spg: 1.2, bpg: 1.7, fgp: 53.0, tpp: 36.0, ftp: 88.0 },
        radar: { offense: 96, defense: 88, playmaking: 60, rebounding: 90, efficiency: 94, impact: 98 },
        recentGames: Array.from({ length: 10 }, (_, i) => ({ date: `2024-01-${10 + i}`, points: 30 + Math.floor(Math.random() * 20) })),
    },
    {
        id: 949, // Shai Gilgeous-Alexander
        firstname: 'Shai',
        lastname: 'Gilgeous-Alexander',
        birth: { date: '1998-07-12', country: 'Canada' },
        nba: { start: 2018, pro: 5 },
        height: { feets: '6', inches: '6', meters: '1.98' },
        weight: { pounds: '195', kilograms: '88.5' },
        college: 'Kentucky',
        affiliation: 'Kentucky/Canada',
        leagues: { standard: { jersey: 2, active: true, pos: 'G' } },
        imageUrl: 'https://cdn.nba.com/headshots/nba/latest/1040x760/1628983.png',
        stats: { ppg: 31.0, rpg: 5.5, apg: 6.5, spg: 2.1, bpg: 0.9, fgp: 54.0, tpp: 37.0, ftp: 89.0 },
        radar: { offense: 94, defense: 80, playmaking: 80, rebounding: 60, efficiency: 96, impact: 95 },
        recentGames: Array.from({ length: 10 }, (_, i) => ({ date: `2024-01-${10 + i}`, points: 25 + Math.floor(Math.random() * 15) })),
    },
    {
        id: 213, // Anthony Edwards
        firstname: 'Anthony',
        lastname: 'Edwards',
        birth: { date: '2001-08-05', country: 'USA' },
        nba: { start: 2020, pro: 3 },
        height: { feets: '6', inches: '4', meters: '1.93' },
        weight: { pounds: '225', kilograms: '102.1' },
        college: 'Georgia',
        affiliation: 'Georgia/USA',
        leagues: { standard: { jersey: 5, active: true, pos: 'G' } },
        imageUrl: 'https://cdn.nba.com/headshots/nba/latest/1040x760/1630162.png',
        stats: { ppg: 26.5, rpg: 5.5, apg: 5.0, spg: 1.3, bpg: 0.5, fgp: 46.0, tpp: 37.0, ftp: 82.0 },
        radar: { offense: 90, defense: 75, playmaking: 65, rebounding: 60, efficiency: 85, impact: 90 },
        recentGames: Array.from({ length: 10 }, (_, i) => ({ date: `2024-01-${10 + i}`, points: 20 + Math.floor(Math.random() * 20) })),
    },
    {
        id: 415, // Devin Booker
        firstname: 'Devin',
        lastname: 'Booker',
        birth: { date: '1996-10-30', country: 'USA' },
        nba: { start: 2015, pro: 8 },
        height: { feets: '6', inches: '5', meters: '1.96' },
        weight: { pounds: '206', kilograms: '93.4' },
        college: 'Kentucky',
        affiliation: 'Kentucky/USA',
        leagues: { standard: { jersey: 1, active: true, pos: 'G' } },
        imageUrl: 'https://cdn.nba.com/headshots/nba/latest/1040x760/1626164.png',
        stats: { ppg: 27.0, rpg: 4.5, apg: 6.8, spg: 0.9, bpg: 0.4, fgp: 49.0, tpp: 36.0, ftp: 87.0 },
        radar: { offense: 92, defense: 60, playmaking: 80, rebounding: 50, efficiency: 90, impact: 88 },
        recentGames: Array.from({ length: 10 }, (_, i) => ({ date: `2024-01-${10 + i}`, points: 20 + Math.floor(Math.random() * 20) })),
    },
    {
        id: 345, // Victor Wembanyama
        firstname: 'Victor',
        lastname: 'Wembanyama',
        birth: { date: '2004-01-04', country: 'France' },
        nba: { start: 2023, pro: 0 },
        height: { feets: '7', inches: '4', meters: '2.24' },
        weight: { pounds: '210', kilograms: '95.3' },
        college: 'N/A',
        affiliation: 'Metropolitans 92/France',
        leagues: { standard: { jersey: 1, active: true, pos: 'C-F' } },
        imageUrl: 'https://cdn.nba.com/headshots/nba/latest/1040x760/1641705.png',
        stats: { ppg: 20.5, rpg: 10.0, apg: 3.5, spg: 1.3, bpg: 3.5, fgp: 46.0, tpp: 32.0, ftp: 79.0 },
        radar: { offense: 85, defense: 95, playmaking: 60, rebounding: 85, efficiency: 85, impact: 92 },
        recentGames: Array.from({ length: 10 }, (_, i) => ({ date: `2024-01-${10 + i}`, points: 15 + Math.floor(Math.random() * 15) })),
    }

];
