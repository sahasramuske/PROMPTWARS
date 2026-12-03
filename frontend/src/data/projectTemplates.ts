import { ProjectTemplate } from '../types/career';

export const PROJECT_TEMPLATES: ProjectTemplate[] = [
  {
    id: 'proj-numpy-eda',
    title: 'Student Performance & Placement EDA Toolkit',
    difficulty: 'Beginner',
    careerIds: ['ai-engineer', 'ml-engineer', 'data-scientist'],
    problemStatement:
      'Raw academic and placement datasets contain missing entries and hidden correlations that spreadsheets miss.',
    description:
      'Build a reproducible Python + NumPy + Pandas analysis pipeline with clean summary visualizations and outlier checks.',
    technologies: ['Python', 'NumPy', 'Pandas', 'Data Visualization', 'Jupyter Notebooks'],
    expectedOutcomes: [
      'Clean missing values and standardize multi-column CSV datasets.',
      'Generate 4 clear analytical charts explaining feature correlations.',
      'Publish a well-documented GitHub notebook with key insights.',
    ],
    milestones: [
      'Load and profile dataset distributions using Pandas',
      'Implement NumPy vectorized cleaning & normalization helpers',
      'Create visual correlation & cohort breakdowns',
      'Write concise README with findings and reproduction steps',
    ],
    starterRepoUrl: 'https://github.com/topics/exploratory-data-analysis',
  },
  {
    id: 'proj-rag-study-copilot',
    title: 'Course Notes RAG Q&A Assistant',
    difficulty: 'Intermediate',
    careerIds: ['ai-engineer', 'genai-mlops-engineer', 'fullstack-developer'],
    problemStatement:
      'Students struggle to locate specific formulas and explanations across dozens of lecture PDFs and markdown notes.',
    description:
      'Build a Retrieval-Augmented Generation (RAG) web app that chunks study notes, indexes embeddings, and answers questions with citations.',
    technologies: ['Python', 'FastAPI', 'LLMs & Prompt Engineering', 'RAG & Vector Databases', 'React'],
    expectedOutcomes: [
      'Document ingestion pipeline with chunking & metadata tracking.',
      'Grounded Q&A endpoint returning exact source snippets.',
      'Evaluation set of 15 test questions measuring answer accuracy.',
    ],
    milestones: [
      'Build text/PDF chunker and local embedding index',
      'Implement FastAPI retrieval + Gemini prompt endpoint',
      'Create React chat UI displaying cited source excerpts',
      'Evaluate retrieval hit-rate on 15 sample queries',
    ],
    starterRepoUrl: 'https://github.com/topics/retrieval-augmented-generation',
  },
  {
    id: 'proj-churn-ml-api',
    title: 'Explainable Churn Predictor & FastAPI Service',
    difficulty: 'Intermediate',
    careerIds: ['ml-engineer', 'data-scientist', 'ai-engineer'],
    problemStatement:
      'Predictive models often stay trapped in notebooks instead of serving explainable predictions over an API.',
    description:
      'Train a scikit-learn gradient boosting pipeline with cross-validation, serialize it, and expose predictions via a Dockerized FastAPI service.',
    technologies: ['Python', 'Scikit-learn', 'FastAPI', 'Docker', 'REST APIs'],
    expectedOutcomes: [
      'Reproducible training script logging precision, recall, and ROC-AUC.',
      'Typed FastAPI `/predict` endpoint returning top contributing features.',
      'Containerized image runnable with one Docker command.',
    ],
    milestones: [
      'Explore features and build scikit-learn preprocessing pipeline',
      'Compare baseline vs tuned models with stratified k-fold CV',
      'Wrap trained pipeline in FastAPI with Pydantic validation',
      'Write Dockerfile and pytest smoke tests',
    ],
    starterRepoUrl: 'https://github.com/topics/fastapi-machine-learning',
  },
  {
    id: 'proj-pytorch-vision-classifier',
    title: 'Transfer-Learning Plant Leaf Health Classifier',
    difficulty: 'Advanced',
    careerIds: ['ai-engineer', 'ml-engineer'],
    problemStatement:
      'Early detection of crop diseases is slow without accessible, accurate computer vision inference.',
    description:
      'Fine-tune a pretrained PyTorch vision backbone with data augmentation, confusion-matrix error analysis, and an interactive demo UI.',
    technologies: ['Python', 'PyTorch', 'Deep Learning', 'FastAPI', 'Git'],
    expectedOutcomes: [
      'Fine-tuned model achieving strong validation F1 with augmentation.',
      'Error analysis report on misclassified edge cases.',
      'Live image upload demo showing confidence scores.',
    ],
    milestones: [
      'Prepare train/val/test splits and torchvision transforms',
      'Train baseline ResNet/EfficientNet transfer-learning loop',
      'Analyze confusion matrix and address class imbalance',
      'Export model weights and connect simple upload interface',
    ],
    starterRepoUrl: 'https://github.com/topics/pytorch-image-classification',
  },
  {
    id: 'proj-fullstack-issue-tracker',
    title: 'DevPulse — Full-Stack Sprint & Bug Tracker',
    difficulty: 'Intermediate',
    careerIds: ['fullstack-developer', 'software-developer', 'product-manager'],
    problemStatement:
      'Small student hackathon teams lose track of tasks, blockers, and demo readiness during fast sprints.',
    description:
      'Create a Kanban sprint workspace with React, TypeScript, Tailwind CSS, Express REST APIs, and persistent status filters.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Express', 'REST APIs'],
    expectedOutcomes: [
      'Accessible drag/status transitions and optimistic UI updates.',
      'Validated Express REST endpoints with clean error responses.',
      'Unit tests covering core filtering and state transitions.',
    ],
    milestones: [
      'Design responsive Kanban layout and TypeScript data models',
      'Implement Express REST routes with input validation',
      'Add search, priority filters, and local persistence',
      'Write API & UI tests and deploy demo',
    ],
    starterRepoUrl: 'https://github.com/topics/kanban-board',
  },
  {
    id: 'proj-security-header-auditor',
    title: 'WebGuard — Automated OWASP Header & API Auditor',
    difficulty: 'Intermediate',
    careerIds: ['cybersecurity-analyst', 'cloud-engineer', 'software-developer'],
    problemStatement:
      'Student web apps frequently ship missing CSP headers, permissive CORS, and exposed debug endpoints.',
    description:
      'Build a Python CLI + dashboard report tool that inspects authorized localhost/staging endpoints for common OWASP misconfigurations.',
    technologies: ['Python', 'OWASP Top 10', 'Security Fundamentals', 'Networking Fundamentals', 'Git'],
    expectedOutcomes: [
      'Automated checks for CSP, HSTS, X-Frame-Options, and CORS.',
      'Clear severity-ranked remediation report in Markdown/JSON.',
      'Safe target validation restricting scans to authorized hosts.',
    ],
    milestones: [
      'Implement HTTP header inspection module in Python',
      'Add OWASP-mapped severity rules and remediation advice',
      'Generate structured JSON & Markdown audit reports',
      'Write test suite against mock vulnerable responses',
    ],
    starterRepoUrl: 'https://github.com/topics/owasp-security',
  },
  {
    id: 'proj-cloud-cicd-blueprint',
    title: 'Zero-Downtime Containerized Microservice Pipeline',
    difficulty: 'Intermediate',
    careerIds: ['cloud-engineer', 'genai-mlops-engineer', 'software-developer'],
    problemStatement:
      'Manual deployments break environments and waste developer time when tests are skipped.',
    description:
      'Containerize a two-service API + worker app, automate lint/test/build via GitHub Actions CI/CD, and define IaC templates.',
    technologies: ['Docker', 'CI/CD', 'Linux', 'Terraform', 'Git'],
    expectedOutcomes: [
      'Multi-stage Dockerfile reducing image size significantly.',
      'GitHub Actions workflow running tests on every pull request.',
      'Reproducible Terraform module for staging deployment.',
    ],
    milestones: [
      'Write multi-stage Dockerfile and docker-compose.yml',
      'Add healthcheck endpoint and structured JSON logging',
      'Configure CI workflow for automated lint, test, and image build',
      'Document architecture diagram and rollback runbook',
    ],
    starterRepoUrl: 'https://github.com/topics/github-actions-ci-cd',
  },
  {
    id: 'proj-ux-accessible-redesign',
    title: 'Accessible Campus Transit Case Study & Design System',
    difficulty: 'Beginner',
    careerIds: ['ui-ux-designer', 'product-manager', 'fullstack-developer'],
    problemStatement:
      'Campus shuttle and timetable tools are often cluttered, hard to scan on mobile, and fail WCAG contrast standards.',
    description:
      'Conduct 5 quick peer usability interviews, build a Figma component library, and prototype an accessible mobile-first transit flow.',
    technologies: ['Figma', 'UX Research', 'Wireframing & Prototyping', 'Design Systems', 'Accessibility (WCAG)'],
    expectedOutcomes: [
      'Synthesized user pain points and journey map.',
      'WCAG AA compliant color, typography, and spacing tokens.',
      'Clickable interactive prototype tested with 3 peers.',
    ],
    milestones: [
      'Run 5 short user interviews and define top 3 pain points',
      'Sketch low-fidelity mobile wireframes and navigation flows',
      'Build reusable Figma tokens and accessible UI components',
      'Publish visual case study with before/after rationale',
    ],
    starterRepoUrl: 'https://github.com/topics/design-system',
  },
];
