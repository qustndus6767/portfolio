type Props = {
  title: string;
  period: string;
  description: string[]; // ✅ 배열로 변경
};

export default function TimelineItem({ title, period, description }: Props) {
  return (
    <div className="
      relative 
      pl-4 sm:pl-6 
      pb-8 sm:pb-10 
      border-b border-gray-200
    ">
      {/* ✅ 왼쪽 세로 바 – 모바일에서 약간 더 짧게 */}
      <span className="
        absolute 
        left-0 
        top-1 
        w-1 
        h-5 sm:h-6 
        bg-white
      "></span>

      {/* ✅ 제목 – 모바일에서 작게 */}
      <h3 className="
        text-sm sm:text-lg 
        font-bold
      ">
        {title}
      </h3>

      {/* ✅ 기간 (나중에 다시 켜도 반응형 유지됨)
      <p className="mt-1 sm:mt-2 text-xs sm:text-sm text-gray-400">
        {period}
      </p>
      */}

      {/* ✅ 설명 – 모바일에서 글씨 & 줄간격 축소 */}
    
          <ul className="mt-3 space-y-2 list-disc list-inside text-xs sm:text-sm text-gray-300 leading-relaxed">
        {description.map((item, idx) => (
          <li key={idx}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
