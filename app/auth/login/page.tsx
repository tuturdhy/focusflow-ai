"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !password) {
      setError("All fields are required");
      return;
    }

    // Récupérez la liste des utilisateurs
    const usersJson = localStorage.getItem("focusflow_users");
    const users = usersJson ? JSON.parse(usersJson) : [];

    console.log("Users stored:", users);
    console.log("Looking for:", email, password);

    // Trouvez l'utilisateur
    const user = users.find((u: any) => u.email === email && u.password === password);

    if (!user) {
      setError("Account not found. Please register first.");
      return;
    }

    // Connectez l'utilisateur
    localStorage.setItem("focusflow_current_user", JSON.stringify(user));
    localStorage.setItem("focusflow_auth_token", "logged_in");
    router.push("/dashboard");
  };

  return (
    <main style={{ backgroundColor: "#F8FAFC", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ backgroundColor: "white", padding: "3rem", borderRadius: "0.5rem", border: "1px solid #E7EAF0", maxWidth: "400px", width: "100%" }}>
        <h1 style={{ fontSize: "2rem", fontWeight: "700", marginBottom: "2rem", color: "#172033" }}>Sign In</h1>
        
        {error && (
          <div style={{ backgroundColor: "#ffebee", color: "#c62828", padding: "1rem", borderRadius: "0.5rem", marginBottom: "1rem" }}>
            {error}
          </div>
        )}
        
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          <div>
            <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: "500", color: "#172033" }}>
              Email
            </label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{ 
                width: "100%", 
                padding: "0.75rem", 
                border: "1px solid #E7EAF0", 
                borderRadius: "0.5rem",
                fontSize: "1rem"
              }} 
              placeholder="you@example.com"
            />
          </div>
          
          <div>
            <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: "500", color: "#172033" }}>
              Password
            </label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{ 
                width: "100%", 
                padding: "0.75rem", 
                border: "1px solid #E7EAF0", 
                borderRadius: "0.5rem",
                fontSize: "1rem"
              }} 
              placeholder="••••••"
            />
          </div>
          
          <button type="submit" style={{ 
            backgroundColor: "#5B5CE2", 
            color: "white", 
            padding: "0.75rem", 
            borderRadius: "0.5rem",
            border: "none",
            fontWeight: "500",
            cursor: "pointer"
          }}>
            Sign In
          </button>
        </form>
        
        <p style={{ marginTop: "1.5rem", textAlign: "center", color: "#667085" }}>
          Don't have an account?{" "}
          <Link href="/auth/register" style={{ color: "#5B5CE2", textDecoration: "none", fontWeight: "500" }}>
            Register here
          </Link>
        </p>
        
        <Link href="/" style={{ display: "block", marginTop: "1rem", textAlign: "center", color: "#5B5CE2", textDecoration: "none" }}>
          Back to home
        </Link>
      </div>
    </main>
  );
}