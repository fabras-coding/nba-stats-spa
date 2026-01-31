import { Container, Title, MultiSelect, SimpleGrid, Paper, Table, Text, Stack } from '@mantine/core';
import { useState } from 'react';
import { usePlayers } from '../hooks/usePlayers';

import { CompareCard } from '../components/CompareCards';
import { StatRadar } from '../components/StatRadar';

export default function Compare() {
    const { data: players, isLoading } = usePlayers();
    const [selectedIds, setSelectedIds] = useState<string[]>([]); // MultiSelect values are strings

    if (isLoading) return <Text>Loading...</Text>;

    const selectedPlayers = players?.filter(p => selectedIds.includes(String(p.id))) || [];

    // Format data for MultiSelect
    const selectData = players?.map(p => ({
        value: String(p.id),
        label: `${p.firstname} ${p.lastname}`
    })) || [];

    return (
        <Container size="xl" py="xl">
            <Title order={1} mb="xl">Compare Players</Title>

            <MultiSelect
                label="Select up to 5 players"
                placeholder="Search players..."
                data={selectData}
                value={selectedIds}
                onChange={(value) => {
                    if (value.length <= 5) setSelectedIds(value);
                }}
                searchable
                maxValues={5}
                mb="xl"
            />

            {selectedPlayers.length > 0 && (
                <Stack gap="xl">
                    {/* Cards Comparison */}
                    <SimpleGrid cols={{ base: 1, sm: 2, md: 3, lg: 5 }} spacing="md">
                        {selectedPlayers.map(player => (
                            <CompareCard key={player.id} player={player} />
                        ))}
                    </SimpleGrid>

                    {/* Radar Comparison - Showing first 2 for clarity or overlaying all might be messy. 
                Let's overlay first 2 if available, or just one if only one composed. 
                For > 2, maybe just show individual or a different chart. 
                For this requirement, "Radar charts lado a lado (ou sobrepostos)".
                Let's do side-by-side if more than 2, or overlaid if exactly 2.
            */}

                    <Paper shadow="sm" p="xl" radius="md" withBorder>
                        <Title order={3} mb="md" ta="center">Radar Comparison</Title>
                        {selectedPlayers.length === 2 ? (
                            <StatRadar player={selectedPlayers[0]} comparePlayer={selectedPlayers[1]} />
                        ) : (
                            <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }}>
                                {selectedPlayers.map(player => (
                                    <Stack key={player.id} align="center">
                                        <Text fw={700}>{player.firstname} {player.lastname}</Text>
                                        <StatRadar player={player} />
                                    </Stack>
                                ))}
                            </SimpleGrid>
                        )}
                    </Paper>

                    {/* Table Comparison */}
                    <Paper shadow="sm" p="xl" radius="md" withBorder>
                        <Title order={3} mb="md">Statistical Breakdown</Title>
                        <Table highlightOnHover withTableBorder>
                            <Table.Thead>
                                <Table.Tr>
                                    <Table.Th>Stat</Table.Th>
                                    {selectedPlayers.map(p => (
                                        <Table.Th key={p.id}>{p.firstname} {p.lastname}</Table.Th>
                                    ))}
                                </Table.Tr>
                            </Table.Thead>
                            <Table.Tbody>
                                {[
                                    { label: 'PPG', key: 'ppg' },
                                    { label: 'RPG', key: 'rpg' },
                                    { label: 'APG', key: 'apg' },
                                    { label: 'SPG', key: 'spg' },
                                    { label: 'BPG', key: 'bpg' },
                                    { label: 'FG%', key: 'fgp' },
                                    { label: '3PT%', key: 'tpp' },
                                    { label: 'FT%', key: 'ftp' },
                                    { label: 'Efficiency', key: 'efficiency', source: 'radar' },
                                ].map((stat) => (
                                    <Table.Tr key={stat.label}>
                                        <Table.Td fw={700}>{stat.label}</Table.Td>
                                        {selectedPlayers.map((player) => (
                                            <Table.Td key={player.id}>
                                                {/* @ts-expect-error: dynamic key access on different types */}
                                                {stat.source === 'radar' ? player.radar[stat.key] : player.stats[stat.key]}
                                            </Table.Td>
                                        ))}
                                    </Table.Tr>
                                ))}
                            </Table.Tbody>
                        </Table>
                    </Paper>
                </Stack>
            )}
        </Container>
    );
}
