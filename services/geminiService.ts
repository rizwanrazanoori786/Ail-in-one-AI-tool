
import { GoogleGenAI, GenerateContentResponse, Modality } from "@google/genai";

// 1. QUBRID AI API KEY (Text Engine)
const QUBRID_API_KEY = "k_03151eeb82af.UU2Mgm-pzc2JOU0M7IQTwmkPqoEXI5WazWdvH9jq7lbiTbIvb3XhGg";
const QUBRID_ENDPOINT = "https://api.qubrid.com/api/v1/qubridai/chat/completions";

// 2. PDF LAYER API KEY (Production Key)
const PDF_LAYER_KEY = "f67e9787056ee80220a0f2e9f9093095";

// 3. GEMINI FREE API KEY (Fallback)
const GEMINI_FREE_KEY = "AIzaSyAzoGzGzUehfykqqQhKNrv_n9ztIGj3SKM";

const getGeminiClient = () => {
  // Use Environment Variable first, otherwise fallback to the provided Free Key
  const apiKey = process.env.API_KEY || GEMINI_FREE_KEY;
  if (!apiKey) return null;
  return new GoogleGenAI({ apiKey });
};

// --- QUBRID API ---
const callQubridAI = async (prompt: string, systemInstruction?: string) => {
  try {
    const response = await fetch(QUBRID_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${QUBRID_API_KEY}`
      },
      body: JSON.stringify({
        model: "gpt-oss-120b",
        messages: [
          { role: "system", content: systemInstruction || "You are a professional assistant." },
          { role: "user", content: prompt }
        ],
        max_tokens: 3000, 
        temperature: 0.7
      })
    });
    if (!response.ok) return null;
    const data = await response.json();
    return data.choices?.[0]?.message?.content || null;
  } catch (error) { return null; }
};

// --- TEXT GENERATION ---
export const generateText = async (prompt: string, systemInstruction?: string): Promise<string> => {
  const qubridText = await callQubridAI(prompt, systemInstruction);
  if (qubridText) return qubridText;

  const ai = getGeminiClient();
  if (ai) {
    try {
      const response: GenerateContentResponse = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
        config: { systemInstruction }
      });
      return response.text || "No response generated.";
    } catch (e) { console.error(e); }
  }
  return "Connection to AI service failed. Please try again.";
};

// --- IMAGE ANALYSIS ---
export const analyzeImageContent = async (base64Image: string, prompt: string): Promise<string> => {
    const ai = getGeminiClient();
    if (!ai) return "AI Service Unavailable";
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-3-flash-preview', 
            contents: {
                parts: [
                    { inlineData: { mimeType: 'image/jpeg', data: base64Image.split(',')[1] } },
                    { text: prompt }
                ]
            }
        });
        return response.text || "Could not analyze image.";
    } catch (error) { return "Analysis failed."; }
};

// --- PDF HTML ARCHITECT ---
export const generatePDFHtml = async (
    title: string,
    topic: string, 
    instructions: string, 
    style: string, 
    language: string,
    imageBase64: string | null,
    numPages: string = "1 Page"
): Promise<string> => {
    
    let analysisContext = "";
    if (imageBase64) {
      analysisContext = await analyzeImageContent(imageBase64, "Perform deep OCR and describe the visual layout and content of this image for a document generator. Be highly detailed.");
    }

    const systemPrompt = `You are a Senior Professional Document Architect & UI/UX Designer. Create a complete, STANDALONE HTML5 document.
    DOCUMENT TYPE: ${style}. 
    LANGUAGE: ${language}. 
    PAGES: ${numPages}.
    TITLE: ${title}.
    CONTENT INSTRUCTIONS: ${instructions}
    DATA FROM UPLOADED SOURCE: ${analysisContext}
    
    REQUIREMENTS:
    1. Output ONLY RAW HTML. No markdown blocks.
    2. Use inline CSS for styling. Use professional typography (Inter, Segoe UI, Roboto).
    3. Include a header with the title and a professional layout.
    4. Ensure contrast is high and accessibility is perfect.
    5. If visual data was analyzed, integrate that data naturally into the document structure.
    6. Include professional sections: Introduction, Key Findings/Data, Conclusion.
    7. STYLE GUIDELINE: Minimalist, Corporate, Modern Emerald Accents.`;

    let html = await generateText(`Architect a ${style} PDF document about ${topic}. Title: ${title}`, systemPrompt);
    
    // Cleanup
    html = html.replace(/```html/g, '').replace(/```/g, '').trim();
    
    const brandingCSS = `
    <style>
      @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;700;800&display=swap');
      body { font-family: 'Inter', sans-serif; color: #1e293b; padding: 0; margin: 0; background: #fff; }
      .container { width: 100%; max-width: 800px; margin: 0 auto; padding: 50px; }
      .header { border-bottom: 4px solid #10b981; padding-bottom: 20px; margin-bottom: 40px; }
      .header h1 { font-size: 32px; font-weight: 800; color: #064e3b; margin: 0; text-transform: uppercase; letter-spacing: -0.02em; }
      .footer { border-top: 1px solid #e2e8f0; margin-top: 60px; padding-top: 20px; text-align: center; font-size: 11px; color: #94a3b8; font-weight: bold; text-transform: uppercase; letter-spacing: 0.1em; }
      .content { line-height: 1.8; font-size: 15px; }
      .content h2 { color: #059669; font-size: 20px; font-weight: 700; margin-top: 30px; }
      .content p { margin-bottom: 20px; }
      .image-placeholder { background: #f8fafc; border: 1px solid #e2e8f0; padding: 20px; border-radius: 12px; margin: 30px 0; text-align: center; font-size: 12px; color: #64748b; }
      img { max-width: 100%; border-radius: 8px; box-shadow: 0 4px 6px rgba(0,0,0,0.05); }
    </style>`;
    
    const baseTemplate = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        ${brandingCSS}
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>${title}</h1>
          </div>
          <div class="content">
            ${imageBase64 ? `<div class="image-placeholder"><img src="${imageBase64}" /></div>` : ''}
            ${html.includes('<body>') ? html.match(/<body>([\s\S]*)<\/body>/)?.[1] || html : html}
          </div>
          <div class="footer">
            Digital Authenticated Document • Generated by Iqra Digital AI • ${new Date().toLocaleDateString()}
          </div>
        </div>
      </body>
    </html>`;

    return baseTemplate;
};

// --- PDFLAYER API INTEGRATION ---
export const generateRealPdfFromLayer = async (htmlContent: string, options: any = {}): Promise<Blob | null> => {
    try {
        const formData = new FormData();
        formData.append('document_html', htmlContent);
        formData.append('page_size', options.pageSize || 'A4');
        formData.append('orientation', options.orientation || 'Portrait');
        formData.append('margin_top', '0');
        formData.append('margin_bottom', '0');
        formData.append('margin_left', '0');
        formData.append('margin_right', '0');
        formData.append('header_text', 'Iqra Digital AI - Official Document');
        formData.append('footer_text', 'Page [page] of [topage]');

        const response = await fetch(`https://api.pdflayer.com/api/convert?access_key=${PDF_LAYER_KEY}`, {
            method: 'POST',
            body: formData
        });

        if (!response.ok) {
            const errText = await response.text();
            console.error("PDFLayer Error:", errText);
            throw new Error("PDFLayer Conversion Failed");
        }
        return await response.blob();
    } catch (e) {
        console.error("PDF Generation Error:", e);
        return null;
    }
};

// --- VIDEO ---
export const generateVideo = async (prompt: string, inputImageBase64?: string | null): Promise<string | null> => {
  const win = window as any;
  // Use the fallback key if available, otherwise try the window selector
  const apiKey = process.env.API_KEY || GEMINI_FREE_KEY;
  
  // If we don't have a hardcoded key, force user selection (standard Veo flow)
  if (!apiKey && win.aistudio) {
      const hasKey = await win.aistudio.hasSelectedApiKey();
      if (!hasKey) await win.aistudio.openSelectKey();
  }
  
  if (!apiKey && !win.aistudio) return null;
  
  const ai = new GoogleGenAI({ apiKey: apiKey || process.env.API_KEY });
  const model = 'veo-3.1-fast-generate-preview';
  const config = { numberOfVideos: 1, resolution: '720p' as const, aspectRatio: '16:9' as const };

  let operation;
  if (inputImageBase64) {
    operation = await ai.models.generateVideos({
      model, prompt, image: { imageBytes: inputImageBase64.split(',')[1], mimeType: 'image/png' }, config
    });
  } else {
    operation = await ai.models.generateVideos({ model, prompt, config });
  }

  while (!operation.done) {
    await new Promise(r => setTimeout(r, 10000));
    operation = await ai.operations.getVideosOperation({ operation });
  }
  const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
  // Veo requires appending key to download link
  const res = await fetch(`${downloadLink}&key=${apiKey}`);
  return URL.createObjectURL(await res.blob());
};

// --- AUDIO ---
export const generateRealSpeech = async (text: string, voiceName: string): Promise<string | null> => {
  const ai = getGeminiClient();
  if (!ai) return null;
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-preview-tts",
      contents: [{ parts: [{ text }] }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName } } },
      },
    });
    const data = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (!data) return null;
    const binary = atob(data);
    const view = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) view[i] = binary.charCodeAt(i);
    return URL.createObjectURL(new Blob([view], { type: 'audio/wav' }));
  } catch (e) { return null; }
};

export const generateIslamicGuidance = async (q: string) => generateText(q, "Professional Islamic Scholar.");
export const generateCode = async (d: string, l: string) => generateText(`Generate ${l} code: ${d}`, `Senior Software Architect.`);
export const generateImagePrompt = async (u: string, i?: string | null) => {
    const ai = getGeminiClient();
    if (!ai) return `https://source.unsplash.com/800x600/?ai`;
    try {
        const parts: any[] = [{ text: u }];
        if (i) parts.push({ inlineData: { mimeType: 'image/jpeg', data: i.split(',')[1] } });
        const res = await ai.models.generateContent({ model: 'gemini-2.5-flash-image', contents: { parts } });
        for (const part of res.candidates?.[0]?.content?.parts || []) {
            if (part.inlineData) return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
        }
    } catch (e) {}
    return `https://source.unsplash.com/800x600/?art`;
};
