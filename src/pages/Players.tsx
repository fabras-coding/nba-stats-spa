import { Container, Title, SimpleGrid, TextInput, Loader, Center, Select } from '@mantine/core';
import { IconSearch } from '@tabler/icons-react';
import { usePlayers } from '../hooks/usePlayers';
import { PlayerCard } from '../components/PlayerCard';
import { useState, useMemo } from 'react';

export default function Players() {
    const { data: players, isLoading } = usePlayers();
    const [search, setSearch] = useState('');
    const [positionFilter, setPositionFilter] = useState<string | null>(null);

    const filteredPlayers = useMemo(() => {
        if (!players) return [];
        return players.filter((player) => {
            const matchesSearch = `${player.firstname} ${player.lastname}`.toLowerCase().includes(search.toLowerCase());
            const matchesPosition = positionFilter ? player.leagues.standard.pos?.includes(positionFilter) : true;
            return matchesSearch && matchesPosition;
        });
    }, [players, search, positionFilter]);

    if (isLoading) {
        return (
            <Center h="50vh">
                <Loader size="xl" />
            </Center>
        );
    }

    return (
        <Container size="xl" py="xl">
            <Title order={1} mb="xl">NBA Layouts</Title>

            <SimpleGrid cols={{ base: 1, sm: 2 }} mb="xl">
                <TextInput
                    placeholder="Search players..."
                    leftSection={<IconSearch size={16} />}
                    value={search}
                    onChange={(event) => setSearch(event.currentTarget.value)}
                />
                <Select
                    placeholder="Filter by Position"
                    data={['G', 'F', 'C']}
                    value={positionFilter}
                    onChange={setPositionFilter}
                    clearable
                />
            </SimpleGrid>

            <SimpleGrid cols={{ base: 1, sm: 2, md: 3, lg: 4 }} spacing="lg">
                {filteredPlayers.map((player) => (
                    <PlayerCard key={player.id} player={player} />
                ))}
            </SimpleGrid>
        </Container>
    );
}
