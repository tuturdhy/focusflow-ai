"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name || !email || !password) {
      setError("All fields are required");
      return;
    }

    if (password.length < 8) {
      setError("Password must be at least 8 characters");
      return;
    }

    // Récupérez la liste des utilisateurs existants
    const usersJson = localStorage.getItem("focusflow_users");
    const users = usersJson ? JSON.parse(usersJson) : [];

    // Vérifiez que l'email n'existe pas
    if (users.find((u: any) => u.email === email)) {
      setError("This email is already registered");
      return;
    }

    // Ajoutez le nouvel utilisateur
    const newUser = { 
      id: Date.now(), 
      name, 
      email, 
      password 
    };
    users.push(newUser);
    localStorage.setItem("focusflow_users", JSON.stringify(users));
    localStorage.setItem("focusflow_current_user", JSON.stringify(newUser));
    localStorage.setItem("focusflow_auth_token", "logged_in");

    router.push("/dashboard");
  };

  return (
    <main style={{ backgroundColor: "#F8FAFC", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ backgroundColor: "white", padding: "3rem", borderRadius: "0.5rem", border: "1px solid #E7EAF0", maxWidth: "400px", width: "100%" }}>
        <h1 style={{ fontSize: "2rem", fontWeight: "700", marginBottom: "2rem", color: "#172033" }}>Create Account</h1>
        
        {error && (
          <div style={{ backgroundColor: "#ffebee", color: "#c62828", padding: "1rem", borderRadius: "0.5rem", marginBottom: "1rem" }}>
            {error}
          </div>
        )}
        
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          <div>
            <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: "500", color: "#172033" }}>
              Name
            </label>
            <input 
              type="text" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              style={{ 
                width: "100%", 
                padding: "0.75rem", 
                border: "1px solid #E7EAF0", 
                borderRadius: "0.5rem",
                fontSize: "1rem"
              }} 
              placeholder="Your name"
            />
          </div>
          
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
              Password (min 8 characters)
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
            Create Account
          </button>
        </form>
        
        <p style={{ marginTop: "1.5rem", textAlign: "center", color: "#667085" }}>
          Already have an account?{" "}
          <Link href="/auth/login" style={{ color: "#5B5CE2", textDecoration: "none", fontWeight: "500" }}>
            Sign in here
          </Link>
        </p>
        
        <Link href="/" style={{ display: "block", marginTop: "1rem", textAlign: "center", color: "#5B5CE2", textDecoration: "none" }}>
          Back to home
        </Link>
      </div>
    </main>
  );
}