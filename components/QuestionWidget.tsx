"use client";

import { useMemo, useState } from "react";

type Answer = {
  question: string;
  answer: string;
  keywords: string[];
};

const KNOWLEDGE_BASE: Answer[] = [
  {
    question: "这是什么？",
    answer:
      "这是一个面向中文用户的智能助手介绍站点，帮助你快速了解它的定位、功能和如何开始使用。",
    keywords: ["是什么", "用途", "介绍", "平台"]
  },
  {
    question: "它能做什么？",
    answer:
      "助手擅长解释复杂概念、生成创意内容、构建项目草图、提供多语言支持，并在工作流中充当高效的协作伙伴。",
    keywords: ["做什么", "功能", "能力", "能干啥", "可以干嘛"]
  },
  {
    question: "我要如何开始使用？",
    answer:
      "只需在输入框里描述你的目标，助手会以对话形式持续协助，并能导出网页、文档或代码成果。",
    keywords: ["如何开始", "怎么用", "流程", "步骤", "开始"]
  },
  {
    question: "有什么使用建议？",
    answer:
      "尽量提供上下文、示例或约束，主动提出追问，让助手成为你和目标之间的桥梁。",
    keywords: ["建议", "技巧", "提示", "玩法"]
  }
];

const DEFAULT_RESPONSE =
  "暂时没有匹配到你的问题，尝试换个问法或者详细描述你的需求。";

function normalize(text: string) {
  return text.trim().toLowerCase();
}

function calculateScore(input: string, { keywords, question }: Answer) {
  const normalizedInput = normalize(input);
  const normalizedQuestion = normalize(question);
  let score = 0;

  if (!normalizedInput) return score;

  if (normalizedQuestion.includes(normalizedInput)) {
    score += 2;
  }

  for (const keyword of keywords) {
    if (normalizedInput.includes(normalize(keyword))) {
      score += 1;
    }
  }

  return score;
}

export function QuestionWidget() {
  const [value, setValue] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const bestMatch = useMemo(() => {
    if (!submitted) {
      return null;
    }

    let highestScore = 0;
    let best: Answer | null = null;

    for (const item of KNOWLEDGE_BASE) {
      const score = calculateScore(value, item);
      if (score > highestScore) {
        highestScore = score;
        best = item;
      }
    }

    if (highestScore === 0 || !best) {
      return null;
    }

    return best;
  }, [submitted, value]);

  return (
    <div className="question-widget">
      <form
        onSubmit={(event) => {
          event.preventDefault();
          setSubmitted(true);
        }}
        className="question-form"
      >
        <label htmlFor="question">想知道什么？</label>
        <div className="input-row">
          <input
            id="question"
            name="question"
            value={value}
            onChange={(event) => setValue(event.target.value)}
            placeholder="例如：它可以帮我做什么？"
            autoComplete="off"
          />
          <button type="submit">提问</button>
        </div>
      </form>
      {submitted && (
        <div className="answer-block">
          <p className="answer-title">答复</p>
          <p>{bestMatch ? bestMatch.answer : DEFAULT_RESPONSE}</p>
        </div>
      )}
      <style jsx>{`
        .question-widget {
          margin-top: 2rem;
          padding: 1.5rem;
          border: 1px solid rgba(148, 163, 184, 0.35);
          border-radius: 18px;
          background: rgba(255, 255, 255, 0.8);
          box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.6);
        }

        .question-form {
          display: grid;
          gap: 0.75rem;
        }

        label {
          font-weight: 600;
          color: rgba(15, 23, 42, 0.88);
        }

        .input-row {
          display: flex;
          gap: 0.75rem;
        }

        input {
          flex: 1;
          padding: 0.75rem 1rem;
          border-radius: 12px;
          border: 1px solid rgba(148, 163, 184, 0.5);
          font-size: 1rem;
          background: rgba(248, 250, 252, 0.9);
        }

        button {
          border: none;
          border-radius: 12px;
          background: linear-gradient(135deg, #6366f1, #3b82f6);
          padding: 0.75rem 1.5rem;
          color: white;
          font-weight: 600;
          cursor: pointer;
          transition: transform 0.2s ease;
        }

        button:hover {
          transform: translateY(-1px);
        }

        .answer-block {
          margin-top: 1.5rem;
          padding: 1.25rem;
          border-radius: 16px;
          background: rgba(59, 130, 246, 0.08);
          border: 1px solid rgba(59, 130, 246, 0.3);
        }

        .answer-title {
          margin: 0 0 0.75rem;
          font-weight: 700;
          color: #1d4ed8;
        }

        @media (max-width: 640px) {
          .input-row {
            flex-direction: column;
          }

          button {
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
}
