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
        <div
  style={{
    minHeight: "100vh",
    background: "#f1f5f9",
    fontFamily: "Arial, sans-serif",
    color: "#1e293b",
  }}
>
  {/* Sidebar */}
  <aside
    style={{
      position: "fixed",
      left: 0,
      top: 0,
      bottom: 0,
      width: "240px",
      background: "#0f172a",
      color: "#fff",
      padding: "25px 20px",
      boxSizing: "border-box",
    }}
  >
    <h2
      style={{
        margin: "0 0 40px",
        color: "#38bdf8",
        fontSize: "24px",
      }}
    >
      ✈️ TravelMate
    </h2>

    <div
      style={{
        padding: "12px 15px",
        background: "#1e293b",
        borderRadius: "8px",
        marginBottom: "10px",
        cursor: "pointer",
      }}
    >
      📊 Dashboard
    </div>

    <div
      style={{
        padding: "12px 15px",
        borderRadius: "8px",
        marginBottom: "10px",
        color: "#94a3b8",
        cursor: "pointer",
      }}
    >
      👥 Users
    </div>

    <div
      style={{
        padding: "12px 15px",
        borderRadius: "8px",
        marginBottom: "10px",
        color: "#94a3b8",
        cursor: "pointer",
      }}
    >
      🗺️ Trips
    </div>

    <div
      style={{
        padding: "12px 15px",
        borderRadius: "8px",
        marginBottom: "10px",
        color: "#94a3b8",
        cursor: "pointer",
      }}
    >
      🏨 Bookings
    </div>

    <div
      style={{
        padding: "12px 15px",
        borderRadius: "8px",
        color: "#94a3b8",
        cursor: "pointer",
      }}
    >
      ⚙️ Settings
    </div>

    <div
      style={{
        position: "absolute",
        bottom: "25px",
        left: "20px",
        right: "20px",
        padding: "12px",
        textAlign: "center",
        borderRadius: "8px",
        background: "#dc2626",
        cursor: "pointer",
      }}
    >

      
      <a href="/AdminLogin" style={{ color: "#fff", textDecoration: "none" }}>
        Logout
      </a>
    </div>
  </aside>

  {/* Main Content */}
  <main
    style={{
      marginLeft: "240px",
      padding: "30px",
    }}
  >
    {/* Header */}
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "30px",
      }}
    >
      <div>
        <h1
          style={{
            margin: 0,
            fontSize: "30px",
            color: "#0f172a",
          }}
        >
          Welcome Admin! 👋
        </h1>

        <p
          style={{
            marginTop: "8px",
            color: "#64748b",
          }}
        >
          Manage your travel management system.
        </p>
      </div>

      <div
        style={{
          background: "#fff",
          padding: "10px 18px",
          borderRadius: "10px",
          boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
        }}
      >
        👨‍💼 <strong>Administrator</strong>
      </div>
    </div>

    {/* Statistics */}
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        gap: "20px",
        marginBottom: "30px",
      }}
    >
      {/* Total Users */}
      <div
        style={{
          background: "#fff",
          padding: "25px",
          borderRadius: "12px",
          boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
        }}
      >
        <p style={{ color: "#64748b", margin: 0 }}>
          Total Users
        </p>

        <h2
          style={{
            fontSize: "30px",
            margin: "10px 0 0",
            color: "#0284c7",
          }}
        >
          {users.length}
        </h2>

        <span style={{ fontSize: "13px", color: "#22c55e" }}>
          ↑ Registered users
        </span>
      </div>

      {/* Admins */}
      <div
        style={{
          background: "#fff",
          padding: "25px",
          borderRadius: "12px",
          boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
        }}
      >
        <p style={{ color: "#64748b", margin: 0 }}>
          Administrators
        </p>

        <h2
          style={{
            fontSize: "30px",
            margin: "10px 0 0",
            color: "#7c3aed",
          }}
        >
          {users.filter((user) => user.role === "admin").length}
        </h2>

        <span style={{ fontSize: "13px", color: "#64748b" }}>
          System administrators
        </span>
      </div>

      {/* Normal Users */}
      <div
        style={{
          background: "#fff",
          padding: "25px",
          borderRadius: "12px",
          boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
        }}
      >
        <p style={{ color: "#64748b", margin: 0 }}>
          Travelers
        </p>

        <h2
          style={{
            fontSize: "30px",
            margin: "10px 0 0",
            color: "#16a34a",
          }}
        >
          {users.filter((user) => user.role !== "admin").length}
        </h2>

        <span style={{ fontSize: "13px", color: "#64748b" }}>
          Registered travelers
        </span>
      </div>

      {/* System Status */}
      <div
        style={{
          background: "#fff",
          padding: "25px",
          borderRadius: "12px",
          boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
        }}
      >
        <p style={{ color: "#64748b", margin: 0 }}>
          System Status
        </p>

        <h2
          style={{
            fontSize: "22px",
            margin: "15px 0 5px",
            color: "#16a34a",
          }}
        >
          ● Online
        </h2>

        <span style={{ fontSize: "13px", color: "#64748b" }}>
          All systems operational
        </span>
      </div>
    </div>

    {/* Users Section */}
    <div
      style={{
        background: "#fff",
        borderRadius: "12px",
        padding: "25px",
        boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
      }}
    >
      {/* Table Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "20px",
        }}
      >
        <div>
          <h2
            style={{
              margin: 0,
              color: "#0f172a",
            }}
          >
            All Users
          </h2>

          <p
            style={{
              margin: "5px 0 0",
              color: "#64748b",
              fontSize: "14px",
            }}
          >
            View all registered users and administrators.
          </p>
        </div>

        <button
          style={{
            background: "#0284c7",
            border: "none",
            color: "#fff",
            padding: "10px 18px",
            borderRadius: "8px",
            cursor: "pointer",
            fontWeight: "600",
          }}
        >
          + Add User
        </button>
      </div>

      {/* Table */}
      <div
        style={{
          overflowX: "auto",
        }}
      >
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            minWidth: "700px",
          }}
        >
          <thead>
            <tr
              style={{
                background: "#f8fafc",
                borderBottom: "1px solid #e2e8f0",
              }}
            >
              <th
                style={{
                  padding: "15px",
                  textAlign: "left",
                  color: "#64748b",
                  fontSize: "13px",
                }}
              >
                NAME
              </th>

              <th
                style={{
                  padding: "15px",
                  textAlign: "left",
                  color: "#64748b",
                  fontSize: "13px",
                }}
              >
                EMAIL
              </th>

              <th
                style={{
                  padding: "15px",
                  textAlign: "left",
                  color: "#64748b",
                  fontSize: "13px",
                }}
              >
                ROLE
              </th>

              <th
                style={{
                  padding: "15px",
                  textAlign: "left",
                  color: "#64748b",
                  fontSize: "13px",
                }}
              >
                CREATED AT
              </th>

              <th
                style={{
                  padding: "15px",
                  textAlign: "left",
                  color: "#64748b",
                  fontSize: "13px",
                }}
              >
                STATUS
              </th>
            </tr>
          </thead>

          <tbody>
            {users.map((user) => (
              <tr
                key={user.id}
                style={{
                  borderBottom: "1px solid #f1f5f9",
                }}
              >
                <td style={{ padding: "16px" }}>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                    }}
                  >
                    <div
                      style={{
                        width: "38px",
                        height: "38px",
                        borderRadius: "50%",
                        background: "#e0f2fe",
                        color: "#0284c7",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontWeight: "bold",
                      }}
                    >
                      {user.name?.charAt(0).toUpperCase()}
                    </div>

                    <strong>{user.name}</strong>
                  </div>
                </td>

                <td
                  style={{
                    padding: "16px",
                    color: "#64748b",
                  }}
                >
                  {user.email}
                </td>

                <td style={{ padding: "16px" }}>
                  <span
                    style={{
                      padding: "6px 12px",
                      borderRadius: "20px",
                      fontSize: "12px",
                      fontWeight: "600",
                      background:
                        user.role === "admin"
                          ? "#ede9fe"
                          : "#dcfce7",
                      color:
                        user.role === "admin"
                          ? "#7c3aed"
                          : "#15803d",
                    }}
                  >
                    {user.role}
                  </span>
                </td>

                <td
                  style={{
                    padding: "16px",
                    color: "#64748b",
                  }}
                >
                  {new Date(user.createdAt).toLocaleDateString()}
                </td>

                <td style={{ padding: "16px" }}>
                  <span
                    style={{
                      color: "#16a34a",
                      fontWeight: "600",
                      fontSize: "13px",
                    }}
                  >
                    ● Active
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </main>
</div>
    );
}
