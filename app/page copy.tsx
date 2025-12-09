export default function Home() {
  return (
    <main className="min-h-screen bg-gray-950 text-gray-100 flex flex-col items-center justify-center px-6">
      <section className="max-w-3xl text-center space-y-6">
        <h1 className="text-4xl font-bold">
          안녕하세요 👋 저는 <span className="text-blue-400">변수연</span>입니다
        </h1>
        <p className="text-gray-400">
          프론트엔드 개발자 지망생으로, React와 Next.js를 활용해 사용자 친화적인 웹 서비스를 만드는 데 관심이 있습니다.
        </p>
      </section>

      <section className="mt-12 w-full max-w-4xl">
        <h2 className="text-2xl font-semibold mb-4 border-b border-gray-700 pb-2">📁 프로젝트</h2>
        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gray-900 rounded-xl p-6 hover:bg-gray-800 transition">
            <h3 className="font-bold text-lg mb-2">그룹웨어 웹앱</h3>
            <p className="text-gray-400 mb-3">React + Node.js로 만든 사내 협업 툴</p>
            <a href="#" className="text-blue-400 hover:underline">GitHub 보기</a>
          </div>
          <div className="bg-gray-900 rounded-xl p-6 hover:bg-gray-800 transition">
            <h3 className="font-bold text-lg mb-2">포트폴리오 사이트</h3>
            <p className="text-gray-400 mb-3">Next.js + Tailwind로 제작</p>
            <a href="#" className="text-blue-400 hover:underline">바로가기</a>
          </div>
        </div>
      </section>

      <footer className="mt-16 text-gray-500 text-sm">
        💌 <a href="mailto:youremail@example.com" className="text-blue-400 hover:underline">youremail@example.com</a> | 
        <a href="https://github.com/yourgithub" className="ml-2 text-blue-400 hover:underline">GitHub</a>
      </footer>
    </main>
  );
}