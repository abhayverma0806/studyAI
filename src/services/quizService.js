import { callClaudeAPI } from './apiService';

export async function generateQuiz(topic, pdfText) {
  const systemPrompt = `You are an expert assessment creator. 
Return ONLY valid JSON. Do not include markdown blocks like \`\`\`json.`;
  
  const prompt = `
Generate a 4-question multiple choice quiz on the following topic based on the context.
Return the result strictly as a JSON array of objects. Each object must exactly match this structure:
{
  "question": "The question text",
  "options": ["Option 1", "Option 2", "Option 3", "Option 4"],
  "correctAnswer": 0, // index of the correct option (0 to 3)
  "explanation": "Brief explanation of why this is correct"
}

Topic: ${topic}

Context:
${pdfText ? pdfText : "No context provided. Use general knowledge."}
`;

  const result = await callClaudeAPI(prompt, systemPrompt, 1500);
  
  if (result.success) {
    try {
      // Fallback parsing for JSON array extraction
      const content = result.content;
      const startIndex = content.indexOf('[');
      const endIndex = content.lastIndexOf(']');
      
      if (startIndex !== -1 && endIndex !== -1) {
        const jsonStr = content.substring(startIndex, endIndex + 1);
        const parsed = JSON.parse(jsonStr);
        return { success: true, questions: parsed };
      } else {
        throw new Error("Could not find JSON array in response");
      }
    } catch (e) {
      console.error("Failed to parse quiz JSON:", e);
      return { success: false, error: "Failed to generate a valid quiz format. Try again." };
    }
  }
  
  return result;
}

export function checkAnswer(question, selectedIndex) {
  if (!question || selectedIndex === undefined) return null;
  
  const isCorrect = question.correctAnswer === selectedIndex;
  
  return {
    isCorrect,
    explanation: question.explanation,
    correctOption: question.options[question.correctAnswer]
  };
}
