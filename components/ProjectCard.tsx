import Image from "next/image";

type Props = {
  title: string;
  description: string;
  tags: string[];
  image: string;
  demoUrl?: string;
};

export default function ProjectCard({
  title,
  description,
  tags,
  demoUrl,
}: Props) {
  return (
    <div className="bg-[#0a0f1f] border border-[#1b253f] rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition">
      
  

      {/* Text Area */}
      <div className="p-6">
        {/* Title */}
        <h2 className="text-2xl font-bold text-white mb-3">{title}</h2>

        {/* Description */}
        <p className="text-gray-300 mb-4 leading-relaxed">{description}</p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-6">
          {tags.map((tag) => (
            <span
              key={tag}
              className="bg-[#111a2e] text-gray-300 px-3 py-1 text-sm rounded-full border border-[#1d2b4a]"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Buttons */}
        <div className="flex items-center gap-4 border-t border-[#1b253f] pt-4">
          {demoUrl && (
            <a
              href={demoUrl}
              target="_blank"
              className="px-4 py-2 border border-blue-500 rounded-lg text-blue-400 hover:bg-blue-600/10 flex items-center gap-2 transition"
            >
              ↗ Live Demo
            </a>
          )}

          
        </div>
      </div>
    </div>
  );
}
