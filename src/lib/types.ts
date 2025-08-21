export interface User {
  id: string;
  name: string;
  email: string;
}

export interface Chat {
  id: string;
  title: string;
  createdAt: Date;
  lastMessage?: string;
}

export interface UserMessage {
  id: string;
  type: 'user';
  content: string;
  timestamp: Date;
}

export interface AIMessage {
  id: string;
  type: 'ai';
  content: string;
  timestamp: Date;
}

export interface CandidateResultsData {
  id: string;
  type: 'candidate-results';
  candidates: Candidate[];
  totalCount: number;
  searchQuery: string;
  timestamp: Date;
}

export interface Candidate {
  id: string;
  name: string;
  currentPosition: string;
  company: string;
  location: string;
  avatar: string;
  skills: string[];
  experience: string;
  education: string;
  email: string;
  linkedin?: string;
}

export type Message = UserMessage | AIMessage | CandidateResultsData;