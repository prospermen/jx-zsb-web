import Link from "next/link";

export default function Home() {
  const subjects = [
    { name: "英语", icon: "🔤", desc: "单词、语法、阅读理解专项突破", color: "bg-orange-100 text-orange-600" },
    { name: "信息技术", icon: "💻", desc: "计算机基础、Office操作考点", color: "bg-blue-100 text-blue-600" },
    { name: "政治", icon: "🇨🇳", desc: "时事政治、马克思主义原理", color: "bg-red-100 text-red-600" },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 头部 Hero 区域 */}
      <div className="bg-blue-600 text-white px-6 py-16 text-center rounded-b-[3rem] shadow-xl">
        <h1 className="text-4xl font-extrabold mb-4">江西专升本刷题站</h1>
        <p className="text-blue-100 text-lg max-w-md mx-auto">
          收录 2025 年最新真题与模拟题，随时随地开启你的上岸之旅。
        </p>
      </div>

      {/* 科目选择区域 */}
      <div className="max-w-md mx-auto px-6 -mt-8">
        <div className="bg-white rounded-2xl p-6 shadow-lg mb-8">
          <h2 className="text-lg font-bold text-gray-800 mb-4">请选择复习科目</h2>
          
          <div className="space-y-4">
            {subjects.map((sub) => (
              <Link 
                key={sub.name} 
                href={`/quiz/${sub.name}`} // 👈 这里会自动跳到 /quiz/英语
                className="flex items-center p-4 border border-gray-100 rounded-xl hover:shadow-md transition bg-white group"
              >
                <div className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl mr-4 ${sub.color}`}>
                  {sub.icon}
                </div>
                <div>
                  <h3 className="font-bold text-lg text-gray-800 group-hover:text-blue-600 transition">
                    {sub.name}
                  </h3>
                  <p className="text-xs text-gray-400">{sub.desc}</p>
                </div>
                <div className="ml-auto text-gray-300">→</div>
              </Link>
            ))}
          </div>
        </div>

        {/* 底部版权 */}
        <p className="text-center text-gray-400 text-sm pb-8">
          © 2025 江西专升本加油站 · 为梦想助力
        </p>
      </div>
    </div>
  );
}