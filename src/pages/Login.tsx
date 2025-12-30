import { Button, HStack, Link, Text, VStack } from "@chakra-ui/react";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import { useState } from "react";
import AuthLayout from "../components/layout/AuthLayout";
import FormField from "../components/ui/FormField";

export default function Login() {
  const nav = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <AuthLayout title="Sign in" subtitle="Welcome back">
      <VStack spacing={4} align="stretch">
        <FormField label="Email" type="email" value={email} onChange={setEmail} placeholder="you@example.com" />
        <FormField label="Password" type="password" value={password} onChange={setPassword} placeholder="••••••••" />

        <Button
          colorScheme="blue"
          size="lg"
          w="100%"
          onClick={() => nav("/dashboard")}
          isDisabled={!email || !password}
        >
          Login
        </Button>

        <HStack justify="space-between">
          <Link as={RouterLink} to="/forgot-password" color="blue.200">
            Forgot password?
          </Link>
          <Text fontSize="sm" color="whiteAlpha.700">
            Demo → Dashboard
          </Text>
        </HStack>
      </VStack>
    </AuthLayout>
  );
}
