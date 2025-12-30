import { HStack, Spinner, Text } from "@chakra-ui/react";

export default function LoadingBlock({ text }: { text: string }) {
  return (
    <HStack spacing={3}>
      <Spinner />
      <Text color="whiteAlpha.800">{text}</Text>
    </HStack>
  );
}
