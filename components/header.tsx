"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { MapPin } from "lucide-react";
import { useRouter } from "next/navigation";

export function Header() {
  const router = useRouter();
  const [logged, setLogged] = useState(false);

  // Kiểm tra cookie khi load trang
  useEffect(() => {
    const hasLogin = document.cookie.includes("user=logged");
    setLogged(hasLogin);
  }, []);

  function handleLogout() {
    // Xóa cookie
    document.cookie = "user=; path=/; max-age=0";
    setLogged(false);
    router.push("/login");
  }

  return (
    <header className="sticky top-0 z-50 bg-card/95 backdrop-blur-sm border-b border-border">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
            <MapPin className="w-5 h-5 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-foreground">DanaLocal</h1>
            <p className="text-xs text-muted-foreground">Khám phá Đà Nẵng</p>
          </div>
        </Link>

        {/* Nút Login / Logout */}
        <div>
          {!logged ? (
            <Link
              href="/login"
              className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium"
            >
              Đăng nhập
            </Link>
          ) : (
            <button
              onClick={handleLogout}
              className="px-4 py-2 rounded-lg bg-red-600 text-white text-sm font-medium"
            >
              Đăng xuất
            </button>
          )}
        </div>

      </div>
    </header>
  );
}
