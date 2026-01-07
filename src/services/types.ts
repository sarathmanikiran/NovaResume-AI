export interface ResumeData {
  fullName: string;
  targetRole: string;
  contact: {
    email: string;
    phone: string;
    linkedin: string;
    location: string;
  };
  summary: string;
  skills: string[];
  experience: {
    company: string;
    role: string;
    duration: string;
    bullets: string[];
  }[];
  education: {
    institution: string;
    degree: string;
    year: string;
  }[];
  projects: {
    name: string;
    description: string;
    techStack: string[];
  }[];
}

export interface AtsResult {
  score: number;
  keywordsMissing: string[];
  suggestions: string[];
  summaryFeedback: string;
  strengthLevel: 'Low' | 'Medium' | 'High' | 'Elite';
}

export type AppView = 'home' | 'create' | 'upgrade' | 'linkedin' | 'preview' | 'magic' | 'analyze' | 'about';
