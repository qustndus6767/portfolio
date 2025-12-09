"use client";

import { useState } from "react";

type Props = {
  company: string;
  role: string;
  period: string;
  website: string;
  description: string;
  skills: string[];
  logo?: string;        // ✅ 추가
  location?: string;   // ✅ 추가
  children: React.ReactNode;
};


export default function ExperienceItem({
  role,
  company,
  period,
  website,
  description,
  skills = [],
  children,
}: Props) {
  const [open, setOpen] = useState(true);

  return (
    <div className="w-full max-w-3xl mx-auto mb-5 sm:mb-6">
      
      {/* ================= Header ================= */}
      <button
        onClick={() => setOpen(!open)}
        className="
          w-full
          flex flex-col sm:flex-row          /* ✅ 모바일=세로, PC=가로 */
          items-start sm:items-center
          justify-between
          gap-2 sm:gap-0
          bg-[#e6efff] text-black
          px-4 py-3
          sm:px-6 sm:py-4
          rounded-lg
        "
      >
        {/* ✅ 회사명 + 직무 */}
        <div className="text-base sm:text-xl font-bold leading-tight">
          {company}
        
        </div>

        {/* ✅ 기간 (모바일 뱃지화) */}
        <span
          className="
            text-xs sm:text-[17px]
            font-medium
            text-gray-700
            rounded-full
            whitespace-nowrap
          "
        >
          {period}
        </span>
      </button>

      {/* ================= Body ================= */}
      <div
        className={`
          text-gray-200
          p-4 sm:p-6
          rounded-lg
          mt-2
          border border-blue-700/40
          ${open ? "block" : "hidden"}
        `}
      >
        {/* ✅ 설명 텍스트 모바일 축소 */}
        <p className="text-sm sm:text-md leading-relaxed mb-3 sm:mb-4">
          {description}
        </p>

        {/* ✅ Skills 모바일에서 더 촘촘하게 */}
        <div className="flex flex-wrap gap-1 sm:gap-2 mb-6 sm:mb-10">
          {skills.map((skill, idx) => (
            <span
              key={idx}
              className="
                bg-blue-900/50
                px-2 py-1
                sm:px-4 sm:py-2
                rounded-sm
                text-[10px] sm:text-sm
                border border-blue-600/40
              "
            >
              {skill}
            </span>
          ))}
        </div>

        {/* ✅ Timeline 아이템 */}
        <div className="space-y-4 sm:space-y-6">
          {children}
        </div>
      </div>
    </div>
  );
}
