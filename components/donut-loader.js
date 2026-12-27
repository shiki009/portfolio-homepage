import { forwardRef } from 'react'
import { Box, Spinner } from '@chakra-ui/react'

export const DonutSpinner = () => (
  <Spinner
    size="xl"
    position="absolute"
    left="50%"
    top="50%"
    ml="calc(0px - var(--spinner-size) / 2)"
    mt="calc(0px - var(--spinner-size))"
  />
)

export const DonutContainer = forwardRef(({ children }, ref) => (
  <Box
    ref={ref}
    className="donut"
    aria-hidden="true"
    w="100%"
    sx={{ aspectRatio: "1" }}
    position="relative"
    overflow="hidden"
  >
    {children}
  </Box>
))

const Loader = () => {
  return (
    <DonutContainer>
      <DonutSpinner />
    </DonutContainer>
  )
}

export default Loader