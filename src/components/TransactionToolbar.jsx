
import React, { useMemo, useState } from "react";
import styles from "./TransactionToolbar.module.css";

export default function TransactionToolbar({
  search,
  setSearch,
  status,
  setStatus,
  sort,
  setSort,
}) {
  return (
    <div className={styles.toolbar}>
      <input
        type="search"
        aria-label="Search ID or product"
        placeholder="Search ID or product"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        className={styles.search}
      />

      <select
        aria-label="Filter by transaction status"
        value={status}
        onChange={(event) => setStatus(event.target.value)}
        className={styles.select}
      >
        <option value="All">All statuses</option>
        <option value="Paid">Paid</option>
        <option value="Pending">Pending</option>
        <option value="Refunded">Refunded</option>
      </select>

      <select
        aria-label="Sort transactions by date"
        value={sort}
        onChange={(event) => setSort(event.target.value)}
        className={styles.select}
      >
        <option value="newest">Newest first</option>
        <option value="oldest">Oldest first</option>
      </select>
    </div>
  );
}
