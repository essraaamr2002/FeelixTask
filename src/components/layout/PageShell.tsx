import type { ReactNode } from "react";
import { Box, Container, Heading, Text, VStack } from "@chakra-ui/react";

export default function PageShell({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <Box minH="100vh" bg="#0B0F19" color="whiteAlpha.900">
      <Container maxW="5xl" py={10}>
        <VStack align="stretch" spacing={6}>
          <Box>
            <Heading size="lg">{title}</Heading>
            {description ? (
              <Text mt={2} color="whiteAlpha.700">
                {description}
              </Text>
            ) : null}
          </Box>

          <Box
            bg="whiteAlpha.50"
            border="1px solid"
            borderColor="whiteAlpha.200"
            rounded="2xl"
            p={{ base: 5, md: 6 }}
            boxShadow="0 20px 60px rgba(0,0,0,0.35)"
            backdropFilter="blur(8px)"
          >
            {children}
          </Box>
        </VStack>
      </Container>
    </Box>
  );
}
