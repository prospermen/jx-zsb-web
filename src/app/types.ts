// src/app/types.ts

// 定义一道题目长什么样
export interface Question {
  id: number;
  type: "single" | "multiple"; // 单选还是多选
  stem: string;        // 题干 (比如：Hello _____?)
  options: string[];   // 选项数组 ["A. is", "B. are", "C. am", "D. be"]
  answer: number;      // 正确答案的索引 (0代表A, 1代表B...)
  explanation: string; // 解析
  subject: string;     // 科目 (英语/信息技术/政治)
}