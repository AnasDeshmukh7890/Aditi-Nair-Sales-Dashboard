
import React, { useMemo, useState } from "react";

import Header from "./components/Header";
import SummaryCard from "./components/SummaryCard";
import TransactionToolbar from "./components/TransactionToolbar";
import TransactionTable from "./components/TransactionTable";
import useTransactions from "./hooks/useTransactions";

import styles from "./App.module.css";

export default function App() {
  const { transactions, loading, error, retry } = useTransactions();

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [sort, setSort] = useState("newest");

  // Metrics always use the complete API dataset.
  const metrics = useMemo(() => {
    const paidTransactions = transactions.filter(
      (item) => item.status === "Paid"
    );

    const pendingTransactions = transactions.filter(
      (item) => item.status === "Pending"
    );

    const paidRevenue = paidTransactions.reduce(
      (total, item) => total + item.amount,
      0
    );

    return [
      {
        title: "Paid revenue",
        value: new Intl.NumberFormat("en-IN", {
          style: "currency",
          currency: "INR",
          maximumFractionDigits: 0,
        }).format(paidRevenue),
        description: "Revenue from paid transactions",
      },
      {
        title: "Transactions",
        value: transactions.length,
        description: "All transactions",
      },
      {
        title: "Paid orders",
        value: paidTransactions.length,
        description: "Successfully paid orders",
      },
      {
        title: "Pending orders",
        value: pendingTransactions.length,
        description: "Awaiting payment",
      },
    ];
  }, [transactions]);

  // Search, status filter and sorting are derived from API data.
  const filteredTransactions = useMemo(() => {
    const searchText = search.trim().toLowerCase();

    return transactions
      .filter((item) => {
        const matchesSearch =
          item.id.toLowerCase().includes(searchText) ||
          item.product.toLowerCase().includes(searchText);

        const matchesStatus =
          status === "All" || item.status === status;

        return matchesSearch && matchesStatus;
      })
      .sort((a, b) => {
        const dateDifference = a.date.localeCompare(b.date);

        if (dateDifference !== 0) {
          return sort === "newest"
            ? -dateDifference
            : dateDifference;
        }

        return a.id.localeCompare(b.id);
      });
  }, [transactions, search, status, sort]);

  return (
    <div className={styles.app}>
      <Header />

      <main className={styles.main}>
        <section className={styles.heading}>
          <div>
            <h1>Sales overview</h1>
            <p>November 2026 • All transactions</p>
          </div>
        </section>

        <section
          className={styles.summaryGrid}
          aria-label="Sales summary"
        >
          {metrics.map((metric) => (
            <SummaryCard
              key={metric.title}
              title={metric.title}
              value={metric.value}
              description={metric.description}
            />
          ))}
        </section>

        <section className={styles.transactionPanel}>
          <div className={styles.panelHeader}>
            <div>
              <h2>Transaction log</h2>
              <p>
                Showing {filteredTransactions.length} of{" "}
                {transactions.length} transactions
              </p>
            </div>
          </div>

          <TransactionToolbar
            search={search}
            setSearch={setSearch}
            status={status}
            setStatus={setStatus}
            sort={sort}
            setSort={setSort}
          />

          {loading ? (
            <div className={styles.message} role="status">
              Loading transactions
            </div>
          ) : error ? (
            <div className={styles.error} role="alert">
              <p>Unable to load transactions</p>
              <button onClick={retry} type="button">
                Retry
              </button>
            </div>
          ) : (
            <TransactionTable
              transactions={filteredTransactions}
            />
          )}
        </section>

        <footer className={styles.footer}>
          Aditi Nair | Sales Workspace
        </footer>
      </main>
    </div>
  );
}
