import { useParams, useNavigate } from 'react-router-dom';
import { Container, Title, Paper, Image, Text, Group, Button, Center, Loader, Table, Stack } from '@mantine/core';
import { IconArrowLeft } from '@tabler/icons-react';
import { useTeamById } from '../hooks/useTeamById';
import { mockPlayers } from '../mocks/mockPlayers'; // Using mock players to simulate roster

export default function TeamDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { data: team, isLoading } = useTeamById(Number(id));

    // Simulate roster by filtering mock players (in a real app, this would be an API call)
    // For this mock, I'll just show all mock players as if they were on the roster or a random subset
    const roster = mockPlayers.slice(0, 5);

    if (isLoading) return <Center h="100vh"><Loader size="xl" /></Center>;
    if (!team) return <Center h="100vh"><Title>Team not found</Title></Center>;

    return (
        <Container size="xl" py="xl">
            <Button variant="subtle" leftSection={<IconArrowLeft />} onClick={() => navigate(-1)} mb="md">
                Back to Teams
            </Button>

            <Paper shadow="md" p="xl" radius="md" withBorder mb="xl">
                <Group>
                    <Image
                        src={team.logo}
                        h={150}
                        w="auto"
                        alt={team.name}
                        fit="contain"
                    />
                    <Stack gap="xs">
                        <Title order={1}>{team.name}</Title>
                        <Text size="xl" c="dimmed">{team.city}</Text>
                        <Group>
                            <Text fw={500}>Conference:</Text>
                            <Text>{team.leagues.standard.conference}</Text>
                        </Group>
                        <Group>
                            <Text fw={500}>Division:</Text>
                            <Text>{team.leagues.standard.division}</Text>
                        </Group>
                    </Stack>
                </Group>
            </Paper>

            <Paper shadow="sm" p="xl" radius="md" withBorder>
                <Title order={3} mb="md">Team Roster (Mock)</Title>
                <Table stickyHeader highlightOnHover>
                    <Table.Thead>
                        <Table.Tr>
                            <Table.Th>Name</Table.Th>
                            <Table.Th>Position</Table.Th>
                            <Table.Th>Jersey</Table.Th>
                            <Table.Th>Height</Table.Th>
                            <Table.Th>Weight</Table.Th>
                            <Table.Th>Nationality</Table.Th>
                        </Table.Tr>
                    </Table.Thead>
                    <Table.Tbody>
                        {roster.map((player) => (
                            <Table.Tr key={player.id} onClick={() => navigate(`/players/${player.id}`)} style={{ cursor: 'pointer' }}>
                                <Table.Td>
                                    <Group>
                                        <Image src={player.imageUrl} h={30} w={30} radius="xl" />
                                        <Text>{player.firstname} {player.lastname}</Text>
                                    </Group>
                                </Table.Td>
                                <Table.Td>{player.leagues.standard.pos}</Table.Td>
                                <Table.Td>#{player.leagues.standard.jersey}</Table.Td>
                                <Table.Td>{player.height.feets}'{player.height.inches}"</Table.Td>
                                <Table.Td>{player.weight.pounds} lbs</Table.Td>
                                <Table.Td>{player.birth.country}</Table.Td>
                            </Table.Tr>
                        ))}
                    </Table.Tbody>
                </Table>
            </Paper>
        </Container>
    );
}
