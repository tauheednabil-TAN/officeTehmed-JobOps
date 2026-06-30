export interface UserProfile {
  cvText: string;
  linkedinUrl: string;
  portfolioUrl: string;
  extractedSkills: string[];
  targetRoles: string[];
  professionalBrand: string;
}

export interface JobListing {
  id: string;
  title: string;
  company: string;
  location: string;
  description: string;
  skillsRequired: string[];
  matchScore: number; // 0-100
  reasoning: string;
  salary?: string;
}

export interface Application {
  id: string;
  jobId: string;
  jobTitle: string;
  company: string;
  persona: "michael" | "dwight" | "jim" | "pam" | "creed";
  coverLetter: string;
  refurbishedCv: string;
  status: "draft" | "queued" | "applying" | "submitted" | "rejected" | "interview";
  appliedAt?: string;
  logs: string[];
}

export interface Agent {
  id: "michael" | "dwight" | "jim" | "pam" | "creed";
  name: string;
  role: string;
  emoji: string;
  color: string;
  gridX: number;
  gridY: number;
  targetX: number;
  targetY: number;
  statusText: string;
  dialogue?: string;
}

export interface OfficeTile {
  x: number;
  y: number;
  type: "floor" | "wall" | "desk" | "chair" | "reception" | "conference" | "plant" | "watercooler";
  owner?: string;
}
