import { Button, VStack, Link } from "@chakra-ui/react";
import { Link as RouterLink, useNavigate, useSearchParams } from "react-router-dom";
import { useMemo, useState } from "react";
import AuthLayout from "../components/layout/AuthLayout";
import FormField from "../components/ui/FormField";
import LoadingBlock from "../components/ui/LoadingBlock";
import StatusAlert from "../components/ui/StatusAlert";
import { authApi } from "../api/auth";

export default function ResetPassword() {
  const [params] = useSearchParams();
  const token = params.get("token");
  const nav = useNavigate();

  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");

  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const mismatch = useMemo(() => {
    if (!password || !confirm) return null;
    return password === confirm ? null : "Passwords do not match.";
  }, [password, confirm]);

  async function onSubmit() {
    if (!token) return;
    if (mismatch) return;

    setError(null);
    setLoading(true);

    const res = await authApi.resetPassword(token, password);

    setLoading(false);
    if (res.ok) {
      setDone(true);
      setTimeout(() => nav("/login", { replace: true }), 1200);
    } else {
      setError(res.error.message);
    }
  }

  if (!token) {
    return (
      <AuthLayout title="Reset Password" subtitle="Missing token">
        <VStack spacing={4} align="stretch">
          <StatusAlert status="error" title="Invalid link" description="Missing reset token in the URL." />
          <Link as={RouterLink} to="/login" color="blue.200">
            Back to login
          </Link>
        </VStack>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout title="Reset Password" subtitle="Choose a new password">
      <VStack spacing={4} align="stretch">
        {loading ? <LoadingBlock text="Updating password…" /> : null}

        {done ? (
          <StatusAlert status="success" title="Password updated" description="Redirecting to login…" />
        ) : (
          <>
            <FormField label="New password" type="password" value={password} onChange={setPassword} />
            <FormField label="Confirm password" type="password" value={confirm} onChange={setConfirm} error={mismatch} />

            <Button
              colorScheme="blue"
              size="lg"
              onClick={onSubmit}
              isLoading={loading}
              isDisabled={!password || !confirm || !!mismatch}
            >
              Reset password
            </Button>
          </>
        )}

        {error ? <StatusAlert status="error" title="Reset failed" description={error} /> : null}

        <Link as={RouterLink} to="/login" color="blue.200">
          Back to login
        </Link>
      </VStack>
    </AuthLayout>
  );
}
