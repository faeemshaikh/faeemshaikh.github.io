export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface ImpactMetric {
  id: string;
  value: string;
  label: string;
  context: string;
}

export interface ExperienceHighlight {
  text: string;
  emphasis?: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  shortCompany: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  highlights: ExperienceHighlight[];
  stack: string[];
}

export interface SkillCategory {
  id: string;
  name: string;
  description: string;
  skills: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  year: string;
  honors: {
    id: string;
    rank: string;
    title: string;
    detail: string;
  }[];
}

export interface FocusArea {
  id: string;
  title: string;
  detail: string;
  domain: string;
}

export const PROFILE = {
  name: 'Faeem Shaikh',
  domain: 'https://faeemshaikh.github.io',
  headline: 'Faeem Shaikh',
  subheadline:
    'Senior Software Engineer | 10+ Years Building Distributed Systems, Cloud Platforms & Agentic AI Workflows',
  email: 'faeemshaikh123@gmail.com',
  emailSubject: 'Hello Faeem',
  phone: '+91-7795217424',
  location: 'Bangalore, India',
  resumePath: '/Faeem_Shaikh_Resume.pdf',
  resumeFilename: 'Faeem_Shaikh_Resume.pdf',
  // Update this placeholder URL with your exact LinkedIn profile handle before deploying
  linkedinUrl: 'https://www.linkedin.com/in/faeem-shaikh',
} as const;

