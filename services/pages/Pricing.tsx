
import React, { useState } from 'react';
import { Layout } from '../../components/Layout';
import { PRICING_PLANS } from '../../constants';
import { Check, Star, X, Send, MessageSquare } from 'lucide-react';

const Pricing: React.FC = () => {
  const [showContactForm, setShowContactForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    requirements: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { name, email, phone, requirements } = formData;
    
    // Construct the WhatsApp message
    const message = `*New Business Inquiry (Iqra Digital AI)*%0A%0A` +
                    `*Name:* ${name}%0A` +
                    `*Email:* ${email}%0A` +
                    `*Phone:* ${phone}%0A` +
                    `*Requirements:* ${requirements}`;
    
    // WhatsApp URL (Number: 9259565582)
    const whatsappUrl = `https://wa.me/919259565582?text=${message}`;
    
    window.open(whatsappUrl, '_blank');
    setShowContactForm(false);
  };

  return (
    <Layout>
      <div className="w-full p-4 md:p-10 text-center relative">
        <h1 className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">
          Choose Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-gold-500">Power</span>
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mb-12 max-w-2xl mx-auto">
          Unlock the full potential of Iqra Digital AI with our flexible pricing plans designed for everyone.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PRICING_PLANS.map((plan) => (
            <div 
              key={plan.id}
              className={`relative rounded-3xl p-6 md:p-8 flex flex-col transition-transform hover:-translate-y-2 duration-300 border ${
                plan.isPopular 
                  ? 'bg-white dark:bg-dark-900 border-emerald-500 shadow-2xl shadow-emerald-500/20 z-10 scale-105' 
                  : 'bg-gray-50 dark:bg-white/5 border-gray-200 dark:border-white/10'
              }`}
            >
              {plan.isPopular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-emerald-500 text-white px-4 py-1 rounded-full text-xs font-bold flex items-center gap-1 shadow-lg">
                  <Star size={12} fill="currentColor" /> MOST POPULAR
                </div>
              )}

              <h3 className="text-lg font-bold text-gray-500 dark:text-gray-400 mb-2">{plan.name}</h3>
              <div className="text-4xl font-bold text-slate-900 dark:text-white mb-6">{plan.price}</div>
              
              <ul className="space-y-4 mb-8 flex-1 text-left">
                {plan.features.map((feat, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-slate-700 dark:text-gray-300">
                    <Check size={16} className="text-emerald-500 mt-0.5 flex-shrink-0" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <button 
                onClick={() => plan.id === 'enterprise' ? setShowContactForm(true) : null}
                className={`w-full py-3 rounded-xl font-bold transition-all ${
                  plan.isPopular
                    ? 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-500/30'
                    : 'bg-white dark:bg-white/10 border border-gray-200 dark:border-white/10 text-slate-900 dark:text-white hover:bg-gray-100 dark:hover:bg-white/20'
                }`}
              >
                {plan.id === 'enterprise' ? 'Contact Us' : `Choose ${plan.name}`}
              </button>
            </div>
          ))}
        </div>

        {/* Custom Solution Section */}
        <div className="mt-16 p-8 rounded-3xl bg-indigo-900/10 dark:bg-indigo-900/20 border border-indigo-500/20 text-center">
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Need a Custom Solution?</h3>
          <p className="text-gray-500 dark:text-gray-400 mb-6">We offer tailored API access and dedicated servers for large enterprises.</p>
          <button 
            onClick={() => setShowContactForm(true)}
            className="px-8 py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-500 transition-colors flex items-center justify-center gap-2 mx-auto"
          >
            <MessageSquare size={18} /> Contact Sales via WhatsApp
          </button>
        </div>

        {/* CONTACT FORM MODAL */}
        {showContactForm && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in">
            <div className="bg-white dark:bg-dark-900 rounded-3xl w-full max-w-lg shadow-2xl overflow-hidden border border-gray-200 dark:border-white/10 relative">
              
              {/* Header */}
              <div className="p-6 bg-gradient-to-r from-emerald-600 to-emerald-800 text-white flex items-center justify-between">
                <div>
                    <h2 className="text-xl font-bold">Contact Sales</h2>
                    <p className="text-emerald-100 text-xs">We typically reply within 1 hour on WhatsApp.</p>
                </div>
                <button onClick={() => setShowContactForm(false)} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                    <X size={24} />
                </button>
              </div>

              {/* Form */}
              <form onSubmit={handleWhatsAppSubmit} className="p-6 space-y-4">
                  <div className="space-y-2 text-left">
                      <label className="text-xs font-bold text-gray-500 uppercase">Your Name</label>
                      <input 
                        required 
                        type="text" 
                        name="name" 
                        value={formData.name}
                        onChange={handleInputChange}
                        className="w-full bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl p-3 focus:outline-none focus:border-emerald-500" 
                        placeholder="e.g. Ali Khan"
                      />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2 text-left">
                        <label className="text-xs font-bold text-gray-500 uppercase">Phone No.</label>
                        <input 
                            required 
                            type="tel" 
                            name="phone" 
                            value={formData.phone}
                            onChange={handleInputChange}
                            className="w-full bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl p-3 focus:outline-none focus:border-emerald-500" 
                            placeholder="+91..."
                        />
                    </div>
                    <div className="space-y-2 text-left">
                        <label className="text-xs font-bold text-gray-500 uppercase">Email</label>
                        <input 
                            required 
                            type="email" 
                            name="email" 
                            value={formData.email}
                            onChange={handleInputChange}
                            className="w-full bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl p-3 focus:outline-none focus:border-emerald-500" 
                            placeholder="ali@example.com"
                        />
                    </div>
                  </div>
                  <div className="space-y-2 text-left">
                      <label className="text-xs font-bold text-gray-500 uppercase">Requirements</label>
                      <textarea 
                        required 
                        name="requirements" 
                        value={formData.requirements}
                        onChange={handleInputChange}
                        rows={4}
                        className="w-full bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl p-3 focus:outline-none focus:border-emerald-500 resize-none" 
                        placeholder="Tell us about your custom needs..."
                      />
                  </div>

                  <button type="submit" className="w-full py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/25 transition-all">
                     <Send size={18} /> Send to WhatsApp
                  </button>
              </form>
            </div>
          </div>
        )}

      </div>
    </Layout>
  );
};

export default Pricing;
