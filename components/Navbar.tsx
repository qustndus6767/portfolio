"use client";

import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* ================= NAVBAR ================= */}
      <nav
        className="
          fixed top-0 w-full text-white
          flex justify-between items-center
          px-4 sm:px-10
          py-4 sm:py-5
          backdrop-blur-md
          border-b border-gray-700
          z-[100]                 /* ✅ Navbar는 100 */
          bg-black/30
        "
      >
        {/* 로고 */}
        <div className="font-bold text-base sm:text-xl">
          SUYEON BEYUN
        </div>

        {/* PC 메뉴 */}
        <div className="hidden md:flex gap-6">
          <Link href="#home" className="uppercase hover:text-indigo-400 transition">
            Home
          </Link>
          <Link href="#about" className="uppercase hover:text-indigo-400 transition">
            About
          </Link>
          <Link href="#careers" className="uppercase hover:text-indigo-400 transition">
            Careers
          </Link>
        </div>

        {/* 햄버거 버튼 (모바일) */}
        <button
          onClick={() => setOpen(true)}
          className="md:hidden flex flex-col gap-1 cursor-pointer"
        >
          <span className="w-6 h-[2px] bg-white"></span>
          <span className="w-6 h-[2px] bg-white"></span>
          <span className="w-6 h-[2px] bg-white"></span>
        </button>
      </nav>

      {/* ================= 어둡게 + 블러 배경 ================= */}
      <div
        onClick={() => setOpen(false)}
        className={`
          fixed inset-0 
          bg-black/50 backdrop-blur-sm   /* ✅ 배경 블러 */
          z-[200]                       /* ✅ Navbar보다 위 */
          transition-opacity duration-300
          ${open ? "opacity-100 visible" : "opacity-0 invisible"}
        `}
      />

      {/* ================= 오른쪽 슬라이드 메뉴 ================= */}
      <div
        className={`
          fixed top-0 right-0 h-full w-[85%] max-w-xs
          bg-black text-white z-[300]   /* ✅ 제일 위 */
          flex flex-col items-start justify-start
          gap-8 pt-[70px] px-8
          transition-transform duration-300 ease-out
          ${open ? "translate-x-0" : "translate-x-full"}
        `}
      >
        {/* 닫기 버튼 */}
        <button
          onClick={() => setOpen(false)}
          className="absolute top-4 right-5 text-2xl cursor-pointer hover:text-indigo-400"
        >
          ✕
        </button>

        <Link
          href="#home"
          onClick={() => setOpen(false)}
          className="uppercase text-md hover:text-indigo-400 transition"
        >
          Home
        </Link>

        <Link
          href="#about"
          onClick={() => setOpen(false)}
          className="uppercase text-md hover:text-indigo-400 transition"
        >
          About
        </Link>

        <Link
          href="#careers"
          onClick={() => setOpen(false)}
          className="uppercase text-md hover:text-indigo-400 transition"
        >
          Careers
        </Link>
      </div>
    </>
  );
}
