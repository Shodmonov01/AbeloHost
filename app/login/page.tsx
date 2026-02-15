"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/authStore";
import { authApi } from "@/lib/api/auth";
import type { AuthUser } from "@/lib/api/types";
import styles from "./login.module.scss";

const MIN_LENGTH = 3;

export default function LoginPage() {
  const router = useRouter();
  const setAuth = useAuthStore((s) => s.setAuth);
  const [username, setUsername] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [error, setError] = React.useState<string | null>(null);
  const [loading, setLoading] = React.useState(false);

  const validate = React.useCallback(() => {
    if (!username.trim()) return "Username is required";
    if (username.trim().length < MIN_LENGTH)
      return `Username must be at least ${MIN_LENGTH} characters`;
    if (!password.trim()) return "Password is required";
    if (password.trim().length < MIN_LENGTH)
      return `Password must be at least ${MIN_LENGTH} characters`;
    return null;
  }, [username, password]);

  const handleSubmit = React.useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      const validationError = validate();
      if (validationError) {
        setError(validationError);
        return;
      }
      setError(null);
      setLoading(true);
      try {
        const res = await authApi.login({
          username: username.trim(),
          password: password.trim(),
        });
        const user: AuthUser = {
          id: res.id,
          username: res.username,
          email: res.email,
          firstName: res.firstName,
          lastName: res.lastName,
          gender: res.gender,
          image: res.image,
        };
        setAuth(user, res.accessToken);
        router.push("/");
      } catch (err: unknown) {
        const message =
          err && typeof err === "object" && "response" in err
            ? (err as { response?: { data?: { message?: string } } }).response?.data?.message
            : null;
        setError(message || "Invalid username or password. Please try again.");
      } finally {
        setLoading(false);
      }
    },
    [username, password, validate, setAuth, router]
  );

  return (
    <div className={styles.wrapper}>
      <form className={styles.form} onSubmit={handleSubmit}>
        <h1 className={styles.title}>Login</h1>
        {error && <div className={styles.error}>{error}</div>}
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className={styles.input}
          disabled={loading}
          autoComplete="username"
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className={styles.input}
          disabled={loading}
          autoComplete="current-password"
        />
        <button type="submit" className={styles.submit} disabled={loading}>
          {loading ? "Loading..." : "Login"}
        </button>
      </form>
    </div>
  );
}
