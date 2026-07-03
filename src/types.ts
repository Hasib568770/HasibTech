export interface ChatMessage {
  id: string;
  role: "user" | "model";
  text: string;
  timestamp: Date;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  status: "Running" | "Completed" | "Completed (Jaiyed Jiddan)";
  period: string;
  description: string;
}

export interface SkillItem {
  name: string;
  level: "Expert" | "Fluent" | "Proficient" | "Native-level" | "Academic";
  category: "AI & Tech" | "Web Development" | "Languages" | "Research & Scholars";
  description: string;
  iconName: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  longDescription?: string;
  tech: string[];
  imageUrl: string;
  liveUrl?: string;
  githubUrl?: string;
}
