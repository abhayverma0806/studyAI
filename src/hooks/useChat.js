import { useState, useCallback } from 'react';
import { callClaudeAPI } from '../services/apiService';

const SYSTEM_PROMPT = "You are a helpful AI study assistant. Be concise, clear, and student-friendly.";

export function useChat() {
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const sendMessage = useCallback(async (text) => {
    if (!text.trim()) return;

    const userMessage = { role: 'user', content: text };
    
    // Add user message to UI immediately
    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    try {
      // Build conversation history including the new message
      const conversationHistory = [...messages, userMessage];
      
      const response = await callClaudeAPI(conversationHistory, SYSTEM_PROMPT, 1000);
      
      if (response.success) {
        const assistantMessage = { role: 'assistant', content: response.content };
        setMessages((prev) => [...prev, assistantMessage]);
      } else {
        console.error("Chat API Error:", response.error);
        setMessages((prev) => [
          ...prev, 
          { role: 'assistant', content: "Sorry, I encountered an error. Please try again later." }
        ]);
      }
    } catch (error) {
      console.error("Chat Error:", error);
      setMessages((prev) => [
        ...prev, 
        { role: 'assistant', content: "An unexpected error occurred." }
      ]);
    } finally {
      setIsLoading(false);
    }
  }, [messages]);

  const clearChat = useCallback(() => {
    setMessages([]);
  }, []);

  return { messages, isLoading, sendMessage, clearChat };
}
