import { Button, VStack, Link } from "@chakra-ui/react";
import { Link as RouterLink } from "react-router-dom";
import { useState } from "react";
import AuthLayout from "../components/layout/AuthLayout";
import FormField from "../components/ui/FormField";
import LoadingBlock from "../components/ui/LoadingBlock";
import StatusAlert from "../components/ui/StatusAlert";
import { authApi } from "../api/auth";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit() {
    setError(null);
    setLoading(true);
    const res = await authApi.forgotPassword(email);
    setLoading(false);

    if (res.ok) setDone(true);
    else setError(res.error.message);
  }

  return (
    <AuthLayout title="Forgot Password" subtitle="Request a reset link">
      <VStack spacing={4} align="stretch">
        {loading ? <LoadingBlock text="Sending reset email…" /> : null}

        {done ? (
          <StatusAlert status="success" title="Email sent" description="Please check your email to reset your password." />
        ) : (
          <>
            <FormField label="Email" type="email" value={email} onChange={setEmail} placeholder="you@example.com" />
            <Button colorScheme="blue" size="lg" onClick={onSubmit} isLoading={loading} isDisabled={!email}>
              Send reset link
            </Button>
          </>
        )}

        {error ? <StatusAlert status="error" title="Request failed" description={error} /> : null}

        <Link as={RouterLink} to="/login" color="blue.200">
          Back to login
        </Link>
      </VStack>
    </AuthLayout>
  );
}
