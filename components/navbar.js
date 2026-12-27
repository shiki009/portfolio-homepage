import Logo from './logo';

import {
    Container,
    Box,
    Flex,
} from '@chakra-ui/react';

import ThemeToggleButton from './theme-toggle-button'

const Navbar = props => {

    return (
        <Box
            position="absolute"
            as="nav"
            w="100%"
            zIndex={2}
            {...props}
        >
            <Container
              display="flex"
              py={4}
              px="max(5vw, 20px)"
              maxW="none"
              wrap="wrap"
              align="center"
              justify="space-between"
            >
              <Flex align="center" flex={1}>
                <Box>
                  <Logo />
                </Box>
              </Flex>

              <Box ml="auto">
                <ThemeToggleButton />
              </Box>

            </Container>
        </Box>
    )
}

export default Navbar;
