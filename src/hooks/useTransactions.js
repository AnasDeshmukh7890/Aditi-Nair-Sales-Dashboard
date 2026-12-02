
import { useCallback, useEffect, useState } from "react";
import { fetchTransactions } from "../services/transactionsApi";

export default function useTransactions() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadTransactions = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const data = await fetchTransactions();
      setTransactions(data);
    } catch (err) {
      setError("Unable to load transactions");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTransactions();
  }, [loadTransactions]);

  return {
    transactions,
    loading,
    error,
    retry: loadTransactions,
  };
}
