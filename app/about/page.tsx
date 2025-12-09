import SkillsSection from "@/components/SkillsSection";

export default function Careers() {
  return (
    <div className="min-h-screen pt-20 md:pt-32 pb-16 md:pb-20 px-4">
      
      {/* ✅ 타이틀 */}
      <h1 className="
        text-center
        text-white
        text-3xl sm:text-4xl md:text-5xl
        font-extrabold
        mb-10 md:mb-16
      ">
        About
      </h1>

      {/* ✅ 소개 텍스트 */}
      <div className="max-w-5xl mx-auto px-1 sm:px-4 md:px-6">
        <p className="
          text-gray-400
          leading-relaxed
          text-sm sm:text-base md:text-lg
        ">
          Pennsylvania State University에서 컴퓨터과학을 전공하며 탄탄한 전공 기반을 다졌고, 이후 ㈜GM메디칼에서 3년간 근무하며 React와 Node.js 기반의 웹 그룹웨어 및 다양한 웹 서비스를 개발해온 풀스택 개발자입니다. 반응형 웹, REST API 최적화, 시스템 아키텍처 및 DB 설계부터 대용량 파일 업로드, 실시간 이메일 알림, 푸시 알림, 캘린더 연동, 온라인 엑셀 편집 기능까지 실제 서비스에 필요한 핵심 기능들을 직접 구현하며 실무 역량을 쌓았습니다. 또한 관리자 대시보드, 기업 홈페이지, 호텔·여행사 웹사이트 개발과 Nginx 기반 배포 환경 구성, 인터랙티브 지도 구현 등 다양한 프로젝트를 경험하며 서비스 전반을 이해하는 개발자로 성장해왔습니다. 기술 그 자체보다 실제 사용되는 서비스를 만드는 과정을 가장 중요하게 생각하며, 항상 더 나은 구조와 사용자 경험을 고민하는 개발자입니다.
        </p>
      </div>

      {/* ✅ 스킬 섹션 – 모바일 여백 최적화 */}
      <div className="mt-14 md:mt-24">
        <SkillsSection />
      </div>
    </div>
  );
}
