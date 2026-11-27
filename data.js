window.SITE_DATA = {
  i18n: {
    zh: {
      "nav.projects": "项目",
      "nav.focus": "方向",
      "hero.affiliation": "复旦大学 · 上海",
      "hero.bio": "复旦大学在读。关注本地优先的 AI 工作流、克制简洁的命令行工具与桌面陪伴应用；偏爱边界清晰、可离线验证、没有多余依赖的小型工程。",
      "hero.viewProjects": "开源项目",
      "sections.projects": "开源项目",
      "sections.projectsMeta": "Selected Repositories",
      "sections.focus": "关注方向",
      "sections.focusMeta": "Engineering & Interests",
      "footer.source": "站点源码",
      "btn.repo": "源码",
      "btn.release": "发行版"
    },
    en: {
      "nav.projects": "Projects",
      "nav.focus": "Focus",
      "hero.affiliation": "Fudan University · Shanghai",
      "hero.bio": "Student at Fudan University. Building local-first AI workflows, minimalist CLI utilities, and offline-capable desktop companions with clear boundaries and thorough automated tests.",
      "hero.viewProjects": "Projects",
      "sections.projects": "Projects",
      "sections.projectsMeta": "Selected Repositories",
      "sections.focus": "Focus",
      "sections.focusMeta": "Engineering & Interests",
      "footer.source": "Source",
      "btn.repo": "GitHub",
      "btn.release": "Releases"
    }
  },
  projects: [
    {
      name: "fdlib-os",
      time: "2026.11 · v3.1.0",
      repo: "https://github.com/yokipan77-gif/fdlib-os",
      release: "https://github.com/yokipan77-gif/fdlib-os/releases",
      tags: ["Node.js", "Playwright", "CLI"],
      description: {
        zh: "复旦图书馆研习空间极简命令行预约工具。内置斜杠命令交互外壳、四路并发 Playwright 引擎、过期登录态自动续签，以及 78 项离线回归测试。",
        en: "Minimalist slash-command CLI and 4-way concurrent Playwright engine for Fudan University Library study spaces, with automatic re-auth on session expiry and 78 offline regression tests."
      }
    },
    {
      name: "dsh-package-audit",
      time: "2026.11 · v0.1.0",
      repo: "https://github.com/yokipan77-gif/dsh-package-audit",
      release: "https://github.com/yokipan77-gif/dsh-package-audit/releases",
      tags: ["Node.js", "Static Analysis", "SARIF 2.1.0"],
      description: {
        zh: "DeepSeek Harness 插件发布前只读静态审计 CLI。离线校验包清单、构建产物、npm pack 漏包与宿主兼容矩阵，支持 JSON / SARIF / Markdown / NDJSON 报告。",
        en: "Read-only pre-release static analysis CLI for DeepSeek Harness plugin packages: validates manifests, emitted exports, npm pack contents, compatibility targets, and outputs JSON / SARIF / Markdown / NDJSON."
      }
    },
    {
      name: "anon-desktop-pet",
      time: "2026.11 · v3.0.0",
      repo: "https://github.com/yokipan77-gif/anon-desktop-pet",
      release: "https://github.com/yokipan77-gif/anon-desktop-pet/releases",
      tags: ["Electron", "2D Mesh", "DeepSeek", "Ollama"],
      description: {
        zh: "千早爱音 Q 版独立 Windows 桌宠。结合原画逐帧动画与轻量 2D 网格变形，支持离线陪伴、多显示器拖拽物理，以及可选接入 DeepSeek 或本机 Ollama 的持久化聊天记忆。",
        en: "Standalone Windows desktop companion for Chihaya Anon. Combines hand-drawn poses with a lightweight 2D mesh, multi-monitor drag physics, and optional DeepSeek / local Ollama chat with persistent memory."
      }
    },
    {
      name: "fudan_pipeline-digest",
      time: "2026.05 · v1.0.0",
      repo: "https://github.com/yokipan77-gif/fudan_pipeline-digest",
      release: "https://github.com/yokipan77-gif/fudan_pipeline-digest/releases",
      tags: ["Python", "faster-whisper", "DeepSeek", "ffmpeg"],
      description: {
        zh: "复旦 icourse 课堂录像本地复习流水线。串联 CDP 提取、faster-whisper large-v3 本地 GPU 转写、DeepSeek 分段总结与断点续跑，生成离线深色 HTML 复习报告。",
        en: "Local-first lecture digest pipeline for Fudan icourse recordings: CDP extraction, GPU transcription via faster-whisper large-v3, resumable DeepSeek map-reduce summarization, and offline HTML study notes."
      }
    }
  ],
  focus: {
    zh: [
      "<strong>本地优先与低耦合工程</strong>：倾向零冗余依赖、数据留存在本机的工具设计，减少黑盒封装，注重清晰边界与可维护性。",
      "<strong>自动化与静态分析</strong>：使用 Node.js、Python、Playwright 与 CDP 构建可靠的工作流，并配合离线回归测试验证关键行为。",
      "<strong>轻量桌面交互与 AI 集成</strong>：将本地模型（Ollama / Whisper）与云端 API 自然融入日常学习与开发场景。"
    ],
    en: [
      "<strong>Local-first, low-dependency engineering</strong>: Keeping credentials and user data on-device, with small, inspectable codebases and explicit safety boundaries.",
      "<strong>Automation &amp; static analysis</strong>: Building reliable CLIs and browser/package tooling with Node.js, Python, Playwright, and offline regression test suites.",
      "<strong>Practical AI workflows</strong>: Integrating local inference (Ollama, faster-whisper) and LLM APIs into study notes, release checks, and desktop tools."
    ]
  }
};
