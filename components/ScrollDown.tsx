"use client";

export default function ScrollDown() {
  return (
    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 text-white flex flex-col items-center pb-6">
      
      {/* 텍스트 */}
      <a
        href="#sec02"
        className="text-sm font-semibold mb-3 animate-floating transition"
      >
      </a>

      {/* 라인 */}
      <div className="w-[2px] h-[45px] bg-white/30 relative overflow-hidden">
        <span className="absolute top-0 left-0 w-full bg-white animate-progress"></span>
      </div>
    </div>
  );
}