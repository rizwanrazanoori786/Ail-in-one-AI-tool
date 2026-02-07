
import { LucideIcon } from 'lucide-react';

export enum ToolCategory {
  CHAT = 'Chat',
  GENERATION = 'Image & Media',
  VIDEO = 'Video Generation',
  AUDIO = 'Voice & Music',
  WRITING = 'Text & Writing',
  UTILITY = 'Utility & Productivity',
  ISLAMIC = 'Islamic AI',
  CODING = 'Developer',
  BUSINESS = 'Business & Marketing',
  PDF = 'PDF & Docs',
  PRIME_SUITE = 'Prime AI Suite'
}

export type InputType = 'text' | 'textarea' | 'select' | 'toggle' | 'file' | 'slider';
export type OutputType = 'text' | 'image' | 'video' | 'audio' | 'pdf' | 'code';

export interface ToolInput {
  name: string;
  label: string;
  type: InputType;
  placeholder?: string;
  options?: string[]; // For select inputs
  min?: number; // For slider
  max?: number; // For slider
  step?: number; // For slider
  defaultValue?: string | boolean | number;
  accept?: string; // For file input
}

export interface Tool {
  id: string;
  name: string;
  description: string;
  icon: LucideIcon;
  category: ToolCategory;
  route: string;
  inputs: ToolInput[];
  outputType: OutputType;
  isPremium?: boolean;
  isNew?: boolean;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
  isError?: boolean;
}

export interface UserProfile {
  name: string;
  email: string;
  avatarUrl?: string;
  isPremium: boolean;
  plan: 'Free' | 'Pro' | 'Enterprise';
  credits: number;
}

export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  features: string[];
  isPopular?: boolean;
  color: string;
}
