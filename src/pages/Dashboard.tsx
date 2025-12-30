import { useEffect, useMemo, useState } from "react";
import {
  Box,
  Button,
  Grid,
  GridItem,
  HStack,
  Select,
  SimpleGrid,
  Stat,
  StatLabel,
  StatNumber,
  Text,
  VStack,
} from "@chakra-ui/react";
import PageShell from "../components/layout/PageShell";
import LoadingBlock from "../components/ui/LoadingBlock";
import StatusAlert from "../components/ui/StatusAlert";
import { getAnalytics, type AnalyticsResponse } from "../api/analytics";

type LoadState =
  | { kind: "idle" }
  | { kind: "loading" }
  | { kind: "error"; message: string }
  | { kind: "empty" }
  | { kind: "ready"; data: AnalyticsResponse };

export default function Dashboard() {
  const [time, setTime] = useState("7d");
  const [category, setCategory] = useState("all");
  const [status, setStatus] = useState("all");
  const [state, setState] = useState<LoadState>({ kind: "idle" });

  const params = useMemo(() => ({ time, category, status }), [time, category, status]);

  async function fetchData() {
    setState({ kind: "loading" });

    const res = await getAnalytics(params);

    if (!res.ok) {
      setState({ kind: "error", message: res.error.message });
      return;
    }

    const data = res.data;

    const hasKpis = Array.isArray((data as any)?.kpis) && (data as any).kpis.length > 0;
    const hasSeries = Array.isArray((data as any)?.series) && (data as any).series.length > 0;

    if (!hasKpis && !hasSeries) {
      setState({ kind: "empty" });
      return;
    }

    setState({ kind: "ready", data });
  }

  useEffect(() => {
    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [time, category, status]);

  const selectProps = {
    bg: "whit",
    borderColor: "blackAlpha.300",
    color: "blue.900",
    _hover: { borderColor: "blue.300" },
    _focus: { borderColor: "blue.300", boxShadow: "0 0 0 1px #63B3ED" },
  } as const;

  return (
    <PageShell title="Analytics Dashboard" description="Refetches on filter changes with defensive API handling.">
      <VStack align="stretch" spacing={6}>
        <Grid templateColumns={{ base: "1fr", md: "repeat(12, 1fr)" }} gap={3}>
          <GridItem colSpan={{ base: 12, md: 4 }}>
            <Select value={time} onChange={(e) => setTime(e.target.value)} {...selectProps}>
              <option value="24h">Last 24 hours</option>
              <option value="7d">Last 7 days</option>
              <option value="30d">Last 30 days</option>
            </Select>
          </GridItem>

          <GridItem colSpan={{ base: 12, md: 4 }}>
            <Select value={category} onChange={(e) => setCategory(e.target.value)} {...selectProps}>
              <option value="all">All categories</option>
              <option value="sales">Sales</option>
              <option value="marketing">Marketing</option>
              <option value="product">Product</option>
            </Select>
          </GridItem>

          <GridItem colSpan={{ base: 12, md: 4 }}>
            <Select value={status} onChange={(e) => setStatus(e.target.value)} {...selectProps}>
              <option value="all">All statuses</option>
              <option value="active">Active</option>
              <option value="paused">Paused</option>
              <option value="archived">Archived</option>
            </Select>
          </GridItem>
        </Grid>

        <HStack justify="space-between" wrap="wrap">
          <Text fontSize="sm" color="whiteAlpha.700">
            Loading / empty / error states included • Filters update query params
          </Text>
          <Button variant="outline" onClick={fetchData} borderColor="whiteAlpha.300">
            Refresh
          </Button>
        </HStack>

        {state.kind === "loading" ? <LoadingBlock text="Loading analytics…" /> : null}

        {state.kind === "error" ? <StatusAlert status="error" title="API Error" description={state.message} /> : null}

        {state.kind === "empty" ? (
          <StatusAlert status="info" title="No data" description="Try changing filters or check mock API response." />
        ) : null}

        {state.kind === "ready" ? (
          <>
            <SimpleGrid columns={{ base: 1, md: 3 }} spacing={4}>
              {(state.data.kpis ?? []).slice(0, 6).map((k, i) => (
                <Box
                  key={i}
                  bg="whiteAlpha.100"
                  border="1px solid"
                  borderColor="whiteAlpha.200"
                  rounded="xl"
                  p={4}
                >
                  <Stat>
                    <StatLabel color="whiteAlpha.700">{k.label ?? `KPI ${i + 1}`}</StatLabel>
                    <StatNumber>{(k.value ?? "—") as any}</StatNumber>
                  </Stat>
                </Box>
              ))}
            </SimpleGrid>

            <Box
              mt={2}
              bg="whiteAlpha.100"
              border="1px solid"
              borderColor="whiteAlpha.200"
              rounded="xl"
              p={4}
            >
              <Text fontWeight="semibold" mb={3}>
                Series (simple list)
              </Text>

              <VStack align="stretch" spacing={2}>
                {(state.data.series ?? []).slice(0, 8).map((s, i) => (
                  <HStack key={i} justify="space-between">
                    <Text color="whiteAlpha.800">{s.label ?? `Item ${i + 1}`}</Text>
                    <Text fontWeight="bold">{s.value ?? 0}</Text>
                  </HStack>
                ))}
                {(state.data.series ?? []).length === 0 ? <Text color="whiteAlpha.700">No series data.</Text> : null}
              </VStack>
            </Box>
          </>
        ) : null}
      </VStack>
    </PageShell>
  );
}
