
import React, { useMemo, useState } from "react";
import styles from "./Header.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.brand}>
        <img
          src={`${import.meta.env.BASE_URL}logo.svg`}
          alt="Aditi Sales logo"
          className={styles.logo}
        />

        <span className={styles.brandName}>
          Aditi Nair <span>| Sales</span>
        </span>
      </div>
    </header>
  );
}
