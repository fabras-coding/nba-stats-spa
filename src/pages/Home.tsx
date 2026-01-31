import { Container, SimpleGrid, Button, Title, Stack, Text, ThemeIcon, Group, Paper } from '@mantine/core';
import { IconUsers, IconShirt, IconScale } from '@tabler/icons-react';
import { useNavigate } from 'react-router-dom';
import { PlayerCarousel } from '../components/PlayerCarousel';
import { mockPlayers } from '../mocks/mockPlayers'; // Directly using mock for now, will replace with hook later

export default function Home() {
    const navigate = useNavigate();

    const features = [
        {
            title: 'Players Stats',
            description: 'Detailed analysis of player performance, including advanced metrics and radar charts.',
            icon: IconUsers,
            color: 'blue',
            link: '/players',
        },
        {
            title: 'Teams Overview',
            description: 'Comprehensive team statistics, rosters, and franchise history.',
            icon: IconShirt,
            color: 'orange',
            link: '/teams',
        },
        {
            title: 'Compare Players',
            description: 'Head-to-head comparison tool to visualize player strengths and weaknesses.',
            icon: IconScale,
            color: 'grape',
            link: '/compare',
        },
    ];

    return (
        <Container size="xl" py="xl">
            <Stack gap="xl">
                <Group justify="center" mb="lg">
                    <Stack align="center" gap={0}>
                        <Title order={1} size="3rem" style={{ lineHeight: 1 }}>NBA STATS</Title>
                        <Text c="dimmed" size="lg">Explore the game like never before</Text>
                    </Stack>
                </Group>

                <PlayerCarousel players={mockPlayers} />

                <SimpleGrid cols={{ base: 1, sm: 3 }} spacing="xl" mt={50}>
                    {features.map((feature) => (
                        <Paper key={feature.title} shadow="md" radius="md" p="xl" withBorder>
                            <ThemeIcon
                                size="xl"
                                radius="md"
                                variant="gradient"
                                gradient={{ deg: 0, from: feature.color, to: `${feature.color}.4` }}
                            >
                                <feature.icon size={28} stroke={1.5} />
                            </ThemeIcon>
                            <Text size="xl" fw={500} mt="md">
                                {feature.title}
                            </Text>
                            <Text size="sm" mt="sm" c="dimmed">
                                {feature.description}
                            </Text>
                            <Button
                                variant="light"
                                color={feature.color}
                                fullWidth
                                mt="md"
                                radius="md"
                                onClick={() => navigate(feature.link)}
                            >
                                Go to {feature.title}
                            </Button>
                        </Paper>
                    ))}
                </SimpleGrid>
            </Stack>
        </Container>
    );
}
