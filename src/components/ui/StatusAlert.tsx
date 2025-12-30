import { Alert, AlertDescription, AlertTitle, Box } from "@chakra-ui/react";

export default function StatusAlert({
  status,
  title,
  description,
}: {
  status: "success" | "error" | "info" | "warning";
  title: string;
  description?: string;
}) {
  return (
    <Alert status={status} variant="left-accent" rounded="xl" bg="whiteAlpha.100" border="1px solid" borderColor="whiteAlpha.200">
      <Box>
        <AlertTitle>{title}</AlertTitle>
        {description ? <AlertDescription mt={1}>{description}</AlertDescription> : null}
      </Box>
    </Alert>
  );
}
