import { callClaudeAPI } from './apiService';

export async function explainTopic(topic, pdfText) {
  const systemPrompt = `You are an expert educational tutor. Explain concepts clearly and concisely for students.
Always structure your explanation to include exactly 3 key points and 1 real-world example.`;
  
  const prompt = `
Please explain the following topic based on the provided context.

Topic: ${topic}

Context:
${pdfText ? pdfText : "No specific context provided. Use your general knowledge."}
`;

  return await callClaudeAPI(prompt, systemPrompt, 1500);
}
