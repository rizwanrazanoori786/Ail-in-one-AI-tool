import React, { useState, useEffect } from 'react';
import { Layout } from '../../components/Layout';
import { APP_NAME, APP_LOGO } from '../../constants';
import { Shield, FileText, Info, AlertCircle, RefreshCcw, CheckCircle } from 'lucide-react';

const Legal: React.FC = () => {
  const [activeTab, setActiveTab] = useState('about');

  useEffect(() => {
    window.scrollTo(0,0);
  }, [activeTab]);

  const policies = [
    { id: 'about', label: 'About Us', icon: Info },
    { id: 'privacy', label: 'Privacy Policy', icon: Shield },
    { id: 'terms', label: 'Terms & Conditions', icon: FileText },
    { id: 'refund', label: 'Refund Policy', icon: RefreshCcw },
    { id: 'disclaimer', label: 'Disclaimer', icon: AlertCircle },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'about':
        return (
          <div className="space-y-6 animate-in fade-in duration-500">
             <p className="text-lg leading-relaxed text-gray-300">
               Welcome to <strong>{APP_NAME}</strong>, the ultimate All-in-One AI Platform designed to bridge the gap between modern artificial intelligence and ethical, purposeful productivity. 
             </p>
             <p className="text-gray-400">
               Our mission is to empower users with state-of-the-art generative tools—from image creation and video synthesis to professional code generation—while maintaining a safe, family-friendly, and culturally respectful environment.
             </p>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                   <h3 className="font-bold text-white mb-2 flex items-center gap-2"><CheckCircle size={18} className="text-emerald-500"/> Our Vision</h3>
                   <p className="text-sm text-gray-400">To become the world's most trusted AI assistant that respects cultural values while delivering cutting-edge technology.</p>
                </div>
                <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                   <h3 className="font-bold text-white mb-2 flex items-center gap-2"><CheckCircle size={18} className="text-emerald-500"/> Core Values</h3>
                   <p className="text-sm text-gray-400">Integrity, Innovation, User Privacy, and Ethical AI usage tailored for professional and personal growth.</p>
                </div>
             </div>
             <p className="text-gray-400">
                We specialize in <strong>Islamic AI assistance</strong>, ensuring accurate and respectful knowledge retrieval from Quran and Hadith sources, alongside powerful tools for developers, designers, and content creators.
             </p>
          </div>
        );
      case 'privacy':
        return (
          <div className="space-y-6 animate-in fade-in duration-500 text-gray-300">
            <p><strong>Effective Date:</strong> {new Date().toLocaleDateString()}</p>
            <p>At {APP_NAME}, your privacy is our top priority. This Privacy Policy outlines how we collect, use, and protect your information.</p>
            
            <h3 className="text-xl font-bold text-white mt-4">1. Information We Collect</h3>
            <ul className="list-disc pl-5 space-y-2">
                <li><strong>Personal Information:</strong> When you register, we may collect your name, email address, and profile picture (via Google Sign-In).</li>
                <li><strong>Usage Data:</strong> We collect anonymous data on tool usage to improve app performance and user experience.</li>
                <li><strong>Content Data:</strong> Text prompts, images, and files uploaded for processing are transmitted securely to our AI engines (Gemini, etc.) but are not permanently stored on our servers unless saved by you.</li>
            </ul>

            <h3 className="text-xl font-bold text-white mt-4">2. How We Use Your Information</h3>
            <p>We use the collected data to:</p>
            <ul className="list-disc pl-5 space-y-2">
                <li>Provide and maintain our AI services.</li>
                <li>Manage your account and subscription.</li>
                <li>Communicate with you regarding updates or support.</li>
                <li>Detect and prevent fraudulent or abusive usage.</li>
            </ul>

            <h3 className="text-xl font-bold text-white mt-4">3. Data Security</h3>
            <p>We employ industry-standard encryption (SSL/TLS) to protect your data during transmission. Your passwords and sensitive tokens are never stored in plain text.</p>

            <h3 className="text-xl font-bold text-white mt-4">4. Third-Party Services</h3>
            <p>We utilize trusted third-party services (e.g., Google Firebase, Gemini API) to power our application. These providers have their own privacy policies which we recommend reviewing.</p>

            <h3 className="text-xl font-bold text-white mt-4">5. Contact Us</h3>
            <p>If you have questions about this policy, please contact us via the support section.</p>
          </div>
        );
      case 'terms':
        return (
          <div className="space-y-6 animate-in fade-in duration-500 text-gray-300">
            <p>By accessing or using {APP_NAME}, you agree to be bound by these Terms and Conditions.</p>

            <h3 className="text-xl font-bold text-white mt-4">1. Acceptance of Terms</h3>
            <p>If you do not agree with any part of these terms, you may not use our services. We reserve the right to modify these terms at any time.</p>

            <h3 className="text-xl font-bold text-white mt-4">2. User Conduct</h3>
            <p>You agree NOT to use the app to:</p>
            <ul className="list-disc pl-5 space-y-2">
                <li>Generate illegal, harmful, threatening, abusive, or defamatory content.</li>
                <li>Create sexually explicit material or content that promotes violence.</li>
                <li>Infringe upon the intellectual property rights of others.</li>
                <li>Attempt to reverse engineer or hack the application.</li>
            </ul>

            <h3 className="text-xl font-bold text-white mt-4">3. AI Generated Content</h3>
            <p>Content generated by our AI tools is for general information and creative purposes. We do not guarantee the accuracy, completeness, or uniqueness of the output. You are responsible for verifying any information before use.</p>

            <h3 className="text-xl font-bold text-white mt-4">4. Account Termination</h3>
            <p>We reserve the right to suspend or terminate your account without notice if you violate these terms or engage in prohibited activities.</p>
          </div>
        );
      case 'refund':
        return (
          <div className="space-y-6 animate-in fade-in duration-500 text-gray-300">
             <p>We strive to provide the best AI experience. However, please review our refund policy regarding subscriptions and credit purchases.</p>

             <h3 className="text-xl font-bold text-white mt-4">1. Subscription Refunds</h3>
             <p>Subscription fees for Pro and Premium plans are generally non-refundable. If you cancel your subscription, you will retain access until the end of your current billing cycle.</p>

             <h3 className="text-xl font-bold text-white mt-4">2. Exceptions</h3>
             <p>We may consider a refund request within <strong>48 hours</strong> of purchase if:</p>
             <ul className="list-disc pl-5 space-y-2">
                 <li>You have not used any AI credits or tools during this period.</li>
                 <li>The transaction was made due to a technical error on our end.</li>
             </ul>

             <h3 className="text-xl font-bold text-white mt-4">3. How to Request</h3>
             <p>To request a refund or cancellation, please contact our support team via WhatsApp or Email with your transaction ID and reason for the request.</p>
          </div>
        );
      case 'disclaimer':
        return (
          <div className="space-y-6 animate-in fade-in duration-500 text-gray-300">
             <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl mb-4">
                 <p className="text-red-300 text-sm font-bold flex items-center gap-2">
                    <AlertCircle size={18} /> Important Disclaimer
                 </p>
             </div>

             <h3 className="text-xl font-bold text-white mt-4">1. No Professional Advice</h3>
             <p>The content generated by {APP_NAME}, including text, code, and Islamic guidance, is for informational and educational purposes only. It does not constitute professional legal, medical, financial, or religious advice.</p>

             <h3 className="text-xl font-bold text-white mt-4">2. Islamic Content</h3>
             <p>Our Islamic Assistant is trained on religious texts but is an Artificial Intelligence. <strong>It cannot issue Fatwas.</strong> For specific religious rulings or complex matters, please consult a qualified Islamic Scholar (Alim/Mufti).</p>

             <h3 className="text-xl font-bold text-white mt-4">3. Accuracy of AI</h3>
             <p>Artificial Intelligence can occasionally produce incorrect or biased information ("hallucinations"). Always verify critical information from authentic sources.</p>

             <h3 className="text-xl font-bold text-white mt-4">4. Limitation of Liability</h3>
             <p>{APP_NAME} and its developers shall not be held liable for any damages arising from the use or inability to use our services.</p>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <Layout>
      <div className="max-w-7xl mx-auto w-full flex flex-col md:flex-row gap-6 pb-8 h-[calc(100vh-6rem)] md:h-auto">
        
        {/* Sidebar / Tabs */}
        <div className="w-full md:w-64 flex-shrink-0 flex flex-row md:flex-col overflow-x-auto md:overflow-visible gap-2 p-1 md:p-0 no-scrollbar">
            {policies.map((policy) => (
                <button
                    key={policy.id}
                    onClick={() => setActiveTab(policy.id)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all whitespace-nowrap flex-shrink-0 ${
                        activeTab === policy.id 
                        ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-500/20' 
                        : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
                    }`}
                >
                    <policy.icon size={18} />
                    {policy.label}
                </button>
            ))}
        </div>

        {/* Content Viewer */}
        <div className="flex-1 bg-dark-900/50 border border-white/5 rounded-3xl p-6 md:p-10 overflow-y-auto relative glass-card">
            <div className="absolute top-0 right-0 p-6 opacity-5 pointer-events-none">
                <Shield size={200} />
            </div>

            <div className="flex flex-col items-center mb-8 text-center relative z-10">
                <div className="w-20 h-20 relative mb-4 hover:scale-105 transition-transform duration-500">
                    <div className="absolute inset-0 bg-emerald-500/30 blur-xl rounded-full"></div>
                    <img src={APP_LOGO} alt="Logo" className="w-full h-full object-contain relative z-10" />
                </div>
                <h1 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
                    {policies.find(p => p.id === activeTab)?.label}
                </h1>
                <div className="w-16 h-1 bg-gradient-to-r from-emerald-500 to-gold-500 rounded-full mt-4"></div>
            </div>

            <div className="relative z-10 prose prose-invert max-w-none">
                {renderContent()}
            </div>

            <div className="mt-12 pt-8 border-t border-white/5 text-center text-xs text-gray-500">
                &copy; {new Date().getFullYear()} {APP_NAME}. All Rights Reserved.
            </div>
        </div>

      </div>
    </Layout>
  );
};

export default Legal;