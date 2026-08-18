"use client";
import styles from "./page.module.css";
import { useState, FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";





export default function CreateAccount() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(false);
    
    const handleCreateAccount = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError("");
        setLoading(true);
        setSuccess("");

        try{
            const response = await fetch("http://localhost:3000/auth/register", {
                method: "POST",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify({name, email, password}),
            });
            const data = await response.json();
            if(!response.ok){
                setError(data.message || "Account creation failed");
                return;
            }
            console.log("Account created successfully! Please login.");
            setSuccess("Account created successfully! Please login.");
        } finally {
            setLoading(false);
        }
    };

    return (
    <>
    <>
  <div
    style={{
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      padding: "20px",
      background: "linear-gradient(135deg, #667eea, #764ba2)",
    }}
  >
    <div
      style={{
        width: "100%",
        maxWidth: "420px",
        padding: "40px",
        background: "#fff",
        borderRadius: "20px",
        boxShadow: "0 20px 50px rgba(0, 0, 0, 0.2)",
      }}
    >
      {/* Header */}
      <div
        style={{
          textAlign: "center",
          marginBottom: "30px",
        }}
      >
        <div
          style={{
            width: "55px",
            height: "55px",
            margin: "0 auto 15px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: "50%",
            background: "#f0edff",
            fontSize: "25px",
          }}
        >
          ✨
        </div>

        <h1
          style={{
            margin: 0,
            fontSize: "30px",
            color: "#222",
          }}
        >
          Create Account
        </h1>

        <p
          style={{
            marginTop: "8px",
            color: "#777",
            fontSize: "14px",
          }}
        >
          Join us today and get started
        </p>
      </div>

      {/* Form */}
      <form
        onSubmit={handleCreateAccount}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "20px",
        }}
      >
        {/* Name */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "7px",
          }}
        >
          <label
            style={{
              fontSize: "14px",
              fontWeight: "600",
              color: "#333",
            }}
          >
            Name
          </label>

          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            style={{
              padding: "13px 15px",
              border: "1px solid #ddd",
              borderRadius: "10px",
              fontSize: "15px",
              outline: "none",
              boxSizing: "border-box",
              color: "#333",
              width: "100%",
            }}
          />
        </div>

        {/* Email */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "7px",
          }}
        >
          <label
            style={{
              fontSize: "14px",
              fontWeight: "600",
              color: "#333",
            }}
          >
            Email
          </label>

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={{
              padding: "13px 15px",
              border: "1px solid #ddd",
              borderRadius: "10px",
              fontSize: "15px",
              outline: "none",
              boxSizing: "border-box",
              color: "#333",
              width: "100%",
            }}
          />
        </div>

        {/* Password */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "7px",
          }}
        >
          <label
            style={{
              fontSize: "14px",
              fontWeight: "600",
              color: "#333",
            }}
          >
            Password
          </label>

          <input
            type="password"
            placeholder="Create a password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={{
              padding: "13px 15px",
              border: "1px solid #ddd",
              borderRadius: "10px",
              fontSize: "15px",
              outline: "none",
              boxSizing: "border-box",
              color: "#333",
              width: "100%",
            }}
          />
        </div>

        {/* Button */}
        <button
          type="submit"
          disabled={loading}
          style={{
            border: "none",
            padding: "14px",
            borderRadius: "10px",
            background: "linear-gradient(135deg, #667eea, #764ba2)",
            color: "#fff",
            fontSize: "16px",
            fontWeight: "600",
            cursor: loading ? "not-allowed" : "pointer",
            opacity: loading ? 0.7 : 1,
          }}
        >
          {loading ? "Creating..." : "Create Account"}
        </button>
      </form>

      {/* Messages */}
      {error && (
        <p
          style={{
            textAlign: "center",
            marginTop: "18px",
            color: "#e63946",
            fontSize: "14px",
          }}
        >
          {error}
        </p>
      )}

      {success && (
        <p
          style={{
            textAlign: "center",
            marginTop: "18px",
            color: "#2a9d8f",
            fontSize: "14px",
          }}
        >
          {success}
        </p>
      )}

      {/* Login */}
      <p
        style={{
          textAlign: "center",
          marginTop: "25px",
          color: "#777",
          fontSize: "14px",
        }}
      >
        Already have an account?{" "}
        <Link
          href="/UserLogin"
          style={{
            color: "#667eea",
            fontWeight: "600",
            textDecoration: "none",
          }}
        >
          Login
        </Link>
      </p>
    </div>
  </div>
</>
    </>
    );
}