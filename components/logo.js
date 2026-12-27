import Link from 'next/link';
import Image from 'next/image';
import { Text, useColorModeValue } from '@chakra-ui/react';
import styled from '@emotion/styled';

const LogoBox = styled.span`
  font-weight: bold;
  font-size: 18px;
  display: inline-flex;
  align-items: center;
  height: 30px;
  line-height: 20px;
  img {
    transition: 200ms ease;
  }
  &:hover img {
    transform: rotate(20deg);
  }
`

const Logo = () => {
  const footPrintImg = `/images/logo.jpg`

  return (
    <Link href="/">
      <LogoBox>
        <Image src={footPrintImg} width={32} height={32} style={{ width: 32, height: 32, objectFit: 'cover', borderRadius: '50%' }} alt="Vladislav Šikirjavõi — home" />
        <Text
          color={useColorModeValue('#3a0a23', '#ffd3e5')}
          letterSpacing="normal"
          fontWeight="bold"
          ml={3}
        >
          Vladislav Šikirjavõi
        </Text>
      </LogoBox>
    </Link>
  )
}

export default Logo;