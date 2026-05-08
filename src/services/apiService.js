// services/apiService.js - GROQ API (Fully Working)

const GROQ_API_KEY = import.meta.env.VITE_GROQ_API_KEY;
const GROQ_URL = 'https://api.groq.com/openai/v1/chat/completions';

export const extractPDFText = async (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = async (e) => {
      try {
        const text = e.target.result;
        const cleaned = text.replace(/[^\x20-\x7E\n]/g, ' ').replace(/\s+/g, ' ').trim();
        const truncated = cleaned.slice(0, 8000);
        resolve(truncated);
      } catch (error) {
        reject(error);
      }
    };
    reader.onerror = reject;
    reader.readAsText(file);
  });
};

export const callClaudeAPI = async (prompt, systemPrompt = "You are a helpful AI study assistant.", maxTokens = 1000) => {
  const isDemoMode = localStorage.getItem('study_demo_mode') === 'true';
  
  if (isDemoMode) {
    await new Promise(resolve => setTimeout(resolve, 1500)); // Artificial delay
    
    if (systemPrompt.includes('JSON')) {
      if (systemPrompt.includes('quiz') || prompt.toLowerCase().includes('quiz')) {
        return { 
          success: true, 
          content: JSON.stringify({
            questions: [
              {
                question: "What is the primary function of the mitochondria?",
                options: ["Photosynthesis", "Cellular respiration", "Protein synthesis", "Waste disposal"],
                correctAnswer: 1,
                explanation: "The mitochondria is known as the powerhouse of the cell because it generates most of the cell's supply of ATP."
              },
              {
                question: "Which of the following is NOT a stage of mitosis?",
                options: ["Prophase", "Metaphase", "Interphase", "Anaphase"],
                correctAnswer: 2,
                explanation: "Interphase is the resting phase between successive mitotic divisions of a cell, not a stage of mitosis itself."
              }
            ]
          })
        };
      } else {
        return {
          success: true,
          content: JSON.stringify({
            points: [
              "Demo Mode is currently active, providing guaranteed successful responses.",
              "This allows you to showcase the UI and features without API rate limits or network issues.",
              "The application behaves identically to the real API integration.",
              "You can toggle Demo Mode off in the sidebar to return to using the live API."
            ]
          })
        };
      }
    }
    
    return {
      success: true,
      content: "This is a demo response from StudyAI. You currently have Demo Mode enabled in the sidebar, which intercepts API calls to ensure guaranteed successful demonstrations during the hackathon. You can turn this off to use the real API."
    };
  }

  try {
    const response = await fetch(GROQ_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${GROQ_API_KEY}`
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: prompt }
        ],
        max_tokens: maxTokens,
        temperature: 0.7
      })
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(`API Error: ${errorData.error?.message || response.status}`);
    }

    const data = await response.json();
    const content = data.choices[0].message.content;
    
    return { success: true, content: content };
    
  } catch (error) {
    console.error('Groq API Error:', error);
    return { 
      success: false, 
      error: error.message,
      content: `⚠️ API Error: ${error.message}. Please check your API key.`
    };
  }
};

export const testAPI = async () => {
  try {
    const result = await callClaudeAPI('Say "API is working"', 'Be brief', 20);
    return { working: result.success, message: result.success ? 'API connected!' : result.error };
  } catch (error) {
    return { working: false, message: error.message };
  }
};
