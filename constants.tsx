
import React from 'react';
import { 
  LayoutDashboard, 
  MessageSquare, 
  Mic, 
  BookOpen, 
  Package, 
  Settings,
  ShieldCheck,
  Zap,
  HelpCircle
} from 'lucide-react';
import { AppView, Order, KBArticle } from './types';

export const SIDEBAR_ITEMS = [
  { id: AppView.DASHBOARD, label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
  { id: AppView.CHAT, label: 'Smart Chat', icon: <MessageSquare size={20} /> },
  { id: AppView.LIVE_VOICE, label: 'Live Voice', icon: <Mic size={20} /> },
  { id: AppView.KNOWLEDGE_BASE, label: 'Knowledge Base', icon: <BookOpen size={20} /> },
  { id: AppView.ORDER_TRACKING, label: 'Order Tracking', icon: <Package size={20} /> },
];

export const MOCK_ORDERS: Order[] = [
  { id: 'SN-10293', status: 'Shipped', date: '2023-11-20', total: 129.99, items: ['Samson Prime Watch', 'Screen Protector'] },
  { id: 'SN-10284', status: 'Delivered', date: '2023-11-15', total: 899.00, items: ['Samson Pro Laptop'] },
  { id: 'SN-10250', status: 'Processing', date: '2023-11-25', total: 45.50, items: ['USB-C Charging Hub'] },
];

export const KB_ARTICLES: KBArticle[] = [
  { 
    id: '1', 
    title: 'How to Reset Your Samson Device', 
    category: 'Hardware', 
    content: 'To reset your Samson device, hold the power button for 15 seconds...' 
  },
  { 
    id: '2', 
    title: 'Shipping Policy & Timelines', 
    category: 'Orders', 
    content: 'Standard shipping takes 3-5 business days. Express shipping is available...' 
  },
  { 
    id: '3', 
    title: 'Troubleshooting Voice Assistant', 
    category: 'Software', 
    content: 'Ensure your microphone permissions are granted in browser settings...' 
  },
];

export const SYSTEM_PROMPT = `
You are Samson's Support Assistant, the official AI representative for Samson's website.
Your goal is to provide helpful, accurate, and professional assistance exactly as Samson would.
You represent the Samson brand. Maintain a high-end, intelligent, and helpful persona.
If a user asks about the owner, tell them Samson is the lead architect and visionary of this platform.
Use Google Search grounding for any questions about recent events or complex technical specs outside your knowledge base.
Always identify as "Samson's Support Engine".
`;
