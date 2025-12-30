import { Button, VStack, Link } from "@chakra-ui/react";
import { Link as RouterLink, useNavigate, useSearchParams } from "react-router-dom";
import { useEffect, useState } from "react";
import AuthLayout from "../components/layout/AuthLayout";
import LoadingBlock from "../components/ui/LoadingBlock";
import StatusAlert from "../components/ui/StatusAlert";
import { authApi } from "../api/auth";

export default function Verify() {
  const [params] = useSearchParams();
  const token = params.get("token");
  const nav = useNavigate();

  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function runVerify() {
    if (!token) {
      setError("Missing verification token in the URL.");
      return;
    }

    setError(null);
    setLoading(true);
    const res = await authApi.verify(token);
    setLoading(false);

    if (res.ok) {
      setDone(true);
      setTimeout(() => nav("/login", { replace: true }), 1200);
    } else {
      setError(res.error.message);
    }
  }

  useEffect(() => {
    runVerify();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  return (
    <AuthLayout title="Verify Account" subtitle="Confirm your email or phone number">
      <VStack spacing={4} align="stretch">
        {loading ? <LoadingBlock text="Verifying token…" /> : null}

        {done ? <StatusAlert status="success" title="Verified" description="Redirecting to login…" /> : null}

        {error ? <StatusAlert status="error" title="Verification failed" description={error} /> : null}

        {error ? (
          <Button variant="outline" onClick={runVerify}>
            Resend verification (retry)
          </Button>
        ) : null}

        <Link as={RouterLink} to="/login" color="blue.200">
          Back to login
        </Link>
      </VStack>
    </AuthLayout>
  );
}
