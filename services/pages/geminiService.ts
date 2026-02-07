import { GoogleGenAI, GenerateContentResponse, Modality } from "@google/genai";

/**
 * PRODUCTION API CONFIGURATION
 */

// 1. QUBRID AI API (GPT-OSS 120B)
const QUBRID_API_KEY = "k_03151eeb82af_UU2mg-pzc2J0UM7TQ1mWkPqoEXI5WazhWdVhjg71biTbVB3XhG";
const QUBRID_ENDPOINT = "https://api.qubrid.com/api/v1/qubridai/chat/completions";

// 2. PDF LAYER API
const PDF_LAYER_KEY = "4f210e20fb417da67bb765dbd53af4dd";

// 3. MODELS
const GEMINI_TEXT_MODEL = 'gemini-3-flash-preview';
const GEMINI_TTS_MODEL = 'gemini-2.5-flash-preview-tts';
const VEO_MODEL = 'veo-3.1-fast-generate-preview';

/**
 * HELPER: Initialize GenAI Client
 */
const getGeminiClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) return null;
  return new GoogleGenAI({ apiKey });
};

/**
 * HELPER: Create WAV Blob for TTS
 */
function createWavBlob(pcmData: Uint8Array, sampleRate: number = 24000): Blob {
  const buffer = new ArrayBuffer(44 + pcmData.length);
  const view = new DataView(buffer);
  view.setUint32(0, 0x52494646, false); // "RIFF"
  view.setUint32(4, 36 + pcmData.length, true);
  view.setUint32(8, 0x57415645, false); // "WAVE"
  view.setUint32(12, 0x666d7420, false); // "fmt "
  view.setUint16(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  view.setUint32(36, 0x64617461, false); // "data"
  view.setUint32(40, pcmData.length, true);
  new Uint8Array(buffer, 44).set(pcmData);
  return new Blob([buffer], { type: 'audio/wav' });
}

/**
 * QUBRID AI CALL
 */
const callQubridAI = async (prompt: string, systemInstruction?: string) => {
  if (!prompt?.trim()) return null;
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
          { role: "system", content: systemInstruction || "You are a professional AI Assistant." },
          { role: "user", content: prompt }
        ],
        max_tokens: 3000,
        temperature: 0.7
      })
    });
    if (!response.ok) return null;
    const data = await response.json();
    return data.choices?.[0]?.message?.content || null;
  } catch (error) {
    return null;
  }
};

/**
 * TEXT GENERATION
 */
export const generateText = async (prompt: string, systemInstruction?: string): Promise<string> => {
  const qubridRes = await callQubridAI(prompt, systemInstruction);
  if (qubridRes) return qubridRes;

  const ai = getGeminiClient();
  if (!ai) return "Error: API configuration missing.";

  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: GEMINI_TEXT_MODEL,
      contents: [{ parts: [{ text: prompt }] }],
      config: { systemInstruction, temperature: 0.7 }
    });
    return response.text || "No response generated.";
  } catch (e: any) {
    return "AI service is temporarily unavailable.";
  }
};

/**
 * PDF GENERATION (PRODUCTION FIX)
 * Resolves Error 499 (Invalid Request) and handles Error 106 (Rate Limit)
 */
export const generateRealPdfFromLayer = async (htmlContent: string, options: any = {}): Promise<Blob | null> => {
    try {
        // Fix 499: Use FormData to ensure document_html is properly identified in POST body
        const formData = new FormData();
        formData.append('document_html', htmlContent);
        formData.append('page_size', options.pageSize || 'A4');
        formData.append('orientation', options.orientation || 'Portrait');
        formData.append('margin_top', '10');
        formData.append('margin_bottom', '10');
        formData.append('margin_left', '10');
        formData.append('margin_right', '10');
        
        const response = await fetch(`https://api.pdflayer.com/api/convert?access_key=${PDF_LAYER_KEY}`, {
            method: 'POST',
            body: formData
        });

        // Check if response is JSON (Error) or PDF (Success)
        const contentType = response.headers.get('content-type');
        
        if (!response.ok || (contentType && contentType.includes('application/json'))) {
            const data = await response.json().catch(() => ({}));
            if (data.error) {
                console.error("PDFLayer Engine Error:", data.error);
                // Fix 106: Throw specific error for rate limiting
                if (data.error.code === 106) throw new Error("API_RATE_LIMIT");
                throw new Error(data.error.info || "Conversion failed");
            }
            throw new Error("Invalid request to PDF engine");
        }

        return await response.blob();
    } catch (e: any) {
        console.error("Critical PDF Failure:", e.message);
        throw e;
    }
};

/**
 * SPEECH GENERATION (TTS)
 */
export const generateRealSpeech = async (text: string, voiceName: string): Promise<string | null> => {
  const ai = getGeminiClient();
  if (!ai) return null;
  try {
    const response = await ai.models.generateContent({
      model: GEMINI_TTS_MODEL,
      contents: [{ parts: [{ text }] }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName } } },
      },
    });
    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (!base64Audio) return null;
    const binaryString = atob(base64Audio);
    const bytes = new Uint8Array(binaryString.length);
    for (let i = 0; i < binaryString.length; i++) bytes[i] = binaryString.charCodeAt(i);
    return URL.createObjectURL(createWavBlob(bytes));
  } catch (e) { return null; }
};

/**
 * VIDEO GENERATION (VEO)
 */
export const generateVideo = async (prompt: string, imageBase64?: string | null): Promise<string | null> => {
  const win = window as any;
  if (!win.aistudio) return null;
  const apiKey = process.env.API_KEY;
  if (!apiKey) return null;
  const ai = new GoogleGenAI({ apiKey });
  try {
    let operation = await ai.models.generateVideos({
      model: VEO_MODEL,
      prompt: prompt || "Cinematic animation",
      config: { numberOfVideos: 1, resolution: '720p', aspectRatio: '16:9' }
    });
    while (!operation.done) {
      await new Promise(r => setTimeout(r, 8000));
      operation = await ai.operations.getVideosOperation({ operation });
    }
    const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
    const res = await fetch(`${downloadLink}&key=${apiKey}`);
    return URL.createObjectURL(await res.blob());
  } catch (error) { return null; }
};

/**
 * IMAGE PROMPT GENERATION
 */
export const generateImagePrompt = async (u: string, i?: string | null) => {
    const ai = getGeminiClient();
    if (!ai) return null;
    try {
        const parts: any[] = [{ text: u }];
        if (i) parts.push({ inlineData: { mimeType: 'image/jpeg', data: i.split(',')[1] } });
        const res = await ai.models.generateContent({ model: 'gemini-2.5-flash-image', contents: [{ parts }] });
        const part = res.candidates?.[0]?.content?.parts.find(p => p.inlineData);
        return part ? `data:${part.inlineData.mimeType};base64,${part.inlineData.data}` : null;
    } catch (e) { return null; }
};

export const generateIslamicGuidance = async (q: string) => generateText(q, "Islamic Scholar Assistant.");
export const generateCode = async (d: string, l: string) => generateText(`Code for: ${d} in ${l}`, "Software Architect.");
export const generatePDFHtml = async (title: string, topic: string, instructions: string, style: string, language: string, image: string | null, pages: string) => {
    const prompt = `Title: ${title}. Content: ${instructions}. Style: ${style}.`;
    return generateText(prompt, "PDF HTML Architect. Output RAW HTML <body> content only.");
};
