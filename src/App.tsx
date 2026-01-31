import { Routes, Route, Navigate } from 'react-router-dom';
import { AppShell, Burger, Group, Title, Button, Drawer, Stack, useMantineColorScheme, ActionIcon, Container } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { IconSun, IconMoon, IconBallBasketball } from '@tabler/icons-react';
import { useNavigate, useLocation } from 'react-router-dom';

// Placeholder pages (will be replaced later)
import Home from './pages/Home';
import Players from './pages/Players';
import Teams from './pages/Teams';
import Compare from './pages/Compare';
import PlayerDetail from './pages/PlayerDetail';
import TeamDetail from './pages/TeamDetail';

function App() {
  const [opened, { toggle, close }] = useDisclosure();
  const { colorScheme, toggleColorScheme } = useMantineColorScheme();
  const navigate = useNavigate();
  const location = useLocation();

  const links = [
    { link: '/home', label: 'Home' },
    { link: '/players', label: 'Players' },
    { link: '/teams', label: 'Teams' },
    { link: '/compare', label: 'Compare' },
  ];

  const isActive = (path: string) => location.pathname.startsWith(path);

  return (
    <AppShell
      header={{ height: 60 }}
      padding="md"
    >
      <AppShell.Header>
        <Container size="xl" h="100%">
          <Group h="100%" px="md" justify="space-between">
            <Group>
              <Burger opened={opened} onClick={toggle} hiddenFrom="sm" size="sm" />
              <Group gap="xs" style={{ cursor: 'pointer' }} onClick={() => navigate('/home')}>
                <IconBallBasketball size={30} color="var(--mantine-color-nbaOrange-6)" />
                <Title order={3}>NBA Stats</Title>
              </Group>
            </Group>

            <Group gap="md" visibleFrom="sm">
              {links.map((link) => (
                <Button
                  key={link.label}
                  variant={isActive(link.link) ? 'light' : 'subtle'}
                  onClick={() => navigate(link.link)}
                >
                  {link.label}
                </Button>
              ))}
              <ActionIcon
                variant="default"
                size="lg"
                aria-label="Toggle color scheme"
                onClick={() => toggleColorScheme()}
              >
                {colorScheme === 'dark' ? <IconSun size={18} /> : <IconMoon size={18} />}
              </ActionIcon>
            </Group>
            <ActionIcon
              variant="default"
              size="lg"
              hiddenFrom="sm"
              aria-label="Toggle color scheme"
              onClick={() => toggleColorScheme()}
            >
              {colorScheme === 'dark' ? <IconSun size={18} /> : <IconMoon size={18} />}
            </ActionIcon>
          </Group>
        </Container>
      </AppShell.Header>

      <Drawer
        opened={opened}
        onClose={close}
        size="100%"
        padding="md"
        title="Menu"
        hiddenFrom="sm"
        zIndex={1000000}
      >
        <Stack>
          {links.map((link) => (
            <Button
              key={link.label}
              variant={isActive(link.link) ? 'light' : 'subtle'}
              fullWidth
              onClick={() => {
                navigate(link.link);
                close();
              }}
              size="lg"
            >
              {link.label}
            </Button>
          ))}
        </Stack>
      </Drawer>

      <AppShell.Main>
        <Container size="xl">
          <Routes>
            <Route path="/" element={<Navigate to="/home" replace />} />
            <Route path="/home" element={<Home />} />
            <Route path="/players" element={<Players />} />
            <Route path="/players/:id" element={<PlayerDetail />} />
            <Route path="/teams" element={<Teams />} />
            <Route path="/teams/:id" element={<TeamDetail />} />
            <Route path="/compare" element={<Compare />} />
          </Routes>
        </Container>
      </AppShell.Main>
    </AppShell>
  );
}

export default App;
