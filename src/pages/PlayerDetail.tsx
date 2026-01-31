import { useParams, useNavigate } from 'react-router-dom';
import { Container, Grid, Paper, Title, Text, Group, Image, Button, RingProgress, Center, Stack, Table, SimpleGrid } from '@mantine/core';
import { IconArrowLeft } from '@tabler/icons-react';
import { usePlayerById } from '../hooks/usePlayerById';
import { StatRadar } from '../components/StatRadar';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';


export default function PlayerDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { data: player, isLoading } = usePlayerById(Number(id));

    if (isLoading) return <Center h="100vh"><Title>Loading...</Title></Center>;
    if (!player) return <Center h="100vh"><Title>Player not found</Title></Center>;

    return (
        <Container size="xl" py="xl">
            <Button variant="subtle" leftSection={<IconArrowLeft />} onClick={() => navigate(-1)} mb="md">
                Back to Players
            </Button>

            <Grid>
                <Grid.Col span={{ base: 12, md: 4 }}>
                    <Paper shadow="sm" p="xl" radius="md" withBorder>
                        <Center>
                            <Image
                                src={player.imageUrl}
                                alt={`${player.firstname} ${player.lastname}`}
                                w={200}
                                style={{ backgroundColor: '#f0f0f0', borderRadius: '50%' }}
                            />
                        </Center>
                        <Title order={2} ta="center" mt="md">{player.firstname} {player.lastname}</Title>
                        <Text ta="center" size="lg" c="dimmed">#{player.leagues.standard.jersey} | {player.leagues.standard.pos}</Text>

                        <Stack mt="xl" gap="xs">
                            <Group justify="space-between">
                                <Text fw={500}>Height:</Text>
                                <Text>{player.height.feets}'{player.height.inches}"</Text>
                            </Group>
                            <Group justify="space-between">
                                <Text fw={500}>Weight:</Text>
                                <Text>{player.weight.pounds} lbs</Text>
                            </Group>
                            <Group justify="space-between">
                                <Text fw={500}>College:</Text>
                                <Text>{player.college}</Text>
                            </Group>
                            <Group justify="space-between">
                                <Text fw={500}>Country:</Text>
                                <Text>{player.birth.country}</Text>
                            </Group>
                        </Stack>
                    </Paper>

                    <Paper shadow="sm" p="xl" radius="md" withBorder mt="md">
                        <Title order={4} mb="md">Season Averages</Title>
                        <SimpleGrid cols={2}>
                            <Stack align="center" gap={0}>
                                <Text size="xs" c="dimmed">PPG</Text>
                                <Title order={3}>{player.stats.ppg}</Title>
                            </Stack>
                            <Stack align="center" gap={0}>
                                <Text size="xs" c="dimmed">RPG</Text>
                                <Title order={3}>{player.stats.rpg}</Title>
                            </Stack>
                            <Stack align="center" gap={0}>
                                <Text size="xs" c="dimmed">APG</Text>
                                <Title order={3}>{player.stats.apg}</Title>
                            </Stack>
                            <Stack align="center" gap={0}>
                                <Text size="xs" c="dimmed">PER</Text>
                                <Title order={3}>{player.radar.efficiency}</Title>
                            </Stack>
                        </SimpleGrid>
                    </Paper>
                </Grid.Col>

                <Grid.Col span={{ base: 12, md: 8 }}>
                    <SimpleGrid cols={{ base: 1, md: 2 }} spacing="md" mb="md">
                        <Paper shadow="sm" p="md" radius="md" withBorder>
                            <Title order={4} mb="md" ta="center">Radar Analysis</Title>
                            <StatRadar player={player} />
                        </Paper>
                        <Paper shadow="sm" p="md" radius="md" withBorder>
                            <Title order={4} mb="md" ta="center">Shooting Splits</Title>
                            <Group justify="center">
                                <Stack align="center">
                                    <RingProgress
                                        size={80}
                                        roundCaps
                                        thickness={8}
                                        sections={[{ value: parseFloat(String(player.stats.fgp)), color: 'blue' }]}
                                        label={<Center><Text size="xs" fw={700}>{player.stats.fgp}%</Text></Center>}
                                    />
                                    <Text size="xs">FG%</Text>
                                </Stack>
                                <Stack align="center">
                                    <RingProgress
                                        size={80}
                                        roundCaps
                                        thickness={8}
                                        sections={[{ value: parseFloat(String(player.stats.tpp)), color: 'orange' }]}
                                        label={<Center><Text size="xs" fw={700}>{player.stats.tpp}%</Text></Center>}
                                    />
                                    <Text size="xs">3PT%</Text>
                                </Stack>
                                <Stack align="center">
                                    <RingProgress
                                        size={80}
                                        roundCaps
                                        thickness={8}
                                        sections={[{ value: parseFloat(String(player.stats.ftp)), color: 'green' }]}
                                        label={<Center><Text size="xs" fw={700}>{player.stats.ftp}%</Text></Center>}
                                    />
                                    <Text size="xs">FT%</Text>
                                </Stack>
                            </Group>
                        </Paper>
                    </SimpleGrid>

                    <Paper shadow="sm" p="xl" radius="md" withBorder>
                        <Title order={4} mb="md">Recent Performance (Points)</Title>
                        <ResponsiveContainer width="100%" height={200}>
                            <AreaChart data={player.recentGames}>
                                <defs>
                                    <linearGradient id="colorPv" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#8884d8" stopOpacity={0.8} />
                                        <stop offset="95%" stopColor="#8884d8" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <XAxis dataKey="date" />
                                <YAxis />
                                <CartesianGrid strokeDasharray="3 3" />
                                <Tooltip />
                                <Area type="monotone" dataKey="points" stroke="#8884d8" fillOpacity={1} fill="url(#colorPv)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </Paper>

                    <Paper shadow="sm" p="xl" radius="md" withBorder mt="md">
                        <Title order={4} mb="md">Last 5 Games</Title>
                        <Table>
                            <Table.Thead>
                                <Table.Tr>
                                    <Table.Th>Date</Table.Th>
                                    <Table.Th>Points</Table.Th>
                                    <Table.Th>Opponent</Table.Th>
                                </Table.Tr>
                            </Table.Thead>
                            <Table.Tbody>
                                {player.recentGames.slice(0, 5).map((game, index) => (
                                    <Table.Tr key={index}>
                                        <Table.Td>{game.date}</Table.Td>
                                        <Table.Td>{game.points}</Table.Td>
                                        <Table.Td>vs MOCK</Table.Td>
                                    </Table.Tr>
                                ))}
                            </Table.Tbody>
                        </Table>
                    </Paper>
                </Grid.Col>
            </Grid>
        </Container>
    );
}
