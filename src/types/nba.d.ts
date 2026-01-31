export interface Player {
    id: number;
    firstname: string;
    lastname: string;
    birth: {
        date: string | null;
        country: string | null;
    };
    nba: {
        start: number;
        pro: number;
    };
    height: {
        feets: string | null;
        inches: string | null;
        meters: string | null;
    };
    weight: {
        pounds: string | null;
        kilograms: string | null;
    };
    college: string | null;
    affiliation: string | null;
    leagues: {
        standard: {
            jersey: number | null;
            active: boolean;
            pos: string | null;
        };
    };
}

export interface Team {
    id: number;
    name: string;
    nickname: string;
    code: string;
    city: string;
    logo: string;
    allStar: boolean;
    nbaFranchise: boolean;
    leagues: {
        standard: {
            conference: string;
            division: string;
        };
    };
}

export interface Game {
    id: number;
    season: number;
    date: {
        start: string;
    };
    stage: number;
    status: {
        clock: string | null;
        halftime: boolean;
        short: number;
        long: string;
    };
    periods: {
        current: number;
        total: number;
        endOfPeriod: boolean;
    };
    arena: {
        name: string;
        city: string;
        state: string;
        country: string | null;
    };
    teams: {
        visitors: {
            id: number;
            name: string;
            nickname: string;
            code: string;
            logo: string;
        };
        home: {
            id: number;
            name: string;
            nickname: string;
            code: string;
            logo: string;
        };
    };
    scores: {
        visitors: {
            points: number;
        };
        home: {
            points: number;
        };
    };
}

export interface PlayerStats {
    player: {
        id: number;
        firstname: string;
        lastname: string;
    };
    team: {
        id: number;
        name: string;
        nickname: string;
        code: string;
        logo: string;
    };
    game: {
        id: number;
    };
    points: number;
    pos: string;
    min: string;
    fgm: number;
    fga: number;
    fgp: string;
    ftm: number;
    fta: number;
    ftp: string;
    tpm: number;
    tpa: number;
    tpp: string;
    offReb: number;
    defReb: number;
    totReb: number;
    assists: number;
    pFouls: number;
    steals: number;
    turnovers: number;
    blocks: number;
    plusMinus: string;
}

export interface RadarStats {
    offense: number;
    defense: number;
    playmaking: number;
    rebounding: number;
    efficiency: number;
    impact: number;
}
