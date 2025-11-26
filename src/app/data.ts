// src/app/data.ts
import { Question } from "./types";

export const mockQuestions: Question[] = [
  {
    id: 1,
    type: "single",
    subject: "英语",
    stem: "I ______ to the cinema yesterday.",
    options: ["go", "went", "have gone", "will go"],
    answer: 1, 
    explanation: "yesterday 是过去时的时间状语，所以谓语动词要用过去式 went。"
  },
  {
    id: 2,
    type: "single",
    subject: "信息技术",
    stem: "在计算机中，一个字节(Byte)由 ______ 个二进制位(bit)组成。",
    options: ["4", "8", "16", "32"],
    answer: 1, 
    explanation: "基础概念：1 Byte = 8 bits。"
  },
  {
    id: 3,
    type: "single",
    subject: "政治",
    stem: "马克思主义中国化的第一次历史性飞跃是 ______。",
    options: ["毛泽东思想", "邓小平理论", "三个代表重要思想", "科学发展观"],
    answer: 0, 
    explanation: "毛泽东思想是马克思主义中国化的第一次历史性飞跃。"
  }
];