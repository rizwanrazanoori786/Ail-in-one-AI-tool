// APIFree API Key (Updated)
const PRIME_API_KEY = "sk-pt0em4za5d3y4mmpMD5r39Pt7PiYe";
// Stable proxy endpoint for APIFree
const PROXY_URL = "https://api.openai.com/v1/chat/completions"; 

/**
 * PRIME SUITE ENGINE: High-performance GPT-3.5 engine via APIFree.
 */
export const generatePrimeContent = async (prompt: string, context: string = "Professional AI Engine"): Promise<string> => {
  if (!prompt?.trim()) return "Error: No instructions provided.";
  
  try {
    const response = await fetch(PROXY_URL, {
      method: "POST",
      headers: { 
        "Content-Type": "application/json", 
        "Authorization": `Bearer ${PRIME_API_KEY}` 
      },
      body: JSON.stringify({
        model: "gpt-3.5-turbo",
        messages: [
          { role: "system", content: context }, 
          { role: "user", content: prompt }
        ],
        max_tokens: 2000,
        temperature: 0.7
      })
    });
    
    if (response.status === 429) {
      return "Prime Engine Limit: Quota exhausted for this hour. Please try a Standard tool.";
    }

    if (!response.ok) {
      const errData = await response.json().catch(() => ({}));
      throw new Error(errData.error?.message || `HTTP ${response.status}`);
    }

    const data = await response.json();
    return data.choices?.[0]?.message?.content || "Engine returned empty response.";
    
  } catch (e: any) { 
    console.warn("Prime Engine Error:", e.message); 
    return `Prime Suite Error: ${e.message}. Switching to Standard engines might help.`;
  }
};