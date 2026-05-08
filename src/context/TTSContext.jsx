import React, { createContext, useContext, useState, useEffect } from 'react';

const TTSContext = createContext();

export const useTTS = () => useContext(TTSContext);

export const TTSProvider = ({ children }) => {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [selectedVoice, setSelectedVoice] = useState(null);
  const [rate, setRate] = useState(1);
  const [pitch, setPitch] = useState(1);
  const [availableVoices, setAvailableVoices] = useState([]);
  let utterance = null;

  useEffect(() => {
    // Load available voices
    const loadVoices = () => {
      const voices = window.speechSynthesis.getVoices();
      setAvailableVoices(voices);
      // Select a default voice (prefer female, English)
      const defaultVoice = voices.find(v => 
        (v.lang.startsWith('en') && v.name.includes('Google UK')) || 
        v.name.includes('Samantha') || v.name.includes('Female')
      ) || voices.find(v => v.lang.startsWith('en'));
      setSelectedVoice(defaultVoice);
    };

    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;

    return () => {
      if (utterance) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const speak = (text) => {
    if (!text) return;
    
    // Cancel any ongoing speech
    window.speechSynthesis.cancel();
    
    utterance = new SpeechSynthesisUtterance(text);
    utterance.voice = selectedVoice;
    utterance.rate = rate;
    utterance.pitch = pitch;
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    
    window.speechSynthesis.speak(utterance);
  };

  const stop = () => {
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
  };

  const pause = () => {
    window.speechSynthesis.pause();
  };

  const resume = () => {
    window.speechSynthesis.resume();
  };

  return (
    <TTSContext.Provider value={{
      speak,
      stop,
      pause,
      resume,
      isSpeaking,
      selectedVoice,
      setSelectedVoice,
      rate,
      setRate,
      pitch,
      setPitch,
      availableVoices
    }}>
      {children}
    </TTSContext.Provider>
  );
};
