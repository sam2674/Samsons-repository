
export type MessageRole = 'user' | 'assistant' | 'system';

export interface Message {
  id: string;
  role: MessageRole;
  text: string;
  timestamp: Date;
  groundingLinks?: { title: string; uri: string }[];
}

export enum AppView {
  DASHBOARD = 'DASHBOARD',
  CHAT = 'CHAT',
  LIVE_VOICE = 'LIVE_VOICE',
  KNOWLEDGE_BASE = 'KNOWLEDGE_BASE',
  ORDER_TRACKING = 'ORDER_TRACKING'
}

export interface Order {
  id: string;
  status: 'Processing' | 'Shipped' | 'Delivered' | 'Returned';
  date: string;
  total: number;
  items: string[];
}

export interface KBArticle {
  id: string;
  title: string;
  category: string;
  content: string;
}
