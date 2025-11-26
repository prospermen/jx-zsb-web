"use client";

import { useState } from "react";
import { mockQuestions } from "./data";

export default function Home() {
  // 1. 状态定义
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  
  // 新增：记录答对了几道题
  const [scoreCount, setScoreCount] = useState(0);
  // 新增：是否显示结算页面
  const [showResult, setShowResult] = useState(false);

  const currentQuestion = mockQuestions[currentIndex];

  // 2. 点击选项逻辑
  const handleOptionClick = (index: number) => {
    if (selectedOption !== null) return; // 防止重复点击
    
    setSelectedOption(index);

    // 如果选对了，分数+1
    if (index === currentQuestion.answer) {
      setScoreCount(scoreCount + 1);
    }
  };

  // 3. 下一题逻辑
  const handleNext = () => {
    if (currentIndex < mockQuestions.length - 1) {
      // 还有下一题
      setCurrentIndex(currentIndex + 1);
      setSelectedOption(null);
    } else {
      // 已经是最后一题了，显示结果页
      setShowResult(true);
    }
  };

  // 4. 重新开始逻辑
  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setScoreCount(0);
    setShowResult(false);
  };

  // --- 渲染部分：如果是结算状态，显示成绩单 ---
  if (showResult) {
    const totalQuestions = mockQuestions.length;
    const score = Math.round((scoreCount / totalQuestions) * 100); // 计算百分制得分

    return (
      <div className="min-h-screen bg-blue-50 flex flex-col items-center justify-center p-4">
        <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md text-center">
          <div className="text-6xl mb-4">
            {score >= 60 ? "🏆" : "💪"}
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">练习结束！</h2>
          
          <div className="py-6">
            <p className="text-gray-500 mb-1">本次得分</p>
            <p className={`text-5xl font-black ${score >= 60 ? 'text-blue-600' : 'text-orange-500'}`}>
              {score} <span className="text-lg text-gray-400 font-normal">分</span>
            </p>
          </div>

          <p className="text-gray-600 mb-8 bg-gray-50 p-3 rounded-lg">
            共 {totalQuestions} 道题，你答对了 <span className="font-bold text-blue-600">{scoreCount}</span> 道
          </p>

          <button 
            onClick={handleRestart}
            className="w-full py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition shadow-lg shadow-blue-200"
          >
            再刷一次 🔄
          </button>
        </div>
      </div>
    );
  }

  // --- 渲染部分：正常做题界面 ---
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-4">
      
      {/* 顶部进度条 */}
      <div className="w-full max-w-lg mb-6 flex justify-between text-gray-500 text-sm font-medium">
        <span className="bg-white px-3 py-1 rounded-full shadow-sm">
          📚 {currentQuestion.subject}
        </span>
        <span className="bg-white px-3 py-1 rounded-full shadow-sm">
          进度 {currentIndex + 1} / {mockQuestions.length}
        </span>
      </div>

      {/* 题目卡片 */}
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-xl overflow-hidden">
        
        {/* 题干 */}
        <div className="p-8 bg-blue-600 text-white">
          <div className="flex items-center mb-3 opacity-80">
            <span className="text-xs border border-white px-2 py-0.5 rounded mr-2">
              {currentQuestion.type === 'single' ? '单选' : '多选'}
            </span>
            <span className="text-xs">第 {currentIndex + 1} 题</span>
          </div>
          <h2 className="text-xl font-bold leading-relaxed">
            {currentQuestion.stem}
          </h2>
        </div>

        {/* 选项 */}
        <div className="p-6 space-y-3">
          {currentQuestion.options.map((option: string, index: number) => {
            let btnClass = "border-gray-200 hover:bg-gray-50 hover:border-blue-200"; 
            if (selectedOption !== null) {
              if (index === currentQuestion.answer) {
                btnClass = "bg-green-50 border-green-500 text-green-700 ring-1 ring-green-500";
              } else if (index === selectedOption) {
                btnClass = "bg-red-50 border-red-500 text-red-700 ring-1 ring-red-500";
              } else {
                btnClass = "opacity-50 border-gray-100"; // 没选中的选项变淡
              }
            }

            return (
              <button
                key={index}
                onClick={() => handleOptionClick(index)}
                className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-200 flex items-center ${btnClass}`}
              >
                <span className={`w-7 h-7 rounded-full flex items-center justify-center mr-3 text-xs font-bold ${selectedOption === null ? 'bg-gray-100 text-gray-500' : 'bg-white/50'}`}>
                  {String.fromCharCode(65 + index)}
                </span>
                <span className="text-base font-medium">{option}</span>
              </button>
            );
          })}
        </div>

        {/* 底部解析栏 (动画弹出) */}
        {selectedOption !== null && (
          <div className="p-5 bg-slate-50 border-t border-slate-100">
            <div className="flex items-center mb-2">
              <span className={`font-bold mr-2 ${selectedOption === currentQuestion.answer ? "text-green-600" : "text-red-500"}`}>
                {selectedOption === currentQuestion.answer ? "回答正确" : "回答错误"}
              </span>
              <span className="text-xs text-gray-400">正确答案：{String.fromCharCode(65 + currentQuestion.answer)}</span>
            </div>
            
            <p className="text-sm text-gray-600 mb-4 leading-relaxed">
              <span className="font-semibold text-gray-800">解析：</span>
              {currentQuestion.explanation}
            </p>
            
            <button 
              onClick={handleNext}
              className="w-full py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition active:scale-95"
            >
              {currentIndex === mockQuestions.length - 1 ? "查看成绩 →" : "下一题 →"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}