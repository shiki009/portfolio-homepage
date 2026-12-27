import Head from 'next/head';
import dynamic from 'next/dynamic';
import { Gabarito } from 'next/font/google';
import NavBar from '../navbar';
import { Box, Container } from '@chakra-ui/react';
import Footer from '../footer';
import DonutLoader from '../donut-loader';
import { useGameMode } from '../../lib/gameContext';

const face = Gabarito({ subsets: ['latin', 'latin-ext'] });

const LazyGameMode = dynamic(() => import('../game/GameMode'), {
	ssr: false,
	loading: () => <DonutLoader />
});

const Main = ({ children, router }) => {
	const { isGameMode } = useGameMode();

	return (
		<Box as="main" className={face.className}>
			<Head>
				<meta name="viewport" content="width=device-width, initial-scale=1" />
				<meta name="description" content="Vladislav Šikirjavõi, CTO at Avokaado. Building AI products for legal teams, from prototype to production." />
				<title>Vladislav Šikirjavõi — CTO</title>
				<meta property="og:title" content="Vladislav Šikirjavõi — CTO" />
				<meta property="og:description" content="CTO at Avokaado. Building AI products for legal teams, from prototype to production." />
				<meta property="og:type" content="website" />
				<meta property="og:image" content="https://portfolio-homepage-neon.vercel.app/images/og-image.png" />
				<meta name="twitter:card" content="summary_large_image" />
				<meta name="twitter:title" content="Vladislav Šikirjavõi — CTO" />
				<meta name="twitter:description" content="CTO at Avokaado. Building AI products for legal teams, from prototype to production." />
				<meta name="twitter:image" content="https://portfolio-homepage-neon.vercel.app/images/og-image.png" />
				<link rel="icon" href="/images/favicon.ico" />
				<link rel="apple-touch-icon" sizes="180x180" href="/images/apple-touch-icon.png" />
				<link rel="icon" type="image/png" sizes="32x32" href="/images/favicon-32x32.png" />
				<link rel="icon" type="image/png" sizes="16x16" href="/images/favicon-16x16.png" />
			</Head>

			<NavBar path={router.asPath} />

			{isGameMode ? (
				<Container maxW="container.md" pt={14} pb={8}>
					<LazyGameMode />
				</Container>
			) : (
				<>
					{children}
					<Footer />
				</>
			)}
		</Box>
	);
};

export default Main;
