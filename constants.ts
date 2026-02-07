import { 
  MessageSquare, Image as ImageIcon, FileText, Languages, 
  Mic, Code, Sparkles, UserCircle, BookOpen, PenTool, 
  Briefcase, Mail, Feather, Layout, Search, Music, 
  FileCode, ShieldCheck, Moon, Heart, Coffee, Globe,
  Video, Film, FileCheck, Headphones, Speaker, Download,
  ScanText, FileDigit, Printer, Zap, BrainCircuit, 
  Lightbulb, Calculator, GraduationCap, Receipt, CreditCard
} from 'lucide-react';
import { Tool, ToolCategory, ToolInput, PricingPlan } from './types';

export const APP_NAME = "Iqra Digital AI";
export const APP_LOGO = "https://file.aiquickdraw.com/imgcompressed/img/compressed_865c67a6272395814a2b24958ecbe522.webp";

export const LANGUAGES = [
  { code: 'en', name: 'English', native: 'English' },
  { code: 'hi', name: 'Hindi', native: 'हिन्दी' },
  { code: 'ur', name: 'Urdu', native: 'اردو' },
  { code: 'ar', name: 'Arabic', native: 'العربية' },
  { code: 'es', name: 'Spanish', native: 'Español' },
  { code: 'fr', name: 'French', native: 'Français' },
  { code: 'ru', name: 'Russian', native: 'Русский' },
  { code: 'id', name: 'Indonesian', native: 'Bahasa Indonesia' },
  { code: 'tr', name: 'Turkish', native: 'Türkçe' },
  { code: 'bn', name: 'Bengali', native: 'বাংলা' },
  { code: 'zh', name: 'Chinese', native: '中文' },
];

export const VOICE_ARTISTS = [
  { id: 'Puck', name: 'Aarav (आरव)', gender: 'Male', style: 'Energetic & Clear', desc: 'Best for storytelling and explaining.' },
  { id: 'Charon', name: 'Vikram (विक्रम)', gender: 'Male', style: 'Deep & Serious', desc: 'Perfect for news, documentaries, and serious tones.' },
  { id: 'Kore', name: 'Sana (सना)', gender: 'Female', style: 'Calm & Soothing', desc: 'Ideal for meditation, poetry, and relaxation.' },
  { id: 'Fenrir', name: 'Kabir (کبیر)', gender: 'Male', style: 'Bold & Strong', desc: 'Great for motivation and confident speeches.' },
  { id: 'Zephyr', name: 'Priya (प्रيا)', gender: 'Female', style: 'Friendly & Soft', desc: 'Best for customer service and casual chat.' },
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'free',
    name: 'Free Starter',
    price: '₹0',
    features: ['10 Basic Tools Daily', '3 Image Generations', 'Standard Speed', 'No Video Generation'],
    color: 'bg-gray-700'
  },
  {
    id: 'pro',
    name: 'Basic Pro',
    price: '₹49/mo',
    features: ['Unlimited Basic Tools', '50 Image Generations', 'PDF Tool Access', 'Priority Speed'],
    isPopular: true,
    color: 'bg-emerald-600'
  },
  {
    id: 'max',
    name: 'Enterprise AI',
    price: '₹149/mo',
    features: ['Unlimited Everything', 'Video Generation (Veo 3)', '4K Output Quality', 'Studio TTS Artists', 'Early Access Features'],
    color: 'bg-gold-500'
  }
];

const styleInput: ToolInput = { name: 'style', label: 'Style', type: 'select', options: ['Realistic', 'Cinematic', 'Anime', '3D Render', 'Islamic Art', 'Oil Painting', 'Cyberpunk'], defaultValue: 'Realistic' };
const qualityInput: ToolInput = { name: 'quality', label: 'Quality', type: 'select', options: ['Standard', 'HD', 'Ultra 4K'], defaultValue: 'HD' };
const ratioInput: ToolInput = { name: 'ratio', label: 'Aspect Ratio', type: 'select', options: ['1:1 (Square)', '16:9 (Landscape)', '9:16 (Portrait)'], defaultValue: '1:1 (Square)' };
const languageInput: ToolInput = { name: 'language', label: 'Output Language', type: 'select', options: LANGUAGES.map(l => l.name), defaultValue: 'English' };

