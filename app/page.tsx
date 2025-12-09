"use client";
import { useEffect } from "react";
import AboutPage from "./about/page";
import CareersPage from "./careers/page";
import ContactPage from "./contact/page";
import ScrollDown from "@/components/ScrollDown";

import Footer from "@/components/Footer";

export default function Home() {

  useEffect(() => {
  window.scrollTo(0, 0);
}, []);
  return (
    <main
      className="
        h-screen scroll-smooth flex-grow">
      {/* ================= HOME ================= */}
      <section
        id="home"
        className="
        relative
        h-screen
        w-full
         
        px-4
        py-24
        bg-[#0a0f1f]
      ">
        
        <div className="w-full h-full flex items-center justify-center flex-col">
      

        {/* Big Title */}
        <h1 className="text-4xl md:text-6xl font-extrabold text-center leading-tight text-white">
          풀스택 개발자 {" "}
          <span className="text-indigo-400">변수연</span> 포트폴리오
        </h1>
        <div className="w-24 h-1 bg-indigo-400 mx-auto my-8 rounded-full" />

        {/* Description */}
        <p className="text-gray-300 text-center max-w-2xl">
          풀스택 개발자로서 프론트엔드부터 백엔드까지 전반적인 웹 애플리케이션을 설계하고 구현하며,
사용자와 서비스 모두를 만족시키는 안정적인 시스템을 만들어갑니다.
        </p>

        {/* Tech Tags 
        <div className="flex flex-wrap justify-center gap-3 mt-6">
          {["Next.js", "TypeScript", "React", "Node.js", "Python"].map((tech) => (
            <span
              key={tech}
              className="px-4 py-1 rounded-full bg-gray-800 border border-gray-700 text-sm text-white"
            >
              {tech}
            </span>
          ))}
        </div>
*/}
        </div>
        <ScrollDown />
      </section>

      {/* ================= ABOUT ================= */}
      <section
        id="about"
        className="  flex items-center justify-center"
      >
        <AboutPage />
      </section>

      {/* ================= CAREERS ================= */}
      <section
        id="careers"
        className="
     "
      >
        <CareersPage />
      </section>

      {/* ================= CONTACT ================= 
      <section
        id="contact"
        className="  flex items-center justify-center"
      >
        <ContactPage />
      </section>*/}
   <section id="footer">
        <Footer />
      </section>
    </main>
  );
}
