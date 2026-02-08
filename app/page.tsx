import { QuestionWidget } from "@/components/QuestionWidget";

const featureHighlights = [
  {
    title: "多语言智能理解",
    description: "支持中文优先的表达方式，复杂需求也能快速拆解成清晰的行动步骤。"
  },
  {
    title: "创作与开发助手",
    description: "从写作、策划到代码草图，结合上下文给出高质量草案或产出。"
  },
  {
    title: "工作流程整合",
    description: "可嵌入到团队日常流程，自动生成文档、同步任务并追踪进度。"
  }
];

const scenarios = [
  {
    name: "产品构想",
    detail: "基于零散想法梳理产品定位、功能优先级与发布路线图。"
  },
  {
    name: "学习研究",
    detail: "总结资料、解释概念、生成练习题或思维导图，提升学习效率。"
  },
  {
    name: "内容创作",
    detail: "撰写文章、脚本、营销素材，支持多轮迭代和语气调优。"
  },
  {
    name: "开发协同",
    detail: "生成代码模板、编写单元测试、分析报错并提出修复建议。"
  }
];

const steps = [
  {
    label: "描述目标",
    detail: "告诉助手你想达成什么，它会提问以补充关键上下文。"
  },
  {
    label: "共创方案",
    detail: "助手会列出可行的路径与示例，让你选择或继续细化。"
  },
  {
    label: "交付成果",
    detail: "在确认方向后生成可直接使用的内容，并支持导出或部署。"
  }
];

const faqs = [
  {
    question: "它与传统搜索或问答机器人有什么不同？",
    answer:
      "除了回答问题，它更像你的合作者：会主动追问上下文、记住阶段目标，并持续迭代输出，直到满足需求。"
  },
  {
    question: "需要具备技术背景才能使用吗？",
    answer:
      "不需要。即使你不懂编程或写作技巧，也可以通过对话引导助手完成专业内容。"
  },
  {
    question: "输出内容是否可自定义？",
    answer:
      "可以。你可以指定语气、格式、长度，甚至提供模版，让助手生成与你风格一致的作品。"
  }
];

export default function Page() {
  return (
    <main>
      <header>
        <p className="tag">智能助手 · 中文体验优化</p>
        <h1>这是什么？它能为你做什么？</h1>
        <p>
          这是一个面向创作者、开发者与团队的智能协作助手。通过自然语言对话，它能理解真实业务场景，帮助你从灵感到落地全流程加速，实现更快的交付与更稳定的质量。
        </p>
        <a className="button" href="https://agentic-54702cfc.vercel.app" target="_blank" rel="noreferrer">
          立即体验
        </a>
      </header>

      <div className="section-grid">
        {featureHighlights.map((feature) => (
          <section key={feature.title}>
            <h2>{feature.title}</h2>
            <p>{feature.description}</p>
          </section>
        ))}
      </div>

      <section>
        <h2>它在哪些场景表现突出？</h2>
        <div className="section-grid">
          {scenarios.map((scenario) => (
            <section key={scenario.name}>
              <h3>{scenario.name}</h3>
              <p>{scenario.detail}</p>
            </section>
          ))}
        </div>
      </section>

      <section>
        <h2>三步即可开始</h2>
        <div className="step-list">
          {steps.map((step, index) => (
            <div key={step.label} className="step">
              <span>{index + 1}</span>
              <div>
                <strong>{step.label}</strong>
                <p>{step.detail}</p>
              </div>
            </div>
          ))}
        </div>
        <QuestionWidget />
      </section>

      <section className="faq">
        <h2>常见问题</h2>
        <div>
          {faqs.map((item) => (
            <div key={item.question} className="faq-item">
              <strong>{item.question}</strong>
              <p>{item.answer}</p>
            </div>
          ))}
        </div>
      </section>

      <small>提示：继续向下滚动页面或直接提问，助手将用中文为你提供定制化建议。</small>
    </main>
  );
}
