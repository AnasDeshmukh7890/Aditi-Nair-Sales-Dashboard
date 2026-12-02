
import React, { useMemo, useState } from "react";
import styles from "./TransactionTable.module.css";

function formatDate(date) {
  return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function formatAmount(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export default function TransactionTable({ transactions }) {
  if (transactions.length === 0) {
    return (
      <div className={styles.empty}>
        No matching transactions
      </div>
    );
  }

  return (
    <div className={styles.tableWrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th scope="col">Transaction</th>
            <th scope="col">Date</th>
            <th scope="col">Product</th>
            <th scope="col">Amount</th>
            <th scope="col">Status</th>
          </tr>
        </thead>

        <tbody>
          {transactions.map((transaction) => (
            <tr key={transaction.id}>
              <td data-label="Transaction">
                <span className={styles.transactionId}>
                  {transaction.id}
                </span>
              </td>

              <td data-label="Date">
                {formatDate(transaction.date)}
              </td>

              <td data-label="Product">
                <div className={styles.product}>
                  {transaction.product}
                  <span>Qty: {transaction.quantity}</span>
                </div>
              </td>

              <td data-label="Amount" className={styles.amount}>
                {formatAmount(transaction.amount)}
              </td>

              <td data-label="Status">
                <span
                  className={`${styles.status} ${
                    styles[transaction.status.toLowerCase()]
                  }`}
                >
                  {transaction.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
