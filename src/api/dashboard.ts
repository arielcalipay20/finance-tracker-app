import api from "./axios";

interface SummaryResponse {
  income: number | string;
  expense: number | string;
  net_balance: number | string;
}

export const getSummary = async () => {
  const response = await api.get<SummaryResponse>("/dashboard/summary");
  return response.data;
};
