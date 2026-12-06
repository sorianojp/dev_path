export interface CareerPath {
  slug: string;
  shortLabel: string;
  title: string;
  tagline: string;
  description: string;
  accentColor: string;
  courseSlugs: string[];
}

export const CAREER_PATHS: CareerPath[] = [
  {
    slug: 'frontend-developer',
    shortLabel: 'Frontend',
    title: 'Frontend Web Developer',
    tagline: 'HTML → CSS → Tailwind → JavaScript → Git',
    description:
      'Go from zero to building accessible, responsive, modern web interfaces with Tailwind CSS, JavaScript, and clean Git workflows.',
    accentColor: '#2563eb',
    courseSlugs: [
      'html-fundamentals',
      'css-layout',
      'tailwind-ui',
      'javascript-essentials',
      'git-essentials',
    ],
  },
  {
    slug: 'modern-react-typescript',
    shortLabel: 'React & Next.js',
    title: 'Modern React, Next.js & Node.js Engineer',
    tagline: 'JS → TypeScript → React → Next.js → Node.js → DSA',
    description:
      'Build type-safe full-stack web applications with TypeScript 5, React 19, Next.js App Router, Node.js 20, and interview-ready algorithms.',
    accentColor: '#0284c7',
    courseSlugs: [
      'javascript-essentials',
      'typescript-essentials',
      'react-fundamentals',
      'nextjs-fullstack',
      'nodejs-essentials',
      'dsa-fundamentals',
    ],
  },
  {
    slug: 'fullstack-web-developer',
    shortLabel: 'Laravel & PHP',
    title: 'Laravel & Full-Stack PHP Engineer',
    tagline: 'HTML → CSS → SQL → PHP 8 → Laravel → Git',
    description:
      'Master rapid full-stack web product development with relational SQL databases, modern PHP 8, Eloquent, and Laravel.',
    accentColor: '#4f46e5',
    courseSlugs: [
      'html-fundamentals',
      'css-layout',
      'sql-essentials',
      'php-essentials',
      'laravel-fullstack',
      'git-essentials',
    ],
  },
  {
    slug: 'ai-application-engineer',
    shortLabel: 'AI & LLMs',
    title: 'AI Application & LLM Engineer',
    tagline: 'Python → TypeScript → PostgreSQL → AI Engineering',
    description:
      'Ship production AI apps with structured LLM outputs, tool calling, vector RAG retrieval, automated evals, and safe guardrails.',
    accentColor: '#db2777',
    courseSlugs: [
      'python-fundamentals',
      'typescript-essentials',
      'postgresql-design',
      'ai-engineering',
    ],
  },
  {
    slug: 'scalable-backend-architect',
    shortLabel: 'Backend & Go',
    title: 'Scalable Backend & System Design Engineer',
    tagline: 'Go → PostgreSQL → Docker → System Design → DSA',
    description:
      'Build high-throughput concurrent Go services, tune relational databases with indexes and MVCC, containerize with Docker, and architect distributed systems.',
    accentColor: '#7c3aed',
    courseSlugs: [
      'go-fundamentals',
      'postgresql-design',
      'docker-essentials',
      'system-design-fundamentals',
      'dsa-fundamentals',
    ],
  },
  {
    slug: 'cloud-devops-engineer',
    shortLabel: 'Cloud & DevOps',
    title: 'Cloud, Linux & DevOps Engineer',
    tagline: 'Git → Linux CLI → Docker → Cloud & DevOps',
    description:
      'Master Linux server administration, Bash automation, multi-stage Docker containers, CI/CD pipelines, and production cloud infrastructure.',
    accentColor: '#0ea5e9',
    courseSlugs: [
      'git-essentials',
      'linux-cli',
      'docker-essentials',
      'cloud-devops',
    ],
  },
  {
    slug: 'cybersecurity-engineer',
    shortLabel: 'Cybersecurity',
    title: 'Cybersecurity & AppSec Engineer',
    tagline: 'Linux CLI → Git → SQL → Cybersecurity',
    description:
      'Learn defensive engineering, OWASP Top 10 mitigation, Linux hardening, SQL injection prevention, and secure web authentication.',
    accentColor: '#dc2626',
    courseSlugs: [
      'linux-cli',
      'git-essentials',
      'sql-essentials',
      'cybersecurity-essentials',
    ],
  },
  {
    slug: 'systems-programming',
    shortLabel: 'C, C++ & Rust',
    title: 'Systems Programming Engineer',
    tagline: 'Git → C → C++ → Rust',
    description:
      'Master low-level memory and pointers in C, Modern C++ abstractions with RAII, and fearless memory safety with Rust.',
    accentColor: '#ea580c',
    courseSlugs: [
      'git-essentials',
      'c-fundamentals',
      'cpp-fundamentals',
      'rust-fundamentals',
    ],
  },
  {
    slug: 'mobile-app-developer',
    shortLabel: 'Flutter',
    title: 'Cross-Platform Mobile Developer (Flutter)',
    tagline: 'Git → OOP → Flutter & Dart → SQL',
    description:
      'Build fast, responsive iOS and Android apps from a single Dart codebase with clean state management, REST APIs, and local persistence.',
    accentColor: '#0284c7',
    courseSlugs: [
      'git-essentials',
      'oop-fundamentals',
      'flutter-dart',
      'sql-essentials',
    ],
  },
  {
    slug: 'android-kotlin-developer',
    shortLabel: 'Android (Kotlin)',
    title: 'Android Mobile Developer (Kotlin)',
    tagline: 'Git → OOP → SQL → Kotlin & Android',
    description:
      'Build native Android apps with Kotlin, Jetpack Compose, coroutines, Room persistence, and Play Store release engineering.',
    accentColor: '#16a34a',
    courseSlugs: [
      'git-essentials',
      'oop-fundamentals',
      'sql-essentials',
      'kotlin-android',
    ],
  },
  {
    slug: 'enterprise-oop-engineer',
    shortLabel: 'Java & C#',
    title: 'Enterprise & OOP Engineer',
    tagline: 'Git → OOP → Java 21 → C# / .NET',
    description:
      'Build scalable, testable enterprise architectures using Git workflows, SOLID object-oriented design, Java 21, and C# / .NET.',
    accentColor: '#7e22ce',
    courseSlugs: [
      'git-essentials',
      'oop-fundamentals',
      'java-fundamentals',
      'csharp-fundamentals',
    ],
  },
  {
    slug: 'data-and-backend',
    shortLabel: 'Data & SQL',
    title: 'Data & Backend Foundations',
    tagline: 'SQL → PostgreSQL → Python 3',
    description:
      'Query relational datasets, design indexed PostgreSQL schemas, and automate data workflows with Python 3 directly in your browser.',
    accentColor: '#059669',
    courseSlugs: [
      'sql-essentials',
      'postgresql-design',
      'python-fundamentals',
    ],
  },
];
