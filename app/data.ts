export const portfolioData = {
  personalInfo: {
    name: "Victor Ogundele",
    title: "Agentic AI Developer",
    location: "Kwara, Nigeria (available for EST)",
    email: "vogundele7@gmail.com",
    github: "https://github.com/javo3000",
    linkedin: "https://www.linkedin.com/in/victor-ogundele",
    introduction: "I am an Agentic AI and Automation Developer based in Kwara, Nigeria. I specialize in building intelligent autonomous systems that turn messy operational workflows into clean, reliable, automated pipelines. My expertise spans LLM-based reasoning, API orchestration, vector databases, and cloud deployment. I work effectively across remote teams and can operate fully with EST schedules.\n\nI enjoy building systems that are not just \"smart\" but stable, debuggable, and production-ready. My goal is to create agents that learn with RLHF, adapt, and generate measurable impact."
  },
  skills: {
    languagesAndTools: [
      "Python (advanced; backend logic, data pipelines)",
      "FastAPI (API design and service orchestration)",
      "Node.js (familiarity)"
    ],
    aiEcosystem: [
      "Agent frameworks: LangChain, MCP, Langgraph",
      "Embeddings & vector search: OpenAIEmbeddings, langchain-chroma, Chroma vector DB",
      "Prompt engineering, tool calling, structured planning",
      "Synthetic data generation & style-based fine-tuning"
    ],
    backendAndCloud: [
      "MongoDB (Odoo ERP integration; pymongo singleton architecture)",
      "pydantic-settings for configuration",
      "AWS / GCP deployment foundations",
      "Logging, telemetry, observability"
    ],
    additional: [
      "Debugging complex distributed issues",
      "Building feedback loops & performance evaluators for agents",
      "Designing readable, maintainable architectures",
      "Building observability into agents with langfuse"
    ]
  },
  projects: [
    {
      title: "Integrating VAPI with N8N Workflow",
      description: "Here are recorded walkthroughs of my work integrating VAPI with N8N to orchestrate automated workflows, voice inputs, and multi-step agent logic. In these sessions, I demonstrate real-time debugging, pipeline assembly, and tool-call orchestration.",
      videos: [
        { title: "Integrating VAPI with N8N – Session 1", url: "https://www.loom.com/share/6ad1835d8e3742fb9225f1152bfaa257" },
        { title: "Integrating VAPI with N8N – Session 2", url: "https://www.loom.com/share/66e3912171734ffcab0a22acad52f86a" },
        { title: "Integrating VAPI with N8N – Session 3", url: "https://www.loom.com/share/a1059cb6a35049a4955d8a7bcba8e5c8" }
      ],
      demonstrated: [
        "Setting up an N8N workflow that captures and processes data through VAPI.",
        "Connecting HTTP nodes, function nodes, and external APIs.",
        "Building dynamic logic chains for automated task execution.",
        "Dealing with common configuration and authentication pitfalls.",
        "Designing scalable and traceable automation pipelines."
      ],
      outcome: "These videos show my practical ability to integrate LLM tooling with workflow automation engines and to debug, reason, and design real-world automation systems."
    },
    {
      title: "Intelligent Customer Service Agent (Tax & Order Support)",
      description: "A multilingual AI support agent designed to augment our internal team.",
      keyCapabilities: [
        "Connects securely to the Odoo ERP (MongoDB backend) to answer order inquiries.",
        "Interprets complex legal documents (NDPA regulations, New Tax Acts) for compliance advisory.",
        "Learns from human feedback to improve accuracy over time.",
        "Includes detailed performance tracking, safety monitoring, and robust error handling."
      ],
      technicalNotes: [
        "Resolved SRV connection issues caused by Pydantic’s MongoDsn auto-append behavior.",
        "Migrated embedding stack from OpenAI → Gemini → OpenAI again due to quota failures.",
        "Implemented retry logic, exponential backoff, isolated reproduction scripts.",
        "Final stable stack: langchain-chroma, FastAPI server, OpenAIEmbeddings."
      ]
    },
    {
      title: "Embeddings & Vector Database Architecture",
      description: "Built a robust vector search pipeline for retrieving documents and enabling context-aware reasoning.",
      highlights: [
        "Designed self-contained VectorDB class accepting injected embeddings.",
        "Debugged silent Windows crashes by: Running with python -u for unbuffered output, Using FakeEmbeddings for isolated tests, Renaming classes to avoid cached bytecode, Moving telemetry flags to top of script",
        "Solved environment-specific conflicts by switching from chromadb to langchain-chroma."
      ],
      outcome: "This architecture now supports stable semantic search, offline testing, and reliable updates."
    },
    {
      title: "API Integration & Model Migration Framework",
      description: "A flexible architecture allowing migration between LLM providers depending on cost, quotas, or speed.",
      features: [
        "Plug-and-play embedding backends",
        "Graceful fallback when models throttle, fail, or hit quotas",
        "Detailed monitoring of error patterns (429, network errors, timeouts)",
        "Safe rollback system to previous stable model configurations"
      ],
      outcome: "This system ensures uninterrupted inference even during large-scale workloads."
    },
    {
      title: "FastAPI Production Backend",
      description: "A fully structured backend powering the AI agent.",
      keyDetails: [
        "Pydantic validation for all environment vars",
        "Modular routing and dependency injection",
        "Development hot-reload and clean production deployment",
        "Logging, error-handling middleware, request lifecycle instrumentation"
      ],
      outcome: "This backend architecture now acts as a reusable template for new projects."
    }
  ],
  lookingFor: {
    description: "I want to work with a team building agents that autonomously plan, execute, and optimize real-world tasks. I am especially excited about marketing automation, self-improving agents, and systems that blend LLM reasoning with enterprise-grade reliability.",
    idealRole: [
      "Build multi-step agent workflows",
      "Integrate them with real platforms (Meta, Google Ads, TikTok)",
      "Design feedback loops and memory systems",
      "Ship production-quality AI systems that deliver measurable results"
    ]
  }
};
