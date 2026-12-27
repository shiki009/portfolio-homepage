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
          'Planning the technical roadmap and architecture for Avokaado\'s contract lifecycle management platform.',
          'Leading the engineering team — hiring, code reviews, sprint planning, and day-to-day execution.',
          'Hands-on development across backend, frontend, and infrastructure.',
          'Deploying and maintaining production systems and CI/CD pipelines, mainly on Google Cloud, with AWS and Azure setups.',
          'Reduced cloud costs and fixed scheduled jobs across the whole cluster.',
          'Working on SOC 2 compliance.',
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
        description: 'Governed AI for legal teams. Turns contracts into AI agents that handle the full lifecycle — drafting, negotiating, approving, and archiving — within defined rules and with every decision explainable and auditable.',
      },
      {
        name: 'Vision',
        url: 'https://www.feelingstream.com/product-overview/',
        description: 'Conversation analytics platform for large enterprises. Built from scratch, including the core backend, microservices, and AI-powered insights layer.',
      },
      {
        name: 'Automatic Quality Score',
        url: 'https://www.feelingstream.com/automatic-quality-score-with-genai/',
        description: 'LLM-based automated scoring of customer service calls. Designed and led the development end-to-end.',
      },
      {
        name: 'Automatic Summary',
        url: 'https://www.feelingstream.com/automatic-summary/',
        description: 'Generative AI automation that summarises call conversations, reducing manual after-call work.',
      },
    ],
  },
  skills: {
    title: 'Skills',
    sections: [
      { icon: '🐍', label: 'Languages & Frameworks', items: 'Python, Flask, Django, Elasticsearch, React, TypeScript, Redux, Redis, Celery, PostgreSQL, RabbitMQ, REST API, Kafka' },
      { icon: '🎯', label: 'Strategy', items: 'Aligning technology with business goals, long-term planning' },
      { icon: '🤖', label: 'AI / ML', items: 'LLMs, NLP, Speech Recognition (ASR), AI-powered automation' },
      { icon: '☁️', label: 'Cloud & DevOps', items: 'Azure, Google Cloud, AWS, Hetzner, Docker, Kubernetes, ArgoCD, Helm' },
      { icon: '🏗', label: 'Architecture', items: 'Scalable microservices, event-driven architectures, high-availability systems' },
      { icon: '🏆', label: 'Leadership', items: 'Hiring, mentoring, building high-performance engineering teams' },
      { icon: '⚡', label: 'AI Tools', items: 'GitHub Copilot, OpenAI tools, Prompt Engineering' },
      { icon: '🔄', label: 'Process', items: 'Scrum, Kanban, CI/CD Pipelines, stakeholder management' },
      { icon: '🔒', label: 'Compliance', items: 'ISO27001, SOC 2, data governance, risk management' },
    ],
  },
  about: {
    title: 'About',
    bio: 'CTO at Avokaado. I plan, lead teams, write code, and deploy — across the full stack and infrastructure. Background in backend engineering, cloud infrastructure (Azure, Google Cloud, AWS), and AI systems. Building software professionally since 2018.',
    education: [
      { year: '2016', text: 'BSc, Tallinn University of Technology — Thesis: Implementation of Scrumban in a small software development company' },
      { year: '2018', text: 'MSc, Tallinn University of Technology — Thesis: Topic patterns extraction from legal texts' },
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
