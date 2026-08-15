"use client";

import { useEffect, useState } from "react";

interface User {
    id: string;
    name: string;
    email: string;
    role: string;
    createdAt: string;
}

export default function AdminDashboard() {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchUsers = async () => {
            const token = localStorage.getItem("access_token");
            if (!token) {
                setError("Not authenticated");
                setLoading(false);
                return;
            }
            try {
                const response = await fetch("http://localhost:3000/users", {
                    method: "GET",
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": `Bearer ${token}`,
                    },
                });
                if (!response.ok) {
                    throw new Error("Failed to fetch users");
                }
                const data = await response.json();
                setUsers(data);
            } catch (err) {
                setError("Failed to fetch users");
            } finally {
                setLoading(false);
            }
        };
        fetchUsers();
    }, []);

    if (loading) {
        return <p>Loading...</p>;
    }
    if (error) {
        return <p>Error: {error}</p>;
    }

    return (
        <div>
            <h1>
                <center>Welcome Admin!</center>
            </h1>
            <p>
                Show ALL Users including admins.
            </p>
            <table>
                <thead>
                    <tr>
                        <th className="Name">Name</th>
                        <th className="Email">Email</th>
                        <th className="Role">Role</th>
                        <th className="CreatedAt">Created At</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map((user) => (
                        <tr key={user.id}>
                            <td className="Name">{user.name}</td>
                            <td className="Email">{user.email}</td>
                            <td className="Role">{user.role}</td>
                            <td className="CreatedAt">{user.createdAt}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
