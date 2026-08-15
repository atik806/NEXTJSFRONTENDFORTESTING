"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import Link from "next/link";


export default function LandingPage() {
    return (
        <div>
        <h1>Welcome to the Landing Page</h1>
        <p>This is the landing page of the application.</p>

        <Link href="/UserLogin">Go to Login Page</Link>
        </div>
    );
}