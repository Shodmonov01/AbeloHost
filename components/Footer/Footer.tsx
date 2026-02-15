"use client";

import React from "react";
import { useAuthStore } from "@/store/authStore";
import styles from "./Footer.module.scss";

export const Footer: React.FC = () => {
  const { user, isAuthenticated } = useAuthStore();
  const year = React.useMemo(() => new Date().getFullYear(), []);

  return (
    <footer className={styles.footer}>
      <span>© {year}</span>
      {isAuthenticated() && user && (
        <span className={styles.loggedAs}>Logged as {user.email}</span>
      )}
    </footer>
  );
};
