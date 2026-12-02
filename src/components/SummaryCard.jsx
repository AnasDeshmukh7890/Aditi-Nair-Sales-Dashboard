
import React, { useMemo, useState } from "react";
import styles from "./SummaryCard.module.css";

export default function SummaryCard({ title, value, description }) {
  return (
    <article className={styles.card}>
      <p className={styles.title}>{title}</p>
      <h2 className={styles.value}>{value}</h2>
      <p className={styles.description}>{description}</p>
    </article>
  );
}