export const TOOLS: Tool[] = [
  {
    id: 'islamic-assistant',
    name: 'Quran & Hadith Assistant',
    description: 'Get guidance based on Quran and authentic Hadith sources.',
    icon: BookOpen,
    category: ToolCategory.ISLAMIC,
    route: '/tool/islamic-assistant',
    outputType: 'text',
    isPremium: false,
    inputs: [
      { name: 'query', label: 'Your Question', type: 'textarea', placeholder: 'Ask about a verse, hadith, or topic...' },
      languageInput
    ]
  },
  {
    id: 'whatsapp-invoice-gen',
    name: 'WhatsApp Invoice Gen',
    description: 'Generate high-end professional invoices with UPI support and custom document headers.',
    icon: Receipt,
    category: ToolCategory.BUSINESS,
    route: '/tool/whatsapp-invoice-gen',
    isPremium: true,
    outputType: 'pdf',
    inputs: [
      { name: 'doc_intent', label: 'Document Type', type: 'select', options: ['Invoice', 'Request', 'Warning', 'Welcome Message'], defaultValue: 'Invoice' },
      { name: 'biz_name', label: 'Your Business Name', type: 'text', placeholder: 'e.g. Iqra Solutions' },
      { name: 'biz_type', label: 'Business Category', type: 'select', options: ['General Retail', 'E-commerce', 'Wholesale / Distribution', 'Professional Services', 'Healthcare / Medical', 'Education / Courses'], defaultValue: 'General Retail' },
      { name: 'upi_id', label: 'Your UPI ID (For Payments)', type: 'text', placeholder: 'e.g. user@okaxis' },
      { name: 'client_name', label: 'Client Name', type: 'text', placeholder: 'e.g. John Doe' },
      { name: 'client_whatsapp', label: 'Client WhatsApp No.', type: 'text', placeholder: 'e.g. +91 9876543210' },
      { name: 'items', label: 'Items (Description, Qty, Price)', type: 'textarea', placeholder: 'Logo Design, 1, 500\nSEO Audit, 1, 1200' },
      { name: 'tax', label: 'Tax % (Optional)', type: 'text', placeholder: 'e.g. 18' },
      { name: 'currency', label: 'Currency', type: 'select', options: ['₹ INR', '$ USD', '€ EUR', '£ GBP', 'AED'], defaultValue: '₹ INR' },
      languageInput
    ]
  },
  {
    id: 'image-gen',
    name: 'Studio Image Gen',
    description: 'Turn text into stunning high-quality images.',
    icon: ImageIcon,
    category: ToolCategory.GENERATION,
    route: '/tool/image-gen',
    isPremium: true,
    outputType: 'image',
    inputs: [
      { name: 'prompt', label: 'Image Description', type: 'textarea', placeholder: 'A futuristic city of gold and emerald...' },
      styleInput,
      qualityInput,
      ratioInput
    ]
  },
  {
    id: 'text-to-video',
    name: 'Veo 3 Video Engine',
    description: 'Generate short cinematic video clips from text prompts.',
    icon: Video,
    category: ToolCategory.VIDEO,
    route: '/tool/text-to-video',
    isPremium: true,
    outputType: 'video',
    inputs: [
      { name: 'prompt', label: 'Scene Description', type: 'textarea', placeholder: 'A drone shot of a mountain range...' },
      styleInput
    ]
  },
  {
    id: 'smart-pdf-gen',
    name: 'Universal PDF Generator',
    description: 'Analyze images or text to generate professional PDFs with the PDFLayer API.',
    icon: FileDigit,
    category: ToolCategory.PDF,
    route: '/tool/smart-pdf-gen',
    isPremium: true,
    outputType: 'pdf',
    inputs: [
      { name: 'title', label: 'Document Title', type: 'text', placeholder: 'e.g. Annual Report 2024' },
      { name: 'source_image', label: 'Upload Image for Analysis (Optional)', type: 'file', accept: 'image/*', placeholder: 'Upload a bill, sketch or doc to digitize' },
      { name: 'content', label: 'Content Instructions', type: 'textarea', placeholder: 'Describe what you want to generate in the PDF...' },
      { name: 'style', label: 'Document Style', type: 'select', options: ['Professional Report', 'Invoice / Bill', 'Product Catalogue', 'Academic Paper', 'Creative Story'], defaultValue: 'Professional Report' },
      { name: 'numPages', label: 'Pages', type: 'select', options: ['1 Page', '2 Pages', '3 Pages'], defaultValue: '1 Page' },
      languageInput
    ]
  },
  {
    id: 'text-to-voice',
    name: 'AI Studio Voice',
    description: 'Generate ultra-realistic Human-like speech with emotional tones.',
    icon: Speaker,
    category: ToolCategory.AUDIO,
    route: '/tool/text-to-voice',
    isPremium: true,
    outputType: 'audio',
    inputs: [
      { name: 'text', label: 'Text to Speak', type: 'textarea', placeholder: 'Enter text here...' },
      { name: 'voice_tone', label: 'Select Tone', type: 'select', options: ['Professional', 'Cheerful', 'Calm & Soothing', 'Bold & Narrative', 'Sad / Soft'], defaultValue: 'Professional' }
    ]
  },
  {
    id: 'code-gen',
    name: 'Pro Code Generator',
    description: 'Generate clean code in any language.',
    icon: Code,
    category: ToolCategory.CODING,
    route: '/tool/code-gen',
    isPremium: false,
    outputType: 'code',
    inputs: [
      { name: 'description', label: 'Functionality', type: 'textarea', placeholder: 'A React component for a Navbar...' },
      { name: 'language', label: 'Language', type: 'select', options: ['Python', 'JavaScript', 'TypeScript', 'Java', 'C++'], defaultValue: 'Python' }
    ]
  }
];