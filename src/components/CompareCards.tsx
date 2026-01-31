import { Paper, Image, Text, Group, Badge, Stack, Center } from '@mantine/core';
import type { ExtendedPlayer } from '../mocks/mockPlayers';

interface CompareCardProps {
    player: ExtendedPlayer;
}

export function CompareCard({ player }: CompareCardProps) {
    return (
        <Paper shadow="sm" p="md" radius="md" withBorder h="100%">
            <Center>
                <Image
                    src={player.imageUrl}
                    h={120}
                    w={120}
                    radius="50%"
                    alt={`${player.firstname} ${player.lastname}`}
                    style={{ backgroundColor: '#f0f0f0' }}
                />
            </Center>
            <Stack align="center" mt="md" gap="xs">
                <Text fw={700} ta="center">{player.firstname} {player.lastname}</Text>
                <Badge color="blue">{player.leagues.standard.pos}</Badge>
                <Text size="sm" c="dimmed">{player.nba.start} Draft</Text>

                <Group gap="xs" justify="center">
                    <Stack align="center" gap={0}>
                        <Text fw={700} size="lg">{player.stats.ppg}</Text>
                        <Text size="xs" c="dimmed">PPG</Text>
                    </Stack>
                    <Stack align="center" gap={0}>
                        <Text fw={700} size="lg">{player.stats.rpg}</Text>
                        <Text size="xs" c="dimmed">RPG</Text>
                    </Stack>
                    <Stack align="center" gap={0}>
                        <Text fw={700} size="lg">{player.stats.apg}</Text>
                        <Text size="xs" c="dimmed">APG</Text>
                    </Stack>
                </Group>
            </Stack>
        </Paper>
    );
}
