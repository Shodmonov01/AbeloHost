"use client";

import React from "react";
import Link from "next/link";
import { useAuthStore } from "@/store/authStore";
import { useCartStore } from "@/store/cartStore";
import styles from "./Header.module.scss";

export const Header: React.FC = () => {
  const { user, isAuthenticated, logout } = useAuthStore();
  const cartCount = useCartStore((s) =>
    s.items.reduce((sum, i) => sum + i.quantity, 0)
  );

  const handleLogout = React.useCallback(() => {
    logout();
  }, [logout]);

  return (
    <header className={styles.header}>
      <div className={styles.topBar}>
        <div className={styles.topBarLeft}>
          <span className={styles.topBarItem}>+021-95-51-84</span>
          <span className={styles.topBarItem}>shop@abelohost.com</span>
          <span className={styles.topBarItem}>1734 Stonecoal Road</span>
        </div>
        <div className={styles.topBarRight}>
          {isAuthenticated() && user ? (
            <>
              {cartCount > 0 && (
                <span className={styles.cartBadge}>Cart: {cartCount}</span>
              )}
              <span className={styles.userName}>
                {user.firstName} {user.lastName}
              </span>
              <button type="button" className={styles.logoutBtn} onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            <Link href="/login" className={styles.loginLink}>
              Login
            </Link>
          )}
        </div>
      </div>
      <div className={styles.mainHeader}>
        <Link href="/" className={styles.logo}>
          Abelohost Shop<span className={styles.logoDot}>.</span>
        </Link>
        <div className={styles.banner}>600 x 70</div>
      </div>
      <nav className={styles.nav}>
        <Link href="/">Home</Link>
        <Link href="/">Hot Deals</Link>
        <Link href="/">Categories</Link>
        <Link href="/">Laptops</Link>
        <Link href="/">Smartphones</Link>
        <Link href="/">Cameras</Link>
        <Link href="/">Accessories</Link>
      </nav>
    </header>
  );
};
