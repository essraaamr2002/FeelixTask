import { apiRequest } from "./client";

export type AnalyticsResponse = {
  kpis?: Array<{ label?: string; value?: number | string }>;
  series?: Array<{ label?: string; value?: number }>;
};

export function getAnalytics(params: { time: string; category: string; status: string }) {
  const qs = new URLSearchParams();
  if (params.time) qs.set("time", params.time);
  if (params.category) qs.set("category", params.category);
  if (params.status) qs.set("status", params.status);

  const q = qs.toString();
  return apiRequest<AnalyticsResponse>(`/api/analytics${q ? `?${q}` : ""}`);
}
