// Common types used throughout the app

export type User = {
  id: string;
  username: string; // Anonymous username
  joinDate: string;
  preferences?: UserPreferences;
};

export type UserPreferences = {
  notifications: boolean;
  darkMode: boolean;
  fontSize: 'small' | 'medium' | 'large';
};

export type MoodEntry = {
  id: string;
  date: string;
  mood: 'great' | 'good' | 'okay' | 'bad' | 'awful';
  note?: string;
};

export type JournalEntry = {
  id: string;
  date: string;
  title: string;
  content: string;
  tags?: string[];
};

export type Therapist = {
  id: string;
  name: string;
  specialties: string[];
  availability: string;
  rating: number;
  imageUrl: string;
  bio: string;
};

export type Message = {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  timestamp: string;
  read: boolean;
};

export type ResourceCategory = 'articles' | 'videos' | 'exercises' | 'crisis';

export type Resource = {
  id: string;
  title: string;
  description: string;
  category: ResourceCategory;
  url?: string;
  imageUrl?: string;
  content?: string;
};