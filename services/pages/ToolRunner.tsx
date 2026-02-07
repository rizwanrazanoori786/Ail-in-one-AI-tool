
import React, { useState, useEffect, useRef } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Layout } from '../../components/Layout';
import { TOOLS, VOICE_ARTISTS, APP_NAME, APP_LOGO } from '../../constants';
import { ToolCategory } from '../../types';
import { Button } from '../../components/Button';
import { 
  Download, Play, Upload, Settings2, User, 
  Activity, Music2, Sparkles, Headphones, ChevronRight,
  Film, Zap, MessageCircle, Share2, CreditCard, Copy, Check, Printer, AlertTriangle
} from 'lucide-react';
import { 
  generateText, generateCode, generateIslamicGuidance, 
  generateImagePrompt, generateRealSpeech, generatePDFHtml, 
  generateRealPdfFromLayer, generateVideo 
} from '../geminiService';

const ToolRunner: React.FC = () => {
  const { toolId } = useParams<{ toolId: string }>();
  const tool = TOOLS.find(t => t.id === toolId);
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState<Record<string, any>>({});
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [statusText, setStatusText] = useState('');
  const [filePreview, setFilePreview] = useState<string | null>(null);
  
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [selectedVoiceId, setSelectedVoiceId] = useState<string>('Puck');
  const [summaryCopied, setSummaryCopied] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadError, setDownloadError] = useState<string | null>(null);

  useEffect(() => {
    if (tool?.inputs) {
      const initialData: Record<string, any> = {};
      tool.inputs.forEach(input => {
        initialData[input.name] = input.defaultValue ?? '';
      });
      setFormData(initialData);
    }
    resetOutputs();
  }, [tool]);

  const resetOutputs = () => {
    setOutput('');
    setAudioUrl(null);
    setVideoUrl(null);
    setImageUrl(null);
    setFilePreview(null);
    setSummaryCopied(false);
    setDownloadError(null);
  };

  if (!tool) return null;

  const handleInputChange = (name: string, value: any) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleGenerate = async () => {
    if (isLoading) return;
    setIsLoading(true);
    resetOutputs();
    setStatusText('Waking up Neural Engines...');

    try {
      if (tool.id === 'whatsapp-invoice-gen') {
        setStatusText(`Architecting ${formData['doc_intent']}...`);
        const prompt = `Generate a PROFESSIONAL HTML document.
          DOC TYPE: ${formData['doc_intent']}
          BUSINESS: ${formData['biz_name']} (${formData['biz_type']})
          CLIENT: ${formData['client_name']}
          ITEMS: ${formData['items']}
          TAX: ${formData['tax']}%
          UPI: ${formData['upi_id']}
          CURRENCY: ${formData['currency']}
          LANGUAGE: ${formData['language']}`;
        
        const systemInstruction = `You are a Senior Document Architect.
          Output high-end HTML layout inside a professional <div>.
          
          VISUAL BADGE REQUIREMENT:
          Inject a floating badge at the top right of the document with a blurred glassmorphism style.
          Badge CSS: background: rgba(16, 185, 129, 0.1); border: 1px solid rgba(16, 185, 129, 0.2); backdrop-filter: blur(12px); padding: 8px 24px; border-radius: 50px; font-weight: 900; color: #10b981; letter-spacing: 3px; text-transform: uppercase; font-size: 11px; float: right; margin-bottom: 25px;
          The text inside this badge must be: ${formData['doc_intent']}.
          
          Document Components:
          - Clean business header with ${formData['biz_name']}.
          - Client details card.
          - Items table with alternating row tints.
          - Auto-calculated summary (Subtotal, Tax, Total).
          - Bold UPI Payment section for ${formData['upi_id']}.
          Return RAW HTML within <body> tags only.`;

        const html = await generateText(prompt, systemInstruction);
        setOutput(html.replace(/```html/g, '').replace(/```/g, '').trim());
      }
      else if (tool.id === 'text-to-voice') {
        setStatusText(`Applying ${formData['voice_tone']}...`);
        const audio = await generateRealSpeech(formData['text'], selectedVoiceId);
        if (audio) {
          setAudioUrl(audio);
          setOutput("Studio Quality Audio Ready.");
        }
      } 
      else if (tool.id === 'smart-pdf-gen') {
        const html = await generatePDFHtml(formData['title'], formData['content'], formData['content'], formData['style'], formData['language'], null, "1 Page");
        setOutput(html.replace(/```html/g, '').replace(/```/g, '').trim());
      }
      else if (tool.category === ToolCategory.VIDEO) {
        const video = await generateVideo(formData['prompt'], filePreview);
        if (video) setVideoUrl(video);
      }
      else if (tool.outputType === 'image') {
        const image = await generateImagePrompt(formData['prompt'], filePreview);
        if (image) setImageUrl(image);
      }
      else {
        const text = await generateText(JSON.stringify(formData));
        setOutput(text);
      }
    } catch (error) {
      setOutput("Neural Engine Timeout. Please try again.");
    } finally {
      setIsLoading(false);
      setStatusText('');
    }
  };

  const handleDownloadPdf = async () => {
    if (isDownloading || !output) return;
    setIsDownloading(true);
    setDownloadError(null);
    setStatusText('Engaging PDF Transcoder...');
    
    try {
      const blob = await generateRealPdfFromLayer(output, {
        pageSize: 'A4',
        orientation: 'Portrait'
      });
      
      if (blob) {
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', `${(formData['biz_name'] || 'iqra')}_doc.pdf`);
        document.body.appendChild(link);
        link.click();
        
        setTimeout(() => {
          document.body.removeChild(link);
          window.URL.revokeObjectURL(url);
        }, 200);
      }
    } catch (e: any) {
      if (e.message === "API_RATE_LIMIT") {
        setDownloadError("Daily API Limit Reached. Please use 'Print / Save PDF' below to save manually.");
      } else {
        setDownloadError("Conversion Service Temporarily Offline. Use the Print option.");
      }
    } finally {
      setIsDownloading(false);
      setStatusText('');
    }
  };

  const handlePrint = () => {
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(`
        <html>
          <head>
            <title>${formData['doc_intent']} - IQRA AI</title>
            <style>
              body { font-family: 'Inter', sans-serif; padding: 40px; }
              table { width: 100%; border-collapse: collapse; margin: 20px 0; }
              th { background: #10b981; color: white; padding: 12px; text-align: left; text-transform: uppercase; font-size: 11px; }
              td { padding: 12px; border-bottom: 1px solid #f1f5f9; font-size: 14px; }
              tr:nth-child(even) { background: #f8fafc; }
              .doc-badge {
                float: right; background: rgba(16, 185, 129, 0.1); border: 1px solid rgba(16, 185, 129, 0.2); 
                padding: 8px 24px; border-radius: 50px; font-weight: 900; color: #10b981; 
                letter-spacing: 3px; text-transform: uppercase; font-size: 11px; margin-bottom: 25px;
              }
            </style>
          </head>
          <body>${output}</body>
        </html>
      `);
      printWindow.document.close();
      printWindow.focus();
      setTimeout(() => {
        printWindow.print();
        printWindow.close();
      }, 500);
    }
  };

  const handleCopySummary = () => {
    const summary = `*${formData['doc_intent']} from ${formData['biz_name']}*\n\nYour document is ready for review.\n\n*UPI ID:* ${formData['upi_id']}\n\n_Generated by Iqra Digital AI_`;
    navigator.clipboard.writeText(summary);
    setSummaryCopied(true);
    setTimeout(() => setSummaryCopied(false), 2000);
  };

  return (
    <Layout>
      <div className="w-full px-2 md:px-4 py-4">
        
        <div className="flex items-center gap-2 mb-6 text-[10px] font-bold text-gray-400 uppercase tracking-widest px-2">
          <Link to="/tools" className="hover:text-emerald-500">Discovery</Link>
          <ChevronRight size={10} />
          <span className="text-slate-900 dark:text-white">{tool.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          <div className="lg:col-span-5">
            <div className="glass-card p-6 md:p-8 rounded-[2rem] bg-white/80 dark:bg-dark-900/80 border border-gray-200 dark:border-white/10 shadow-xl space-y-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-14 h-14 rounded-2xl bg-emerald-600 flex items-center justify-center text-white shadow-lg">
                  <tool.icon size={28} />
                </div>
                <div>
                  <h1 className="text-xl font-black text-slate-900 dark:text-white leading-tight">{tool.name}</h1>
                  <p className="text-[10px] text-emerald-500 uppercase font-black tracking-widest">{tool.category}</p>
                </div>
              </div>

              <div className="space-y-5">
                {tool.inputs.map((input) => (
                  <div key={input.name} className="space-y-1.5">
                    <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1 flex items-center gap-2">
                        {input.label}
                    </label>
                    {input.type === 'textarea' ? (
                      <textarea 
                        value={formData[input.name] || ''}
                        onChange={(e) => handleInputChange(input.name, e.target.value)}
                        className="w-full h-32 bg-gray-50 dark:bg-dark-900/50 border border-gray-200 dark:border-white/10 rounded-xl p-3 text-sm focus:outline-none focus:border-emerald-500"
                        placeholder={input.placeholder}
                      />
                    ) : input.type === 'select' ? (
                      <select
                        value={formData[input.name] || ''}
                        onChange={(e) => handleInputChange(input.name, e.target.value)}
                        className="w-full bg-gray-50 dark:bg-dark-900/50 border border-gray-200 dark:border-white/10 rounded-xl p-3 text-sm focus:outline-none appearance-none font-medium"
                      >
                        {input.options?.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                      </select>
                    ) : (
                      <input 
                        type="text" 
                        value={formData[input.name] || ''} 
                        onChange={(e) => handleInputChange(input.name, e.target.value)} 
                        className="w-full bg-gray-50 dark:bg-dark-900/50 border border-gray-200 dark:border-white/10 rounded-xl p-3 text-sm focus:outline-none" 
                        placeholder={input.placeholder}
                      />
                    )}
                  </div>
                ))}

                <Button onClick={handleGenerate} isLoading={isLoading} className="w-full py-4 text-xs font-black bg-emerald-600 shadow-xl shadow-emerald-500/20 active:scale-95 transition-all">
                  <Sparkles size={16} className="mr-2" /> GENERATE STUDIO ASSETS
                </Button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-gray-100 dark:bg-dark-950/50 border border-gray-200 dark:border-white/10 rounded-[2.5rem] overflow-hidden flex flex-col h-full min-h-[600px] relative shadow-2xl">
              
              <div className="h-14 border-b border-gray-200 dark:border-white/5 bg-white/50 dark:bg-dark-900/50 flex items-center justify-between px-8">
                <span className="text-[10px] font-black text-emerald-600 uppercase tracking-widest flex items-center gap-2">
                  <Activity size={14} className="animate-pulse" /> Live Rendering
                </span>
              </div>

              {isLoading && (
                <div className="absolute inset-0 z-40 flex flex-col items-center justify-center bg-white/95 dark:bg-dark-950/95 backdrop-blur-3xl">
                   <div className="w-16 h-16 border-4 border-emerald-500/10 border-t-emerald-500 rounded-full animate-spin mb-4 shadow-xl"></div>
                   <p className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-widest animate-pulse">{statusText}</p>
                </div>
              )}

              <div className="flex-1 p-4 md:p-8 flex items-center justify-center relative overflow-y-auto no-scrollbar">
                {!output && !isLoading && (
                  <div className="text-center opacity-10">
                    <Zap size={84} className="mb-4 text-emerald-500 mx-auto" />
                    <p className="text-2xl font-black uppercase tracking-tighter text-center">Engine Standby</p>
                  </div>
                )}

                {output && (
                   <div className="w-full h-full flex flex-col items-center animate-in zoom-in-95">
                      {downloadError && (
                        <div className="w-full mb-4 p-4 bg-amber-500/10 border border-amber-500/20 rounded-2xl flex items-center gap-3 text-amber-600 text-xs font-bold">
                          <AlertTriangle size={18} /> {downloadError}
                        </div>
                      )}
                   
                      <div className="w-full bg-white p-6 md:p-10 rounded-3xl shadow-2xl border border-gray-200 mb-8 min-h-[500px] text-slate-900 overflow-auto invoice-render" dangerouslySetInnerHTML={{ __html: output }} />
                      
                      <div className="flex flex-wrap gap-3 justify-center pb-8">
                        <button 
                          onClick={handleDownloadPdf} 
                          disabled={isDownloading}
                          className={`px-8 py-4 ${isDownloading ? 'bg-gray-400' : 'bg-emerald-600'} text-white rounded-2xl font-black text-[11px] uppercase shadow-xl hover:scale-105 transition-all flex items-center gap-2`}
                        >
                          {isDownloading ? <Activity size={16} className="animate-spin" /> : <Download size={16} />} 
                          {isDownloading ? 'Processing...' : 'Download PDF'}
                        </button>

                        <button onClick={handlePrint} className="px-6 py-4 bg-white text-slate-700 border border-gray-200 rounded-2xl font-black text-[11px] uppercase shadow-lg hover:bg-gray-50 transition-all flex items-center gap-2">
                           <Printer size={16} /> Print / Save PDF
                        </button>
                        
                        <button onClick={handleCopySummary} className={`px-4 py-4 rounded-2xl font-black text-[11px] uppercase transition-all flex items-center gap-2 ${summaryCopied ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-600'}`}>
                           {summaryCopied ? <Check size={16} /> : <Copy size={16} />}
                        </button>
                      </div>
                   </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <style>{`
        .invoice-render table { width: 100%; border-collapse: collapse; margin: 20px 0; }
        .invoice-render th { background: #10b981; color: white; padding: 12px; text-align: left; text-transform: uppercase; font-size: 10px; font-weight: 900; }
        .invoice-render td { padding: 12px; border-bottom: 1px solid #f1f5f9; font-size: 13px; }
        .invoice-render tr:nth-child(even) { background: #f8fafc; }
        
        .doc-badge {
          float: right;
          background: rgba(16, 185, 129, 0.1);
          border: 1px solid rgba(16, 185, 129, 0.2);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          padding: 8px 24px;
          border-radius: 50px;
          font-weight: 900;
          color: #10b981;
          letter-spacing: 3px;
          text-transform: uppercase;
          font-size: 11px;
          margin-bottom: 25px;
          box-shadow: 0 4px 15px rgba(16, 185, 129, 0.1);
        }
      `}</style>
    </Layout>
  );
};

export default ToolRunner;
