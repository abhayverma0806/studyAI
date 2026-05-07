import { callClaudeAPI } from './apiService';

export async function summarizeTopic(topic, pdfText) {
  const systemPrompt = `You are an expert summarizer. 
Return ONLY a valid JSON array of strings, where each string is a concise bullet point.
Do not include markdown code blocks like \`\`\`json, just the raw array.`;
  
  const prompt = `
Summarize the following topic into exactly 6 bullet points based on the provided context.
Return strictly a JSON array of strings. Example: ["Point 1", "Point 2", "Point 3", "Point 4", "Point 5", "Point 6"]

Topic: ${topic}

Context:
${pdfText ? pdfText : "No context provided."}
`;

  const result = await callClaudeAPI(prompt, systemPrompt, 1000);
  
  if (result.success) {
    try {
      // Robust fallback parsing to extract JSON array
      const content = result.content;
      const startIndex = content.indexOf('[');
      const endIndex = content.lastIndexOf(']');
      
      if (startIndex !== -1 && endIndex !== -1) {
        const jsonStr = content.substring(startIndex, endIndex + 1);
        const parsed = JSON.parse(jsonStr);
        return { success: true, points: parsed };
      } else {
        throw new Error("Could not find JSON array in response");
      }
    } catch (e) {
      console.error("Failed to parse summary JSON:", e);
      // Fallback: simple split by newline if JSON parsing fails
      const fallbackPoints = result.content
        .split('\n')
        .map(line => line.replace(/^[-*•]\s*/, '').replace(/^"|",?$/g, '').trim())
        .filter(line => line.length > 5)
        .slice(0, 6);
        
      return { 
        success: true, 
        points: fallbackPoints.length > 0 ? fallbackPoints : ["Summary generated, but parsing failed."] 
      };
    }
  }
  
  return result; // return the error from API
}
