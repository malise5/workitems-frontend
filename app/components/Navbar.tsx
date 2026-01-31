"use client";

import Link from "next/link";
import { getToken, removeToken } from "../lib/auth";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Navbar() {
  const [loggedIn, setLoggedIn] = useState(() => !!getToken());
  const router = useRouter();

  function logout() {
    removeToken();
    setLoggedIn(false);
    router.push("/login");
  }

  return (
    <nav className="p-4 border-b flex justify-between">
      <Link href="/" className="font-bold">
        FlowForge
      </Link>

      <div className="flex gap-4">
        {!loggedIn ? (
          <>
            <Link href="/login">Login</Link>
            <Link href="/register">Register</Link>
          </>
        ) : (
          <button onClick={logout}>Logout</button>
        )}
      </div>
    </nav>
  );
}
