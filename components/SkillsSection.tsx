import Image from "next/image";

type Skill = {
  name: string;
  icon: string;
};

const skills: Skill[] = [
  { name: "React.js", icon: "/images/react.png" },
  { name: "JavaScript", icon: "/images/javascript1.png" },
  { name: "HTML5", icon: "/images/html1.png" },
  { name: "CSS3", icon: "/images/css.png" },

  { name: "TypeScript", icon: "/images/typescript.png" },
  { name: "Tailwind CSS", icon: "/images/tailwindcss.jpg" },
  { name: "jQuery", icon: "/images/jquery.png" },
  { name: "PHP", icon: "/images/php2.png" },

  { name: "Node.js", icon: "/images/nodejs.png" },
  { name: "SQL", icon: "/images/sql3.jpg" },
  { name: "nginx", icon: "/images/nginx.png" },
  { name: "Firebase", icon: "/images/firebase.png" },
];

export default function SkillsSection() {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
      
      {/* ✅ 타이틀 */}
      <h2 className="
        text-lg sm:text-xl md:text-2xl
        font-bold
        text-blue-400
        text-center
        tracking-wide
        mb-10
      ">
        SKILLS
      </h2>

      {/* ✅ 핵심: 4개씩 나란히 정렬 */}
      <div className="
        grid
        grid-cols-2
        sm:grid-cols-3
        md:grid-cols-4
        gap-4 sm:gap-6
      ">
        {skills.map((skill) => (
          <div
            key={skill.name}
            className="
              flex flex-col items-center
              gap-2
              rounded-xl
              bg-[#0f172a]
              shadow-sm
              p-3 sm:p-4
              hover:scale-105
              transition
            "
          >
            {/* ✅ 아이콘 크기 반응형 */}
            <div className="relative w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14">
              <Image
                src={skill.icon}
                alt={skill.name}
                fill
                className="object-contain"
              />
            </div>

            {/* ✅ 텍스트 */}
            <span className="text-xs sm:text-sm font-medium text-white text-center">
              {skill.name}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
