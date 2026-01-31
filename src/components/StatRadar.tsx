import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Legend } from 'recharts';
import type { ExtendedPlayer } from '../mocks/mockPlayers';
import { useMantineTheme } from '@mantine/core';

interface StatRadarProps {
    player: ExtendedPlayer;
    comparePlayer?: ExtendedPlayer;
}

export function StatRadar({ player, comparePlayer }: StatRadarProps) {
    const theme = useMantineTheme();

    const data = [
        { subject: 'Offense', A: player.radar.offense, B: comparePlayer?.radar.offense, fullMark: 100 },
        { subject: 'Defense', A: player.radar.defense, B: comparePlayer?.radar.defense, fullMark: 100 },
        { subject: 'Playmaking', A: player.radar.playmaking, B: comparePlayer?.radar.playmaking, fullMark: 100 },
        { subject: 'Rebounding', A: player.radar.rebounding, B: comparePlayer?.radar.rebounding, fullMark: 100 },
        { subject: 'Efficiency', A: player.radar.efficiency, B: comparePlayer?.radar.efficiency, fullMark: 100 },
        { subject: 'Impact', A: player.radar.impact, B: comparePlayer?.radar.impact, fullMark: 100 },
    ];

    return (
        <ResponsiveContainer width="100%" height={300}>
            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
                <PolarGrid />
                <PolarAngleAxis dataKey="subject" tick={{ fill: theme.colors.gray[5], fontSize: 12 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: theme.colors.gray[5], fontSize: 10 }} />
                <Radar
                    name={player.lastname}
                    dataKey="A"
                    stroke={theme.colors.nbaBlue[6]}
                    fill={theme.colors.nbaBlue[6]}
                    fillOpacity={0.4}
                />
                {comparePlayer && (
                    <Radar
                        name={comparePlayer.lastname}
                        dataKey="B"
                        stroke={theme.colors.nbaOrange[6]}
                        fill={theme.colors.nbaOrange[6]}
                        fillOpacity={0.4}
                    />
                )}
                <Legend />
            </RadarChart>
        </ResponsiveContainer>
    );
}
