import ExperienceItem from "@/components/ExperienceItem";
import TimeLineItem from "@/components/TimeLineItem";

export default function Careers() {
  return (
    <div className="pt-20 sm:pt-24 md:pt-32 pb-14 sm:pb-16 md:pb-20 px-4">
      
      {/* ✅ 타이틀: 모바일 더 작게 */}
      <h1
        className="
          text-center 
          text-white 
          text-2xl sm:text-3xl md:text-5xl 
          font-extrabold 
          mb-8 sm:mb-10 md:mb-16
        "
      >
        Careers
      </h1>

      {/* ================= GM메디칼 ================= */}
      <ExperienceItem
        role="풀스택 웹개발자"
        company="㈜GM메디칼"
        period="2022년 4월 – 2025년 03월"
        logo="/images/brave.png"
        location="Remote"
        website="https://brave.com"
        description="
        병·의원, 검진센터 등을 대상으로 의료기기 및 의료소모품을 공급하는 국내 의료기기 전문 기업"
        skills={[
          "Javascript",
          "React",
          "Next.js",
          "TypeScript",
          "Tailwind",
          "Node.js",
          "Nginx"
        ]}
      >
        <TimeLineItem
          title="반응형 웹사이트 개발"
          period="2022.04-2022.12"
          description={[
  "기업·호텔·여행사 웹사이트 디자인 및 개발",
  "Nginx 기반 React 배포 및 서버 운영",
  "지도 API 기반 인터랙티브 위치 서비스 구현"
]}
        />

        <TimeLineItem
          title="웹 기반 그룹웨어 애플리케이션 개발"
          period="2022.12-2024.05년"
          description={[
  "웹·모바일 통합 서비스 기획 및 반응형 웹 구현",
  "REST API 최적화, 대용량 파일 업로드 시스템 구축",
  "실시간 이메일 알림(mail-listener) 기능 구현",
  "Firebase 푸시 알림, Google 캘린더 연동",
  "Excel 온라인 편집(Sheet.js, Luckysheet) 기능 구현",
  "관리자 대시보드(임직원·휴가·메뉴 관리) 설계 및 개발"
]}
        />
      </ExperienceItem>

      {/* ================= 테브 코리아 ================= */}
      <ExperienceItem
        role="그누보드 게시판 개발"
        company="테브 코리아㈜"
        period="2021년 12월 – 2022년 3월"
        logo="/images/company2.png"
        location="Los Angeles, CA"
        website="https://chownow.com"
        description="
        차량 수리 회사 그누보드 게시판 제작"
        skills={[
          "HTML",
          "JQuery",
          "JavaScript",
          "PHP",
          "MySQL",
        ]}
      >
     <TimeLineItem
  title="차량 수리 회사 그누보드 게시판 제작"
  period="2022.04 - 2022.12"
  description={[
    "차량 입·출고 관리 대장을 포함한 전체 업무 흐름에 맞춘 커스텀 게시판 설계 및 개발",
    "입출고 현황을 실시간으로 확인할 수 있는 관리 페이지 구현",
    "재수리 차량 이력 관리 기능 개발을 통해 반복 작업 추적 가능하도록 개선",
    "고객 컴플레인 접수 및 처리 현황을 관리할 수 있는 게시판 기능 개발"
  ]}
/>
      </ExperienceItem>

      {/* ================= 서울대 연구실 ================= */}
      <ExperienceItem
        role="소프트웨어 GUI 개발 인턴"
        company="서울대학교 시스템건전성관리 연구실"
        period="2016년 7월 – 2016년 12월"
        logo="/images/company2.png"
        location="Los Angeles, CA"
        website="https://chownow.com"
        description="
        기계 오류의 잠재적 위험을 감지하고 각 베어링 기계의 상태를 표시하기 위한 MATLAB 소프트웨어 GUI 설계 및 개발"
        skills={[
          "MATLAB"
        ]}
      >
        <TimeLineItem
          title="기계 오류의 잠재적 위험을 감지하고 각 베어링 기계의 상태를 표시하기 위한 MATLAB 소프트웨어 GUI 설계 및 개발"
          period="2022.04-2022.12"
          description={[
        "MATLAB 기반 GUI를 활용하여 베어링 기계 상태 모니터링 시스템 설계 및 개발",
  "진동 및 상태 데이터를 실시간 그래프로 시각화하여 기계 이상 여부 판단 가능",
  "기계 고장 위험 예측을 위한 사용자 친화적 인터페이스 구현"
          ]}
        />
      </ExperienceItem>

    </div>
  );
}
