"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();

    if (email === "test@gmail.com" && password === "123456") {
      // Thêm Secure cho production (HTTPS)
      const isProduction = window.location.protocol === "https:";
      const secureFlag = isProduction ? "; Secure" : "";
      
      document.cookie = `user=logged; path=/; max-age=86400; SameSite=Lax${secureFlag}`;
      router.push("/");
    } else {
      alert("Sai email hoặc mật khẩu");
    }
  }

  return (
    <div
      className="flex items-center justify-center min-h-screen p-4 bg-cover bg-center"
      style={{
        backgroundImage: "url('cầu rồng nét.jpg')",
      }}
    >
      <div className="backdrop-blur-xl bg-white/10 border border-white/20 shadow-2xl rounded-2xl p-8 w-full max-w-md">
        <h1 className="text-3xl font-bold text-center text-white mb-6 drop-shadow-lg">
          Đăng nhập Nào
        </h1>

        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <input
            type="email"
            placeholder="Email"
            className="w-full p-4 rounded-lg bg-white/10 border border-white/30 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50 transition-all"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Mật khẩu"
            className="w-full p-4 rounded-lg bg-white/10 border border-white/30 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50 transition-all"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            type="submit"
            className="bg-blue-600/90 hover:bg-blue-700/90 text-white font-semibold rounded-lg p-4 mt-2 shadow-lg transition-all"
          >
            Đăng nhập
          </button>
        </form>
      </div>
    </div>
  );
}