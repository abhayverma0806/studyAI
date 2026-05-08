import { useEffect } from 'react';
import { useTTS } from '../context/TTSContext';

export const useKeyboardShortcuts = () => {
  const { stop } = useTTS();
  
  useEffect(() => {
    const handleKeyPress = (e) => {
      // Press 'Escape' to stop speaking
      if (e.key === 'Escape') {
        stop();
      }
    };
    
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [stop]);
};
