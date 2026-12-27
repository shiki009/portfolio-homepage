import { Box, useColorModeValue } from '@chakra-ui/react';

const Footer = () => {
  const hintColor = useColorModeValue('#fffafc', '#1d0a15')

  return (
    <Box align="center" py={8} fontSize="sm">
      &copy; {Math.max(2027, new Date().getFullYear())} Vladislav Šikirjavõi. All Rights Reserved.
      <Box fontSize="xs" mt={1}>
        2027 edition
      </Box>
      <Box
        fontSize="9px"
        mt={3}
        letterSpacing="2px"
        color={hintColor}
        transition="color 0.8s ease"
        _hover={{ color: 'gray.500' }}
        cursor="default"
        userSelect="none"
        aria-hidden="true"
      >
        ↑↑↓↓←→←→BA
      </Box>
    </Box>
  )
}

export default Footer;
