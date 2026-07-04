import { useState, useEffect } from "react";
import { getSummary } from "../../api/dashboard";

interface summaryResponse {
  income: number | string;
  expense: number | string;
  net_balance: number | string;
}
export default function DashboardPage() {
  const [summary, setSummary] = useState<summaryResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchSummary = async () => {
      setLoading(true);
      const data = await getSummary();
      setSummary(data);
      setLoading(false);
    };
    fetchSummary();
  }, []);

  if (loading) {
    return <p>Loading...</p>;
  }

  return (
    <>
      <p>Income: {summary?.income}</p>
      <p>Expense: {summary?.expense}</p>
      <p>Net Balance: {summary?.net_balance}</p>
    </>
  );
}
