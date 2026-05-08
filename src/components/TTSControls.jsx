import React, { useState } from 'react';
import { Volume2, VolumeX, Pause, Play, Settings, X } from 'lucide-react';
import { useTTS } from '../context/TTSContext';

const TTSControls = ({ text }) => {
  const { 
    speak, 
    stop, 
    pause, 
    resume, 
    isSpeaking,
    rate,
    setRate,
    pitch,
    setPitch,
    selectedVoice,
    setSelectedVoice,
    availableVoices
  } = useTTS();
  
  const [showSettings, setShowSettings] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const handleSpeak = () => {
    if (isSpeaking) {
      stop();
    } else {
      speak(text);
    }
  };

  const handlePauseResume = () => {
    if (isPaused) {
      resume();
      setIsPaused(false);
    } else {
      pause();
      setIsPaused(true);
    }
  };

  if (!text || text.length === 0) return null;

  return (
    <div className="relative">
      <div className="flex items-center gap-2">
        <button
          onClick={handleSpeak}
          className={`p-2 rounded-lg transition flex items-center gap-2 ${
            isSpeaking 
              ? 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 hover:bg-red-200 dark:hover:bg-red-900/50'
              : 'bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 hover:bg-purple-200 dark:hover:bg-purple-900/50'
          }`}
          title={isSpeaking ? 'Stop' : 'Read Aloud'}
        >
          {isSpeaking ? <VolumeX size={18} /> : <Volume2 size={18} />}
          <span className="text-sm hidden sm:inline">
            {isSpeaking ? 'Stop' : 'Listen'}
          </span>
          {isSpeaking && !isPaused && (
            <div className="speaking-indicator hidden sm:flex">
              <span></span><span></span><span></span>
            </div>
          )}
        </button>

        {isSpeaking && (
          <>
            <button
              onClick={handlePauseResume}
              className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700 transition"
              title={isPaused ? 'Resume' : 'Pause'}
            >
              {isPaused ? <Play size={18} /> : <Pause size={18} />}
            </button>

            <button
              onClick={() => setShowSettings(!showSettings)}
              className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700 transition"
              title="Voice Settings"
            >
              <Settings size={18} />
            </button>
          </>
        )}
      </div>

      {/* Settings Panel */}
      {showSettings && (
        <div className="absolute top-full mt-2 right-0 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 p-4 z-50 w-64">
          <div className="flex justify-between items-center mb-3">
            <h4 className="font-medium text-gray-900 dark:text-gray-100">Voice Settings</h4>
            <button
              onClick={() => setShowSettings(false)}
              className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
            >
              <X size={16} />
            </button>
          </div>

          {/* Voice Selection */}
          <div className="mb-3">
            <label className="text-xs text-gray-500 dark:text-gray-400 block mb-1">Voice</label>
            <select
              value={selectedVoice?.name || ''}
              onChange={(e) => {
                const voice = availableVoices.find(v => v.name === e.target.value);
                setSelectedVoice(voice);
              }}
              className="w-full p-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100"
            >
              {availableVoices.filter(v => v.lang.startsWith('en')).map(voice => (
                <option key={voice.name} value={voice.name}>
                  {voice.name} ({voice.lang})
                </option>
              ))}
            </select>
          </div>

          {/* Speed Control */}
          <div className="mb-3">
            <label className="text-xs text-gray-500 dark:text-gray-400 block mb-1">
              Speed: {rate}x
            </label>
            <input
              type="range"
              min="0.5"
              max="2"
              step="0.1"
              value={rate}
              onChange={(e) => setRate(parseFloat(e.target.value))}
              className="w-full"
            />
          </div>

          {/* Pitch Control */}
          <div className="mb-3">
            <label className="text-xs text-gray-500 dark:text-gray-400 block mb-1">
              Pitch: {pitch}
            </label>
            <input
              type="range"
              min="0.5"
              max="2"
              step="0.1"
              value={pitch}
              onChange={(e) => setPitch(parseFloat(e.target.value))}
              className="w-full"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default TTSControls;
