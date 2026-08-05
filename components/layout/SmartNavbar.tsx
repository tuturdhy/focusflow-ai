"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";

export default function SmartNavbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState("");
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("focusflow_auth_token");
    const currentUserJson = localStorage.getItem("focusflow_current_user");
    
    console.log("SmartNavbar - Token:", token);
    console.log("SmartNavbar - CurrentUser:", currentUserJson);
    
    if (token && currentUserJson) {
      setIsLoggedIn(true);
      try {
        const userData = JSON.parse(currentUserJson);
        setUserName(userData.name || "Student");
      } catch (e) {
        console.error("Error parsing user:", e);
      }
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("focusflow_auth_token");
    localStorage.removeItem("focusflow_current_user");
    setIsLoggedIn(false);
    router.push("/");
  };

  return (
    <nav style={{ 
      backgroundColor: "white", 
      padding: "1rem 2rem",
      borderBottom: "1px solid #E7EAF0",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center"
    }}>
      <Link href="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: "0.5rem" }}>
        <div style={{
          width: "2rem",
          height: "2rem",
          borderRadius: "0.5rem",
          backgroundColor: "#5B5CE2",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "white",
          fontWeight: "bold",
          fontSize: "0.9rem"
        }}>
          FF
        </div>
        <span style={{ fontSize: "1.3rem", fontWeight: "700", color: "#172033" }}>
          FocusFlow
        </span>
      </Link>

      <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
        {!isLoggedIn ? (
          <>
            <Link href="/" style={{ color: "#667085", textDecoration: "none" }}>
              Home
            </Link>
            <Link href="/auth/login" style={{ color: "#5B5CE2", textDecoration: "none" }}>
              Sign In
            </Link>
            <Link href="/auth/register" style={{ 
              backgroundColor: "#5B5CE2",
              color: "white",
              padding: "0.5rem 1rem",
              borderRadius: "0.5rem",
              textDecoration: "none"
            }}>
              Get Started
            </Link>
          </>
        ) : (
          <>
            <span style={{ color: "#172033", fontWeight: "500" }}>
              Welcome, {userName}!
            </span>
            <button 
              onClick={handleLogout}
              style={{ 
                backgroundColor: "#E76F78",
                color: "white",
                padding: "0.5rem 1rem",
                borderRadius: "0.5rem",
                border: "none",
                cursor: "pointer",
                fontWeight: "500"
              }}>
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}