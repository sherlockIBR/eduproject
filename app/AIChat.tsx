

"use client";
import { useState } from "react";

export default function AIChat() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-yellow-400 rounded-full z-50 flex items-center justify-center shadow-lg hover:scale-110 transition"
      >
        <img src="/logo.png" alt="AI" className="w-8 h-8 object-contain" />
      </button>

      {open && (
        <div className="fixed bottom-24 right-6 w-[350px] h-[500px] bg-[#0b1020] text-white p-4 rounded-2xl border border-[#27345f] z-50">
          EduGlobal AI 🚀
        </div>
      )}
    </>
  );
}