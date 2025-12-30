import type { ReactNode } from "react";
import { Box, Container, Flex, Heading, Text, VStack } from "@chakra-ui/react";

export default function AuthLayout({ title, subtitle, children }: { title: string; subtitle?: string; children: ReactNode; }) {
  return (
    <Flex minH="100vh" bg="gray.950" color="whiteAlpha.900" align="center" justify="center" py={10} px={4}>
      <Container maxW="md">
        <VStack spacing={6} align="stretch">
          <Box textAlign="center">
            <Heading size="lg" letterSpacing="-0.5px">Feelix Sandbox</Heading>
            <Text mt={2} color="whiteAlpha.700">
              {subtitle ?? "React SPA • Production-ready auth flows"}
            </Text>
          </Box>

          <Box
            bg="whiteAlpha.50"
            border="1px solid"
            borderColor="whiteAlpha.200"
            rounded="2xl"
            p={6}
            boxShadow="0 20px 60px rgba(0,0,0,0.35)"
          >
            <Heading size="md" mb={5}>{title}</Heading>
            {children}
          </Box>

          <Text fontSize="xs" color="whiteAlpha.600" textAlign="center">
            Vite + React + TypeScript + Chakra UI
          </Text>
        </VStack>
      </Container>
    </Flex>
  );
}
