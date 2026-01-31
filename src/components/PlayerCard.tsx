import { Card, Image, Text, Group, Badge, Button } from '@mantine/core';
import type { ExtendedPlayer } from '../mocks/mockPlayers';
import { useNavigate } from 'react-router-dom';

interface PlayerCardProps {
    player: ExtendedPlayer;
}

export function PlayerCard({ player }: PlayerCardProps) {
    const navigate = useNavigate();

    return (
        <Card shadow="sm" padding="lg" radius="md" withBorder>
            <Card.Section>
                <Image
                    src={player.imageUrl}
                    height={250}
                    alt={`${player.firstname} ${player.lastname}`}
                    fit="contain"
                    style={{ backgroundColor: '#f0f0f0' }}
                />
            </Card.Section>

            <Group justify="space-between" mt="md" mb="xs">
                <Text fw={500}>{player.firstname} {player.lastname}</Text>
                <Badge color="pink" variant="light">
                    {player.leagues.standard.pos}
                </Badge>
            </Group>

            <Text size="sm" c="dimmed">
                Team Affiliation: {player.nba.start} Draft
            </Text>

            <Group mt="md" gap="xs">
                <Badge size="sm" variant="outline">PPG: {player.stats.ppg}</Badge>
                <Badge size="sm" variant="outline">RPG: {player.stats.rpg}</Badge>
                <Badge size="sm" variant="outline">APG: {player.stats.apg}</Badge>
            </Group>

            <Button color="blue" fullWidth mt="md" radius="md" onClick={() => navigate(`/players/${player.id}`)}>
                View Stats
            </Button>
        </Card>
    );
}
