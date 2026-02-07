import React, { useState, useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { TOOLS, VOICE_ARTISTS, APP_NAME } from '../constants';
import { ToolCategory } from '../types';
import { Button } from '../components/Button';
import { Copy, Check, Download, Play, RefreshCw, Upload, FileText, Mic, StopCircle, Volume2, Pause, Music2, Settings2, User, Activity, Wifi, Cpu, FileDigit, Printer, Video, FileAudio, Code, Zap } from 'lucide-react';
import { generateText, generateCode, generateIslamicGuidance, generateImagePrompt, generateRealSpeech, generatePDFHtml, generateRealPdfFromLayer, analyzeImageContent, generateVideo } from '../services/geminiService';
import { generatePrimeContent } from '../services/primeService';
import { jsPDF } from "jspdf";

const ToolRunner: React.FC = () => {
  const { toolId } = useParams<{ toolId: string }>();
  const tool = TOOLS.find(t => t.id === toolId);
  
  const [formData, setFormData] = useState<Record<string, any>>({});
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [statusText, setStatusText] = useState('');
  const [copied, setCopied] = useState(false);
  const [filePreview, setFilePreview] = useState<string | null>(null);
  
  const [pdfBlobUrl, setPdfBlobUrl] = useState<string | null>(null);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [selectedVoiceId, setSelectedVoiceId] = useState<string>('Puck');
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    if (tool?.inputs) {
      const initialData: Record<string, any> = {};
      tool.inputs.forEach(input => {
        initialData[input.name] = input.defaultValue ?? '';
      });
      setFormData(initialData);

      if (tool.id === 'text-to-voice') {
          setFormData(prev => ({
              ...prev, 
              text: "नमस्ते, मैं इकरा एआई हूँ। आज मैं आपकी कैसे मदद कर सकता हूँ?" 
          }));
      }
    }
    setOutput('');
    setAudioUrl(null);
    setPdfBlobUrl(null);
    setIsSpeaking(false);
    setFilePreview(null);
  }, [tool]);

  if (!tool) {
    return (
      <Layout>
        <div className="flex flex-col items-center justify-center h-[60vh] text-center p-6">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Tool Not Found</h2>
          <Link to="/" className="text-emerald-500 hover:underline">Return Home</Link>
        </div>
      </Layout>
    );
  }

  const handleInputChange = (name: string, value: any) => {
    setFormData(prev => ({ ...prev, [name]: value }));
    if (name === 'inputType') {
       setFilePreview(null);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, name: string) => {
    const file = e.target.files?.[0];
    if (file) {
      handleInputChange(name, file);
      const reader = new FileReader();
      reader.onload = (ev) => {
         setFilePreview(ev.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const toggleListening = (fieldName: string) => {
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }

    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      recognition.lang = formData['language'] === 'Hindi (हिंदी)' ? 'hi-IN' : 'en-US';
      recognition.continuous = false;
      recognition.interimResults = false;

      recognition.onstart = () => setIsListening(true);
      recognition.onend = () => setIsListening(false);
      recognition.onerror = (event: any) => {
        console.error(event.error);
        setIsListening(false);
      };

      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        handleInputChange(fieldName, (formData[fieldName] || '') + ' ' + transcript);
      };

      recognitionRef.current = recognition;
      recognition.start();
    } else {
      alert("Speech recognition is not supported in this browser.");
    }
  };

  const handleGenerate = async () => {
    if (tool.id === 'text-to-voice') {
      const textToRead = formData['text'];
      if (!textToRead) return;
      
      setIsLoading(true);
      setOutput(textToRead);
      setAudioUrl(null);
      setIsSpeaking(false);

      try {
        const audioData = await generateRealSpeech(textToRead, selectedVoiceId);
        if (audioData) {
          setAudioUrl(audioData);
          setTimeout(() => {
             if(audioRef.current) {
                audioRef.current.play().then(() => setIsSpeaking(true)).catch(e => console.log("Auto-play prevented", e));
             }
          }, 100);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setIsLoading(false);
      }
      return;
    }

    setIsLoading(true);
    setStatusText('Processing input...');
    setOutput('');
    setPdfBlobUrl(null);

    let prompt = `Tool: ${tool.name}\n`;
    let rawPrompt = formData['prompt'] || formData['text'] || '';

    Object.entries(formData).forEach(([key, value]) => {
      if(!(value instanceof File)) {
        prompt += `${key}: ${value}\n`;
      }
    });

    try {
      let result = '';
      if (tool.id === 'smart-pdf-gen') {
          const inputType = formData['inputType'];
          let finalContent = formData['content'] || '';
          const title = formData['title'] || 'Untitled Document';
          
          if (inputType.includes('Image') && filePreview) {
              setStatusText('Analyzing Image...');
              const imageDescription = await analyzeImageContent(filePreview, "Extract text and describe layout.");
              finalContent += `\n\n[Analyzed Image Content]:\n${imageDescription}`;
          }

          setStatusText('Designing PDF Layout...');
          const embedImage = inputType.includes('Image') ? filePreview : null;
          result = await generatePDFHtml(
              title, finalContent, formData['content'] || '', 
              formData['style'] || 'Professional Report', formData['language'] || 'English',
              embedImage, formData['numPages'] || '1 Page'
          );
      } 
      else if (tool.outputType === 'video' || tool.category === ToolCategory.VIDEO) {
          setStatusText('Generating Video with Veo 3...');
          let base64Image = (tool.id === 'image-to-video' && filePreview) ? filePreview : null;
          result = await generateVideo(rawPrompt, base64Image) || '';
      }
      else if (tool.category === ToolCategory.PRIME_SUITE) {
        setStatusText('Accessing Prime AI Engine...');
        result = await generatePrimeContent(prompt, `Tool: ${tool.name}`);
      }
      else if (tool.id.includes('islamic')) {
        result = await generateIslamicGuidance(prompt);
      } else if (tool.category === 'Developer' || tool.id.includes('code')) {
        result = await generateCode(prompt, formData['language'] || 'Python');
      } else if (tool.outputType === 'image') {
        result = await generateImagePrompt(prompt, filePreview);
      } else {
        result = await generateText(prompt);
      }
      setOutput(result);
    } catch (err: any) {
      console.error(err);
      alert('Generation Failed.');
    } finally {
      setIsLoading(false);
      setStatusText('');
    }
  };

  const togglePlayback = () => {
    if(!audioRef.current || !audioUrl) return;
    if(isSpeaking) {
        audioRef.current.pause();
        setIsSpeaking(false);
    } else {
        audioRef.current.play();
        setIsSpeaking(true);
    }
  };

  const handlePdfConversion = async () => {
    if (!output) return;
    try {
        const btn = document.getElementById('download-btn');
        if(btn) btn.innerText = "Processing...";
        const pdfBlob = await generateRealPdfFromLayer(output, {
            pageSize: formData['pageSize'], orientation: formData['orientation']
        });
        if (pdfBlob) {
            const url = window.URL.createObjectURL(pdfBlob);
            setPdfBlobUrl(url);
            const link = document.createElement('a');
            link.href = url;
            link.download = `${(formData['title'] || 'document').replace(/\s+/g, '_')}.pdf`;
            link.click();
            if(btn) btn.innerText = "Download Again";
        }
    } catch (e) {
        console.error(e);
    }
  };

  const handlePrint = () => {
    const win = window.open('', '', 'width=900,height=650');
    if (win) {
        win.document.write(`<html><head><title>${formData['title'] || 'Document'}</title><style>body { font-family: sans-serif; padding: 20px; } img { max-width: 100%; }</style></head><body>${output}</body></html>`);
        win.document.close();
        win.focus();
        setTimeout(() => { win.print(); win.close(); }, 500);
    }
  };

  const handleDownload = () => {
    if (tool.id === 'smart-pdf-gen' && pdfBlobUrl) {
         const link = document.createElement('a');
         link.href = pdfBlobUrl;
         link.download = `iqra-smart-doc-${Date.now()}.pdf`;
         link.click();
         return;
    }
    if (tool.outputType === 'pdf' || tool.id === 'text-to-pdf' || tool.id === 'resume-builder') {
        const doc = new jsPDF();
        doc.text(output || "", 14, 40);
        doc.save(`${tool.name.replace(/\s+/g, '-').toLowerCase()}.pdf`);
        return;
    }
    if (tool.outputType === 'image' || tool.outputType === 'video' || (tool.id === 'text-to-voice' && audioUrl)) {
        const link = document.createElement('a');
        link.href = audioUrl || output;
        link.download = `iqra-ai-result-${Date.now()}`;
        link.click();
        return;
    }
    const link = document.createElement('a');
    const blob = new Blob([output], { type: 'text/plain' });
    link.href = URL.createObjectURL(blob);
    link.download = `iqra-ai-result-${Date.now()}.txt`;
    link.click();
  };

  return (
    <Layout>
      <div className="max-w-6xl mx-auto p-4 md:p-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-4 mb-2">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-500/20 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                <tool.icon size={28} />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white">{tool.name}</h1>
                <p className="text-sm text-gray-500 dark:text-gray-400">{tool.description}</p>
              </div>
            </div>

            <div className="bg-white dark:glass-card p-6 rounded-2xl border border-gray-200 dark:border-white/5 space-y-5">
              {tool.inputs.map((input) => (
                <div key={input.name} className="relative">
                  <label className="text-xs font-bold text-gray-500 uppercase mb-2 block">{input.label}</label>
                  {input.type === 'textarea' ? (
                    <textarea 
                      value={formData[input.name] || ''}
                      onChange={(e) => handleInputChange(input.name, e.target.value)}
                      className="w-full h-32 bg-gray-50 dark:bg-dark-900/50 border border-gray-200 dark:border-white/10 rounded-xl p-3 text-sm focus:outline-none focus:border-emerald-500 transition-colors"
                      placeholder={input.placeholder}
                    />
                  ) : input.type === 'select' ? (
                    <select
                      value={formData[input.name] || ''}
                      onChange={(e) => handleInputChange(input.name, e.target.value)}
                      className="w-full bg-gray-50 dark:bg-dark-900/50 border border-gray-200 dark:border-white/10 rounded-xl p-3 text-sm focus:outline-none focus:border-emerald-500"
                    >
                      {input.options?.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                    </select>
                  ) : input.type === 'file' ? (
                    <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center cursor-pointer relative">
                      <input type="file" accept={input.accept} onChange={(e) => handleFileUpload(e, input.name)} className="absolute inset-0 opacity-0" />
                      <Upload className="mx-auto text-gray-400 mb-2" size={24} />
                      <p className="text-xs">{formData[input.name] ? formData[input.name].name : 'Click to upload'}</p>
                    </div>
                  ) : (
                    <input type="text" value={formData[input.name] || ''} onChange={(e) => handleInputChange(input.name, e.target.value)} className="w-full bg-gray-50 dark:bg-dark-900/50 border border-gray-200 dark:border-white/10 rounded-xl p-3 text-sm focus:outline-none" />
                  )}
                </div>
              ))}
              <Button onClick={handleGenerate} isLoading={isLoading} className="w-full">Generate</Button>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col h-full">
            <div className="bg-white dark:bg-dark-900 flex-1 rounded-2xl border border-gray-200 dark:border-white/10 overflow-hidden flex flex-col min-h-[500px]">
              <div className="h-14 border-b bg-gray-50 dark:bg-white/5 flex items-center justify-between px-4">
                <span className="text-xs font-bold text-gray-500">Result</span>
                <div className="flex gap-2">
                  {output && <button onClick={handleDownload} className="p-2 bg-emerald-600 text-white rounded-lg"><Download size={18} /></button>}
                </div>
              </div>
              <div className="flex-1 p-6 overflow-y-auto">
                {isLoading ? <div className="flex items-center justify-center h-full animate-pulse">Processing...</div> : <div className="whitespace-pre-wrap text-sm">{output || 'Result will appear here.'}</div>}
              </div>
            </div>
          </div>
        </div>
      </div>
      {audioUrl && <audio ref={audioRef} src={audioUrl} onEnded={() => setIsSpeaking(false)} className="hidden" />}
    </Layout>
  );
};

export default ToolRunner;