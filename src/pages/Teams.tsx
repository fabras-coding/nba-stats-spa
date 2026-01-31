import { Container, Title, SimpleGrid, Card, Image, Text, Group, Center, Loader } from '@mantine/core';
import { useTeams } from '../hooks/useTeams';
import { useNavigate } from 'react-router-dom';

export default function Teams() {
    const { data: teams, isLoading } = useTeams();
    const navigate = useNavigate();

    if (isLoading) {
        return (
            <Center h="50vh">
                <Loader size="xl" />
            </Center>
        );
    }

    return (
        <Container size="xl" py="xl">
            <Title order={1} mb="xl">NBA Teams</Title>

            <SimpleGrid cols={{ base: 1, sm: 2, md: 3, lg: 4 }} spacing="lg">
                {teams?.map((team) => (
                    <Card
                        key={team.id}
                        shadow="sm"
                        padding="lg"
                        radius="md"
                        withBorder
                        style={{ cursor: 'pointer', transition: 'transform 0.2s' }}
                        onClick={() => navigate(`/teams/${team.id}`)}
                    >
                        <Card.Section p="md">
                            <Center>
                                <Image
                                    src={team.logo}
                                    h={100}
                                    w="auto"
                                    alt={team.name}
                                    fit="contain"
                                />
                            </Center>
                        </Card.Section>

                        <Group justify="center" mt="md" mb="xs">
                            <Text fw={700} size="lg" ta="center">{team.name}</Text>
                        </Group>
                        <Text size="sm" c="dimmed" ta="center">
                            {team.leagues.standard.conference} | {team.leagues.standard.division}
                        </Text>
                    </Card>
                ))}
            </SimpleGrid>
        </Container>
    );
}
