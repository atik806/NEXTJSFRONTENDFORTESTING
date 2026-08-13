"use client";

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
            <div><center>Create your account here</center></div>
            <h1>Create Account</h1>
            <form onSubmit={handleCreateAccount}>
                <input type="text" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
                <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
                <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
                <button type="submit" disabled={loading}>{loading ? "Creating..." : "Create Account"}</button>
            </form>
            {error && <p style={{ color: "red" }}>{error}</p>}
            {success && <p style={{ color: "green" }}>{success}</p>}
            <p>Already have an account? <Link href="/Login">Login</Link></p>
        </>
    );
}