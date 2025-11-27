// src/app/quiz/[subject]/page.tsx
"use client";

import { useState, use } from "react";
import { mockQuestions } from "../../data"; // 注意路径多了层 ../
import Link from "next/link";

// ⚠️ 注意：Next.js 15 中 params 是个 Promise，需要解包
export default function QuizPage({ params }: { params: Promise<{ subject: string }> }) {
  // 1. 获取 URL 里的科目 (比如 "english" 或 "computer")
  // 使用 React.use() 来解包 params (这是 Next.js 15 新写法)
  const resolvedParams = use(params);
  // 解码 URL (把 %E8%8B%B1%E8%AF%AD 变回 "英语")
  const subjectName = decodeURIComponent(resolvedParams.subject);

  // 2. 核心逻辑：只筛选出当前科目的题目！
  const subjectQuestions = mockQuestions.filter(
    (q) => q.subject === subjectName
  );

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [scoreCount, setScoreCount] = useState(0);
  const [showResult, setShowResult] = useState(false);

  // --- 如果该科目没有题 ---
  if (subjectQuestions.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4">
        <h2 className="text-xl font-bold mb-4">暂无 {subjectName} 的题目</h2>
        <Link href="/" className="text-blue-600 hover:underline">← 返回首页</Link>
      </div>
    );
  }

  const currentQuestion = subjectQuestions[currentIndex];

  const handleOptionClick = (index: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(index);
    if (index === currentQuestion.answer) {
      setScoreCount(scoreCount + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < subjectQuestions.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setSelectedOption(null);
    } else {
      setShowResult(true);
    }
  };

  // --- 结算页面 ---
  if (showResult) {
    const score = Math.round((scoreCount / subjectQuestions.length) * 100);
    return (
      <div className="min-h-screen bg-blue-50 flex flex-col items-center justify-center p-4">
        <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">{subjectName} 测试结束</h2>
          <p className="text-5xl font-black text-blue-600 my-6">{score} <span className="text-sm">分</span></p>
          <div className="flex gap-4">
            <Link href="/" className="flex-1 py-3 bg-gray-100 text-gray-700 rounded-xl font-bold">返回首页</Link>
            <button onClick={() => window.location.reload()} className="flex-1 py-3 bg-blue-600 text-white rounded-xl font-bold">再刷一次</button>
          </div>
        </div>
      </div>
    );
  }

  // --- 做题页面 ---
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
      {/* 顶部导航 */}
      <div className="w-full max-w-lg mb-6 flex justify-between items-center">
        <Link href="/" className="text-gray-500 hover:text-blue-600 text-sm">← 退出</Link>
        <span className="font-bold text-gray-700">{subjectName}专项练习</span>
        <span className="text-sm text-gray-500">{currentIndex + 1}/{subjectQuestions.length}</span>
      </div>

      <div className="w-full max-w-lg bg-white rounded-2xl shadow-lg overflow-hidden">
        <div className="p-6 bg-blue-600 text-white">
          <h2 className="text-lg font-bold leading-relaxed">{currentQuestion.stem}</h2>
        </div>
        <div className="p-6 space-y-3">
          {currentQuestion.options.map((option: string, index: number) => {
            let btnClass = "border-gray-200 hover:bg-gray-50"; 
            if (selectedOption !== null) {
              if (index === currentQuestion.answer) btnClass = "bg-green-100 border-green-500 text-green-700";
              else if (index === selectedOption) btnClass = "bg-red-100 border-red-500 text-red-700";
            }
            return (
              <button key={index} onClick={() => handleOptionClick(index)} className={`w-full text-left p-4 rounded-xl border-2 transition-all ${btnClass}`}>
                <span className="mr-3 font-bold">{String.fromCharCode(65 + index)}.</span>
                {option}
              </button>
            );
          })}
        </div>
        
        {selectedOption !== null && (
          <div className="p-4 bg-slate-50 border-t">
            <p className="text-sm text-gray-600 mb-3"><span className="font-bold">解析：</span>{currentQuestion.explanation}</p>
            <button onClick={handleNext} className="w-full py-3 bg-blue-600 text-white rounded-xl font-bold">下一题</button>
          </div>
        )}
      </div>
    </div>
  );
}