import { useRef } from 'react';
import Autoplay from 'embla-carousel-autoplay';
import { Carousel } from '@mantine/carousel';
import { Paper, Text, Title, useMantineTheme, rem } from '@mantine/core';
import { useMediaQuery } from '@mantine/hooks';
import type { ExtendedPlayer } from '../mocks/mockPlayers';

interface CardProps {
    image: string;
    title: string;
    category: string;
}

function Card({ image, title, category }: CardProps) {
    return (
        <Paper
            shadow="md"
            p="xl"
            radius="md"
            style={{
                backgroundImage: `url(${image})`,
                height: rem(440),
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
            }}
        >
            <div>
                <Text c="white" fw={700} size="xs" tt="uppercase">
                    {category}
                </Text>
                <Title order={3} c="white">
                    {title}
                </Title>
            </div>
        </Paper>
    );
}

interface PlayerCarouselProps {
    players: ExtendedPlayer[]
}

export function PlayerCarousel({ players }: PlayerCarouselProps) {
    const autoplay = useRef(Autoplay({ delay: 4000 }));
    const theme = useMantineTheme();
    const mobile = useMediaQuery(`(max-width: ${theme.breakpoints.sm})`);

    const slides = players.slice(0, 5).map((player) => (
        <Carousel.Slide key={player.id}>
            <Card
                image={player.imageUrl}
                title={`${player.firstname} ${player.lastname}`}
                category={player.nba.start.toString()}
            />
        </Carousel.Slide>
    ));

    return (
        <Carousel
            slideSize={{ base: '100%', sm: '50%' }}
            slideGap={{ base: rem(2), sm: 'xl' }}
            // @ts-expect-error: align prop exists in Mantine Carousel but TS is complaining
            align="start"
            slidesToScroll={mobile ? 1 : 2}
            plugins={[autoplay.current]}
            onMouseEnter={autoplay.current.stop}
            onMouseLeave={autoplay.current.reset}
            loop
            withIndicators
        >
            {slides}
        </Carousel>
    );
}
