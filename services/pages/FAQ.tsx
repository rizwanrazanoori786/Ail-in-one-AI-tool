import React, { useState } from 'react';
import { Layout } from '../../components/Layout';
import { ChevronDown, ChevronUp, HelpCircle, MessageCircle } from 'lucide-react';

const faqs = [
  {
    question: "What is Iqra Digital AI?",
    answer: "Iqra Digital AI is an all-in-one productivity platform that combines state-of-the-art Artificial Intelligence with ethical and culturally respectful guidelines. It offers tools for image generation, coding, writing, and a specialized Islamic Assistant."
  },
  {
    question: "Is the Islamic Assistant a substitute for a scholar?",
    answer: "No. The Islamic Assistant is trained on the Quran and authentic Hadith to provide general information and guidance. It is an AI model and **cannot issue Fatwas** (religious rulings). For complex religious matters, always consult a qualified Alim or Mufti."
  },
  {
    question: "Is there a free plan available?",
    answer: "Yes! We offer a Free Starter plan that gives you daily credits to try out our basic tools. To unlock unlimited access, high-resolution downloads, and premium models, you can upgrade to our Pro or Premium plans."
  },
  {
    question: "How do I cancel my subscription?",
    answer: "You can manage your subscription settings from your Profile page. If you need assistance with refunds or cancellations, please contact our support team via WhatsApp as detailed in our Refund Policy."
  },
  {
    question: "Is my data secure?",
    answer: "Absolutely. We prioritize user privacy. Your personal data is encrypted, and we do not use your private content to train our public models without your explicit consent. Please refer to our Privacy Policy for more details."
  },
  {
    question: "Can I use the generated images for commercial purposes?",
    answer: "Yes, users on the Pro and Premium plans own the commercial rights to the images and content they generate using our platform."
  },
  {
    question: "How do I contact customer support?",
    answer: "For the fastest response, use the 'Contact Sales' button on the Pricing page or the WhatsApp support link found in the settings menu. We typically respond within 1 hour during business hours."
  }
];

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <Layout>
      <div className="max-w-4xl mx-auto p-6 md:p-10 w-full pb-20">
        <div className="text-center mb-12">
           <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-500 mb-4">
              <HelpCircle size={32} />
           </div>
           <h1 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">Frequently Asked Questions</h1>
           <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
             Have questions? We're here to help. If you can't find what you're looking for, feel free to contact us.
           </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index}
              className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                openIndex === index 
                  ? 'bg-white dark:bg-white/5 border-emerald-500 shadow-lg shadow-emerald-500/10' 
                  : 'bg-white/50 dark:bg-white/5 border-gray-200 dark:border-white/5 hover:border-gray-300 dark:hover:border-white/20'
              }`}
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
              >
                <span className={`font-bold text-lg ${openIndex === index ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-800 dark:text-gray-200'}`}>
                  {faq.question}
                </span>
                <span className={`p-2 rounded-full transition-colors ${openIndex === index ? 'bg-emerald-500/10 text-emerald-500' : 'bg-transparent text-gray-400'}`}>
                  {openIndex === index ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </span>
              </button>
              
              <div 
                className={`transition-[max-height,opacity] duration-300 ease-in-out ${
                  openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="p-6 pt-0 text-gray-600 dark:text-gray-400 leading-relaxed border-t border-gray-100 dark:border-white/5 mt-2">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
           <p className="text-gray-500 mb-4">Still have questions?</p>
           <a 
             href="https://wa.me/919259565582" 
             target="_blank" 
             rel="noreferrer"
             className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold transition-all shadow-lg shadow-emerald-500/20"
           >
             <MessageCircle size={20} /> Chat on WhatsApp
           </a>
        </div>
      </div>
    </Layout>
  );
};

export default FAQ;