"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [bikerPosition, setBikerPosition] = useState(-150);
  const [bikerSpeed, setBikerSpeed] = useState(1);
  const [showMessage, setShowMessage] = useState(false);
  const [messageText, setMessageText] = useState("");
  const [isHonking, setIsHonking] = useState(false);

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

  // Animation xe máy chạy
  useEffect(() => {
    const interval = setInterval(() => {
      setBikerPosition((prev) => {
        if (prev > window.innerWidth) {
          return -150;
        }
        return prev + bikerSpeed;
      });
    }, 20);
    return () => clearInterval(interval);
  }, [bikerSpeed]);

  // Tự động nói chuyện random
  useEffect(() => {
    const messages = [
       "Đừng nói là không có ai hiểu mình. Ít nhất cũng có một người luôn nhìn thấu mình mà! Đó là bà chủ nhà trọ tui! 🏠",
      "Đường tình tôi thua , đường đua tôi chấp nè! 🏍️",
      "Cuộc đời này ngắn lắm, nhưng cái nghèo thì dài lê thê. 💸",
      "Biển Đà Nẵng đẹp lắm! 🌊",
      "Bấm còi cho vui! 📯",
      "Không OT ,sếp không nể! 💼",
      "Ái Ái Ái!, I love you ❤️",
      "Mấy người ế hay rảnh lắm ? 🤔",
    ];
    const randomTalk = setInterval(() => {
      const randomMessage = messages[Math.floor(Math.random() * messages.length)];
      setMessageText(randomMessage);
      setShowMessage(true);
      
      // Hiện trong 3 giây rồi ẩn
      setTimeout(() => {
        setShowMessage(false);
      }, 3000);
    }, 7000); // Nói mỗi 8 giây

    return () => clearInterval(randomTalk);
  }, []);

  // Xử lý tương tác với biker khi click
  const handleBikerClick = () => {
    const messages = [
      "Ê! Đừng chọc tôi nữa! 😆",
      "Bạn click làm gì vậy? 🤔",
      "Tôi đang bận lắm! 🏃",
      "Để tôi dừng nghỉ chút! 😴"
    ];
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    setMessageText(randomMessage);
    setShowMessage(true);
    
    // Xe dừng lại 3 giây
    setBikerSpeed(0);
    setTimeout(() => {
      setBikerSpeed(1);
    }, 3000);
  };

  const handleHonk = () => {
    setIsHonking(true);
    setBikerSpeed(3); // Tăng tốc khi bấm còi
    setTimeout(() => {
      setIsHonking(false);
      setBikerSpeed(1);
    }, 1000);
  };

  return (
    <div
      className="flex items-center justify-center min-h-screen p-4 bg-cover bg-center"
      style={{
        backgroundImage: "url('cầu rồng nét.jpg')",
      }}
    >
      <div className="backdrop-blur-xl bg-white/10 border border-white/20 shadow-2xl rounded-2xl p-8 w-full max-w-md">
        <h1 className="text-3xl font-bold text-center text-white mb-6 drop-shadow-lg">
          Đăng nhập 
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

        {/* Phần đăng ký */}
        <div className="mt-6 text-center">
          <p className="text-white/80 text-sm mb-3">
            Chưa có tài khoản?
          </p>
          <button
            onClick={() => router.push("/register")}
            className="w-full bg-green-600/90 hover:bg-green-700/90 hover:scale-105 border border-green-500/50 text-white font-semibold rounded-lg p-4 shadow-lg transition-all duration-300"
          >
            Đăng ký
          </button>
        </div>
      </div>

      {/* Nhân vật lái xe máy */}
      <div 
        className="fixed bottom-4 cursor-pointer transition-transform hover:scale-110"
        style={{ left: `${bikerPosition}px` }}
        onClick={handleBikerClick}
      >
        {/* Bubble chat */}
        {showMessage && (
          <div className="absolute -top-20 left-1/2 transform -translate-x-1/2 bg-white/90 backdrop-blur-sm rounded-2xl px-4 py-2 shadow-lg whitespace-nowrap animate-bounce">
            <p className="text-gray-800 font-medium">{messageText}</p>
            <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-white/90 rotate-45"></div>
          </div>
        )}

        {/* Người lái xe máy */}
        <div className="relative">
          <img 
            src="dulich.png" 
            alt="Delivery Biker"
            className={`w-32 h-32 object-contain drop-shadow-lg ${isHonking ? 'animate-pulse' : ''}`}
          />
          
          {/* Hiệu ứng khói */}
          {bikerSpeed > 1 && (
            <>
              <div className="absolute left-0 top-12 text-3xl opacity-60 animate-ping">💨</div>
              <div className="absolute -left-4 top-16 text-2xl opacity-40 animate-pulse">💨</div>
            </>
          )}
        </div>
      </div>

      {/* Nút bấm còi */}
      <button
        onClick={handleHonk}
        className="fixed bottom-4 right-4 bg-yellow-500/90 hover:bg-yellow-600/90 text-white font-bold rounded-full w-16 h-16 shadow-lg transition-all hover:scale-110 flex items-center justify-center text-2xl"
        title="Bấm còi!"
      >
        📯
      </button>
    </div>
  );
}