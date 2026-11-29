"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });

    if (res.ok) {
      router.push("/");
      router.refresh();
    } else {
      setError(true);
      setPassword("");
    }
  }

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#121925",
      }}
    >
      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 20,
          padding: 40,
        }}
      >
        <img
          src="/images/logo_white.png"
          alt="1040 Film Hub"
          style={{ height: 48, marginBottom: 12 }}
        />
        <p style={{ color: "rgba(255,255,255,0.6)", fontSize: 14 }}>
          Enter the password to access the site
        </p>
        <input
          type="password"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            setError(false);
          }}
          placeholder="Password"
          autoFocus
          style={{
            padding: "12px 20px",
            borderRadius: 8,
            border: error ? "1px solid #ef4444" : "1px solid rgba(255,255,255,0.2)",
            background: "rgba(255,255,255,0.08)",
            color: "#fff",
            fontSize: 16,
            width: 280,
            outline: "none",
          }}
        />
        {error && (
          <p style={{ color: "#ef4444", fontSize: 13, margin: 0 }}>
            Incorrect password
          </p>
        )}
        <button
          type="submit"
          style={{
            padding: "12px 32px",
            borderRadius: 999,
            border: "none",
            background: "#d97706",
            color: "#fff",
            fontSize: 15,
            fontWeight: 600,
            cursor: "pointer",
            width: 280,
          }}
        >
          Enter
        </button>
      </form>
    </div>
  );
}