export const NAV_ITEMS: NavItem[] = [
  { id: 'about', label: 'About', href: '#about' },
  { id: 'impact', label: 'Impact', href: '#impact' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'education', label: 'Education', href: '#education' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const TRUST_COMPANIES: string[] = [
  'Google',
  'Microsoft',
  'Pure Storage',
  'VMware',
  'Mentor Graphics',
];

export const CORE_FOCUS_AREAS: FocusArea[] = [
  {
    id: 'cloud-security',
    title: 'Cloud Security & Architecture',
    detail: 'VPC-SC security perimeters, cross-tier API hardening, and high-availability cloud systems.',
    domain: 'GCP · Azure',
  },
  {
    id: 'telemetry',
    title: 'Distributed Telemetry',
    detail: 'High-throughput ingestion pipelines, event loss tracking, and automated onboarding config generation.',
    domain: 'Fabric · Kusto',
  },
  {
    id: 'diagnostics',
    title: 'Systems Diagnostics',
    detail: 'Client-server FlashBlade analyzers, structured log pipelines, and instant test bed orchestration.',
    domain: 'Go · Python · Java',
  },
  {
    id: 'agentic',
    title: 'Agentic Engineering',
    detail: 'Autonomous telemetry log analysis, Copilot plugins, and GEfG operational workflows for rapid triage.',
    domain: 'Copilot · GEfG',
  },
];

export const IMPACT_METRICS: ImpactMetric[] = [
  {
    id: 'tenure',
    value: '10+ Years',
    label: 'Systems & Cloud Reliability',
    context: 'Software Architecture, Distributed Systems & Cloud Reliability',
  },
  {
    id: 'catalyst',
    value: '70% Faster',
    label: 'FlashBlade Diagnostics',
    context: 'Diagnostic runtime reduction on Pure Storage FlashBlade (Catalyst)',
  },
  {
    id: 'fabric',
    value: '15 Hrs Saved',
    label: 'Per Certified Onboarding',
    context: 'Per onboarding via automated Microsoft Fabric telemetry config generation',
  },
  {
    id: 'pmo',
    value: '8 Hrs Saved',
    label: 'Per Release Cycle',
    context: 'Per release cycle via Instant Test Bed in VMware Patch Management Orchestrator',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'google',
    company: 'Google IT Services India Pvt Ltd',
    shortCompany: 'Google',
    role: 'Senior Software Engineer, SRE',
    period: 'Aug 2026 – Present',
    location: 'Bangalore, India',
    summary:
      'Hardening cloud network perimeters, standardizing Gemini Enterprise incident response, and resolving high-severity storage and monitoring reliability issues.',
    highlights: [
      {
        emphasis: 'VPC Service Controls (VPC-SC)',
        text: 'Engineered and enforced VPC Service Controls (VPC-SC) security perimeters to harden cross-tier API communication across cloud projects.',
      },
      {
        emphasis: 'Gemini Enterprise for Google (GEfG)',
        text: 'Co-authored on-call operational playbooks for Gemini Enterprise for Google (GEfG), standardizing incident triage and accelerating resolution.',
      },
      {
        emphasis: 'Production Reliability',
        text: 'Resolved critical production defects across monitoring services, storage/disk space management, and annealing processes.',
      },
    ],
    stack: ['GCP', 'VPC-SC', 'GEfG', 'Monitoring & Alerting', 'On-Call / Incident Management'],
  },
  {
    id: 'microsoft',
    company: 'Microsoft India Pvt Ltd',
    shortCompany: 'Microsoft',
    role: 'Senior Software Engineer',
    period: 'Jan 2025 – Aug 2026',
    location: 'Bangalore, India',
    summary:
      'Scaled Microsoft Fabric telemetry reliability, automated Certified Events onboarding, and built agentic workflows for live-site incident mitigation.',
    highlights: [
      {
        emphasis: '~15 developer hours saved per onboarding',
        text: 'Automated MA config generation for Certified Events onboarding on Microsoft Fabric, saving ~15 developer hours per onboarding.',
      },
      {
        emphasis: 'Azure Telemetry Pipelines',
        text: 'Built platform-level event loss tracking across Azure telemetry pipelines and standardized Workspace Monitoring ingestion patterns.',
      },
      {
        emphasis: 'Autonomous Agentic Workflows',
        text: 'Designed custom Microsoft Copilot plugins and autonomous agentic workflows to analyze Azure telemetry logs, suggest validation rules, and accelerate live-site incident mitigation as DRI/on-call engineer.',
      },
    ],
    stack: ['Azure', 'Microsoft Copilot Plugins', 'Agentic Workflows', 'Distributed Systems', 'CI/CD'],
  },
  {
    id: 'pure-storage',
    company: 'Pure Storage India Pvt. Ltd.',
    shortCompany: 'Pure Storage',
    role: 'Member of Technical Staff',
    period: 'Mar 2022 – Apr 2024',
    location: 'Bangalore, India',
    summary:
      'Architected Catalyst diagnostics for enterprise FlashBlade arrays, accelerating Sev-1 triage by 70% and delivering executive feature telemetry.',
    highlights: [
      {
        emphasis: 'Catalyst — 70% faster run duration',
        text: 'Built Catalyst, a client-server FlashBlade diagnostics tool that identified production Sev-1 issues immediately and reduced run duration by 70%.',
      },
      {
        emphasis: 'Structured Log Intelligence',
        text: 'Engineered log parsers into structured databases, automated symptom checks/remediation, and built "Follow Your Feature" usage analytics for executives.',
      },
    ],
    stack: ['Golang', 'Python', 'PostgreSQL', 'DuckDB', 'gRPC', 'System Design'],
  },
  {
    id: 'vmware',
    company: 'VMware India Pvt. Ltd.',
    shortCompany: 'VMware',
    role: 'Member of Technical Staff',
    period: 'Jul 2020 – Oct 2021',
    location: 'Bangalore, India',
    summary:
      'Built Patch Management Orchestrator (PMO) for VMware Cloud Foundation, cutting release validation cycle times by 8 hours via Instant Test Bed integration.',
    highlights: [
      {
        emphasis: 'PMO (Patch Management Orchestrator)',
        text: 'Built PMO (Patch Management Orchestrator) to automate triage pipelines, validation tracking, and bundle releases for VMware Cloud Foundation (VCF).',
      },
      {
        emphasis: '8 hours saved per cycle',
        text: 'Implemented Instant Test Bed usage in PMO, saving 8 hours of runtime per cycle, and documented ESXi/VC upgrade processes.',
      },
    ],
    stack: ['Java', 'Spring Boot', 'Microservices', 'CI/CD', 'Jenkins'],
  },
  {
    id: 'mentor-graphics',
    company: 'Mentor Graphics India Pvt. Ltd.',
    shortCompany: 'Mentor Graphics',
    role: 'Associate Lead Developer',
    period: 'Sep 2017 – Jul 2020',
    location: 'Bangalore, India',
    summary:
      'Delivered high-performance data adaptors for Capital Bridges and led engineering velocity initiatives as Scrum Master.',
    highlights: [
      {
        emphasis: 'Capital Bridges Adaptors',
        text: 'Built KBL, XML, and DSI adaptors for Capital Bridges; optimized import/export performance bottlenecks.',
      },
      {
        emphasis: 'Agile Delivery & Quality',
        text: 'Served as Scrum Master, streamlining code reviews, Jenkins sanity testing, and agile delivery.',
      },
    ],
    stack: ['Java', 'C++', 'Hibernate', 'JPA', 'Jenkins', 'Git'],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    name: 'Languages',
    description: 'Systems and backend languages used across cloud services, high-throughput parsers, and enterprise tooling.',
    skills: ['Java', 'Golang', 'Python', 'C', 'C++'],
  },
  {
    id: 'backend',
    name: 'Backend & Distributed Systems',
    description: 'Core architecture frameworks, RPC protocols, and foundational distributed engineering patterns.',
    skills: ['Spring Boot', 'Hibernate', 'JPA', 'JDBC', 'gRPC', 'Microservices', 'System Design', 'DSA'],
  },
  {
    id: 'cloud',
    name: 'Cloud & Reliability',
    description: 'Production security perimeters, observability, release automation, and high-reliability on-call operations.',
    skills: ['GCP', 'Azure', 'VPC-SC', 'CI/CD', 'Monitoring & Alerting', 'On-Call / Incident Management', 'Jenkins'],
  },
  {
    id: 'ai',
    name: 'AI & Agentic Engineering',
    description: 'Production agentic workflows, custom Copilot plugins, and operational AI tooling for rapid incident triage.',
    skills: ['Agentic Workflows', 'Google Jetski', 'Microsoft Copilot Plugins', 'GEfG'],
  },
  {
    id: 'databases',
    name: 'Databases & Tools',
    description: 'Relational and analytical storage engines paired with version control and engineering workflow systems.',
    skills: ['PostgreSQL', 'MS SQL', 'DuckDB', 'Git', 'Bitbucket', 'Jira', 'TFS'],
  },
];

export const EDUCATION: EducationItem = {
  degree: 'B.Tech in Information Technology',
  institution: 'National Institute of Technology Karnataka (NITK), Surathkal',
  location: 'Surathkal, Karnataka',
  year: '2015',
  honors: [
    {
      id: 'iit-jee',
      rank: 'AIR 5981',
      title: 'IIT-JEE 2011',
      detail: 'All India Rank 5981 in the Joint Entrance Examination across India.',
    },
    {
      id: 'aieee',
      rank: 'AIR 6391',
      title: 'AIEEE 2011',
      detail: 'All India Rank 6391 in the All India Engineering Entrance Examination.',
    },
    {
      id: 'scholarship',
      rank: 'Top 40 / 10,000+',
      title: 'Merit Coaching Selection',
      detail: 'Selected among the top 40 out of 10,000+ students for free IIT-JEE coaching.',
    },
  ],
};
