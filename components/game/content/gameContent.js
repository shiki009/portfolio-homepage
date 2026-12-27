export const gameContent = {
  experience: {
    title: 'Experience',
    sections: [
      {
        role: 'CTO',
        company: 'Avokaado',
        url: 'https://www.avokaado.io/',
        period: 'April 2025 - Present',
        bullets: [
          'Took Avokaado\'s AI products from prototype to production with enterprise customers.',
          'Planning the technical roadmap and architecture for Avokaado\'s contract lifecycle management platform.',
          'Leading the engineering team — hiring, code reviews, sprint planning, and day-to-day execution.',
          'Hands-on development across backend, frontend, and infrastructure.',
          'Deploying and maintaining production systems and CI/CD pipelines, mainly on Google Cloud.',
          'Reduced cloud costs and fixed scheduled jobs across the whole cluster.',
          'Driving ISO 27001 and SOC 2 compliance: risk management, incident response, vulnerability management, audit evidence and customer security reviews.',
        ],
      },
      {
        role: 'Head of Product',
        company: 'Feelingstream',
        url: 'https://www.feelingstream.com/',
        period: 'April 2024 - March 2025',
        bullets: [
          'Led product strategy and roadmap for Feelingstream\'s conversation analytics platform.',
          'Designed and shipped Automatic Quality Score and Automatic Summary — the first LLM-powered features in the product.',
          'Collaborated with enterprise clients in banking and telecom to define requirements and validate solutions.',
          'Oversaw ISO27001 certification process for data security and compliance.',
        ],
      },
      {
        role: 'Lead Developer',
        company: 'Feelingstream',
        url: 'https://www.feelingstream.com/',
        period: '2018 - April 2024',
        bullets: [
          'Built the core analytics platform from scratch using Flask/Django, PostgreSQL, Elasticsearch, React, and TypeScript.',
          'Developed and maintained microservices integrating with Genesys, Kafka, and Zendesk.',
          'Designed real-time AI-driven insights delivery based on customer conversations.',
          'Led the full Azure setup, from applications to Kubernetes deployments with ArgoCD and Helm charts.',
        ],
      },
    ],
  },
  projects: {
    title: 'Projects',
    sections: [
      {
        name: 'Avo by Avokaado',
        url: 'https://avokaado.io/avo',
        description: 'Governed AI agents for legal teams, covering intake, review, negotiation and approval. Co-built hands-on with a small team using Next.js, PostgreSQL and LangGraph. Works in Slack, Teams and Jira, with Google Docs and Word add-ins whose suggested edits the lawyer can accept or reject.',
      },
      {
        name: 'Avokaado MCP Server',
        description: 'Lets AI assistants such as Claude work securely with a company\'s contracts. Designed and built from prototype to production, with per-user access control, signed identity and audit logging.',
      },
      {
        name: 'Avokaado Cloud Platform',
        description: 'Kubernetes infrastructure running isolated customer workspaces on Google Cloud. Terraform/OpenTofu, Helm and ArgoCD.',
      },
      {
        name: 'Tetriswork',
        description: 'My personal AI toolkit for running a CTO\'s day: 15 custom Claude Code skills for daily priorities, code review, ticket diagnosis, release checks and compliance evidence. Drafts by default, with a human approving what goes out.',
      },
      {
        name: 'Vision',
        url: 'https://www.feelingstream.com/product-overview/',
        description: 'Conversation analytics platform for large enterprises. Built from scratch, including the core backend, microservices, and AI-powered insights layer.',
      },
      {
        name: 'Automatic Quality Score & Automatic Summary',
        url: 'https://www.feelingstream.com/automatic-quality-score-with-genai/',
        links: [
          { name: 'Automatic Quality Score', url: 'https://www.feelingstream.com/automatic-quality-score-with-genai/' },
          { name: 'Automatic Summary', url: 'https://www.feelingstream.com/automatic-summary/' },
        ],
        description: 'LLM-based scoring and summaries of customer service calls, reducing manual review and after-call work. Designed and led the development end-to-end.',
      },
    ],
  },
  skills: {
    title: 'Skills',
    sections: [
      { icon: '🐍', label: 'Backend', items: 'Python, Flask, Django, Node.js, PostgreSQL, MySQL, Redis, Celery, RabbitMQ, Kafka, Elasticsearch' },
      { icon: '⚛️', label: 'Frontend', items: 'TypeScript, React, Next.js, Tailwind CSS' },
      { icon: '🤖', label: 'AI', items: 'AI agents, MCP, LangGraph, OpenAI, Claude, AWS Bedrock, NLP, speech recognition' },
      { icon: '⚡', label: 'AI-assisted engineering', items: 'Claude Code, custom skills and agents, MCP integrations, AI-assisted code review and operations' },
      { icon: '☁️', label: 'Cloud', items: 'Azure, Google Cloud, AWS, Hetzner, Kubernetes, Docker, Terraform/OpenTofu, Helm, ArgoCD, CI/CD' },
      { icon: '🏗', label: 'Architecture', items: 'Scalable microservices, event-driven architectures, high-availability systems' },
      { icon: '🔒', label: 'Security & compliance', items: 'ISO 27001, SOC 2, risk management, incident response, vulnerability management, SAST/SCA, SSO (OIDC/SAML)' },
      { icon: '🎯', label: 'Leadership', items: 'Technical strategy, hiring, mentoring, enterprise customers' },
    ],
  },
  about: {
    title: 'About',
    bio: 'CTO at Avokaado. I plan, lead teams, write code, and deploy — across the full stack and infrastructure. Background in backend engineering, cloud infrastructure (Azure, Google Cloud, AWS), and AI systems. Building software professionally since 2018.',
    education: [
      { year: '2016', text: 'BSc, Tallinn University of Technology — Thesis: Implementation of Scrumban in a small software development company', url: 'https://digikogu.taltech.ee/et/Item/7ab426de-79c9-4bab-a5ef-fc15f4cd738d' },
      { year: '2018', text: 'MSc, Tallinn University of Technology — Thesis: Topic patterns extraction from legal texts', url: 'https://digikogu.taltech.ee/et/Item/43135ad8-e53f-4a18-8f7b-077ba361f70d' },
    ],
    interests: 'Football, Padel, Film industry, Strategy board games, KotKot',
    links: [
      { label: '@shiki009', url: 'https://github.com/shiki009', platform: 'GitHub' },
      { label: 'vladislav-sikirjavoi', url: 'https://www.linkedin.com/in/vladislav-sikirjavoi/', platform: 'LinkedIn' },
      { label: '@v_shiki', url: 'https://instagram.com/v_shiki', platform: 'Instagram' },
      { label: 'vladislav.sikirjavoi@gmail.com', url: 'mailto:vladislav.sikirjavoi@gmail.com', platform: 'Email' },
    ],
  },
}
