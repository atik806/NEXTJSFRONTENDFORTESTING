
"use client";
export default function Loading() {
    return (
        <div
            style={{
                minHeight: "100vh",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                background: "linear-gradient(135deg, #667eea, #764ba2)",
            }}
        >
            <div
                style={{
                    width: "80px",
                    height: "80px",     
                border: "8px solid #f3f3f3",
                borderTop: "8px solid #0284c7",
                borderRadius: "50%",
                animation: "spin 1s linear infinite",
                }}
            />
            <style jsx>{`
                @keyframes spin {
                    0% { transform: rotate(0deg); }
                    100% { transform: rotate(360deg); }
                }
            `}</style>
        </div>
    );
}