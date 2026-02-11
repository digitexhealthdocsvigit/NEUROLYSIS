import React, { useState, useEffect, useRef } from 'react';

interface NeuralAdviceTerminalProps {
  advice: string;
  nScore: number;
  thinkingSteps: string[];
  isLoading: boolean;
  className?: string;
}

export const NeuralAdviceTerminal: React.FC<NeuralAdviceTerminalProps> = ({
  advice,
  nScore,
  thinkingSteps,
  isLoading,
  className = ''
}) => {
  const [displayedAdvice, setDisplayedAdvice] = useState('');
  const [currentStep, setCurrentStep] = useState(0);
  const [isTyping, setIsTyping] = useState(false);
  const terminalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (advice && !isLoading) {
      setIsTyping(true);
      setDisplayedAdvice('');
      setCurrentStep(0);
      
      // Type out the advice character by character
      let currentIndex = 0;
      const typingInterval = setInterval(() => {
        if (currentIndex < advice.length) {
          setDisplayedAdvice(advice.slice(0, currentIndex + 1));
          currentIndex++;
        } else {
          setIsTyping(false);
          clearInterval(typingInterval);
        }
      }, 20);

      return () => clearInterval(typingInterval);
    }
  }, [advice, isLoading]);

  useEffect(() => {
    // Auto-scroll to bottom
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [displayedAdvice, thinkingSteps]);

  useEffect(() => {
    // Progress through thinking steps
    if (thinkingSteps.length > 0 && currentStep < thinkingSteps.length) {
      const stepInterval = setInterval(() => {
        if (currentStep < thinkingSteps.length - 1) {
          setCurrentStep(prev => prev + 1);
        } else {
          clearInterval(stepInterval);
        }
      }, 1500);

      return () => clearInterval(stepInterval);
    }
  }, [thinkingSteps, currentStep]);

  const getNScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-400';
    if (score >= 70) return 'text-yellow-400';
    if (score >= 50) return 'text-orange-400';
    return 'text-red-400';
  };

  const getNScoreLabel = (score: number) => {
    if (score >= 95) return 'EXCEPTIONAL';
    if (score >= 90) return 'ELITE';
    if (score >= 80) return 'EXCELLENT';
    if (score >= 70) return 'GOOD';
    if (score >= 60) return 'AVERAGE';
    return 'DEVELOPING';
  };

  return (
    <div className={`bg-black rounded-lg border border-green-500 font-mono text-sm ${className}`}>
      {/* Terminal Header */}
      <div className="bg-gray-900 px-4 py-2 rounded-t-lg flex items-center justify-between border-b border-green-500">
        <div className="flex items-center space-x-2">
          <div className="flex space-x-1">
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
            <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
          </div>
          <span className="text-green-400 font-semibold">NEURAL_ADVICE_TERMINAL</span>
        </div>
        <div className="text-green-400 text-xs">
          N-SCORE: <span className={getNScoreColor(nScore)}>{nScore.toFixed(1)}</span>
          <span className="ml-2 text-gray-500">|</span>
          <span className="ml-2 text-yellow-400">{getNScoreLabel(nScore)}</span>
        </div>
      </div>

      {/* Thinking Process */}
      {thinkingSteps.length > 0 && (
        <div className="px-4 py-3 border-b border-green-800 bg-gray-900">
          <div className="text-green-400 font-semibold mb-2">🧠 THINKING PROCESS:</div>
          <div className="space-y-1">
            {thinkingSteps.slice(0, currentStep + 1).map((step, index) => (
              <div 
                key={index} 
                className={`flex items-start space-x-2 ${index === currentStep && isLoading ? 'text-yellow-400' : 'text-green-300'}`}
              >
                <span className="text-green-500 mt-1">▶</span>
                <span className="flex-1">{step}</span>
                {index === currentStep && isLoading && (
                  <span className="animate-pulse">⏳</span>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Terminal Content */}
      <div 
        ref={terminalRef}
        className="px-4 py-4 h-64 overflow-y-auto bg-black text-green-400"
        style={{ fontFamily: 'monospace' }}
      >
        {/* Scan Lines Effect */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-green-900 to-transparent opacity-5 animate-pulse"></div>

        {/* Neural Network Visualization */}
        <div className="mb-4 flex justify-center">
          <div className="grid grid-cols-3 gap-2">
            {Array.from({ length: 9 }).map((_, i) => (
              <div
                key={i}
                className={`w-2 h-2 rounded-full ${
                  isLoading ? 'animate-pulse' : ''
                } ${
                  i % 2 === 0 ? 'bg-green-500' : 'bg-green-700'
                }`}
                style={{
                  animationDelay: `${i * 0.1}s`
                }}
              ></div>
            ))}
          </div>
        </div>

        {/* Advice Output */}
        {displayedAdvice && (
          <div className="space-y-2">
            <div className="text-yellow-400 font-semibold">🎯 NEURAL ANALYSIS COMPLETE:</div>
            <div className="text-green-300 leading-relaxed whitespace-pre-wrap">
              {displayedAdvice}
            </div>
            {!isTyping && (
              <div className="text-gray-500 text-xs mt-4">
                <span className="text-green-500">▶</span> Analysis complete. Neural pathways optimized.
              </div>
            )}
          </div>
        )}

        {/* Loading State */}
        {isLoading && !displayedAdvice && (
          <div className="flex items-center justify-center h-32">
            <div className="text-center">
              <div className="animate-spin w-8 h-8 border-2 border-green-500 border-t-transparent rounded-full mx-auto mb-4"></div>
              <div className="text-green-400">Processing neural analysis...</div>
              <div className="text-gray-500 text-xs mt-2">NVIDIA Kimi K2.5 Thinking Mode Active</div>
            </div>
          </div>
        )}

        {/* Cursor */}
        {!isLoading && !isTyping && (
          <div className="animate-pulse text-green-500">_</div>
        )}
      </div>

      {/* Terminal Footer */}
      <div className="bg-gray-900 px-4 py-2 rounded-b-lg border-t border-green-500">
        <div className="flex items-center justify-between text-xs text-gray-500">
          <div>Powered by NVIDIA Kimi K2.5</div>
          <div>Neural Beauty Analysis • Real-time Processing</div>
        </div>
      </div>
    </div>
  );
};

export default NeuralAdviceTerminal;