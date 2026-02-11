import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Dimensions, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Brain, Zap, Cpu, Activity } from 'lucide-react-native';

interface NeuralAdviceTerminalProps {
  analysis: {
    symmetry: number;
    harmony: number;
    fluency: number;
    nScore: number;
  };
  context: {
    scanType: 'face' | 'outfit' | 'product' | 'environment';
    event?: string;
    userGoal?: string;
    culturalContext?: string;
  };
  userTier: 'free' | 'pro' | 'enterprise';
  onComplete: (advice: string, thinking?: string) => void;
}

interface ThinkingStep {
  id: string;
  text: string;
  type: 'analysis' | 'calculation' | 'conclusion';
  completed: boolean;
}

const NeuralAdviceTerminal: React.FC<NeuralAdviceTerminalProps> = ({
  analysis,
  context,
  userTier,
  onComplete
}) => {
  const [thinkingSteps, setThinkingSteps] = useState<ThinkingStep[]>([]);
  const [currentAdvice, setCurrentAdvice] = useState('');
  const [isThinking, setIsThinking] = useState(true);
  const [thinkingComplete, setThinkingComplete] = useState(false);
  
  // Animation refs
  const glowAnim = useRef(new Animated.Value(0)).current;
  const scanLineAnim = useRef(new Animated.Value(0)).current;
  const typewriterAnim = useRef(new Animated.Value(0)).current;
  const brainPulseAnim = useRef(new Animated.Value(1)).current;

  // Generate thinking sequence based on analysis
  const generateThinkingSequence = (): ThinkingStep[] => {
    const steps: ThinkingStep[] = [];
    
    // Analysis phase
    steps.push({
      id: 'symmetry',
      text: `Analyzing visual symmetry: ${analysis.symmetry}% alignment detected`,
      type: 'analysis',
      completed: false
    });
    
    steps.push({
      id: 'harmony',
      text: `Computing color harmony: ${analysis.harmony}% chromatic balance`,
      type: 'analysis',
      completed: false
    });
    
    steps.push({
      id: 'fluency',
      text: `Measuring processing fluency: ${analysis.fluency}% cognitive ease`,
      type: 'analysis',
      completed: false
    });
    
    // Cultural context (for pro/enterprise)
    if (userTier !== 'free' && context.culturalContext) {
      steps.push({
        id: 'cultural',
        text: `Mapping cultural salience: ${context.culturalContext} context identified`,
        type: 'analysis',
        completed: false
      });
    }
    
    // Calculation phase
    steps.push({
      id: 'mofc',
      text: `Calculating mOFC activation: Current N-Score ${analysis.nScore}/100`,
      type: 'calculation',
      completed: false
    });
    
    if (userTier !== 'free') {
      steps.push({
        id: 'optimization',
        text: `Computing optimization pathway: ${Math.max(0, 100 - analysis.nScore)}% improvement potential`,
        type: 'calculation',
        completed: false
      });
    }
    
    // Conclusion
    steps.push({
      id: 'conclusion',
      text: 'Generating neural recommendation...',
      type: 'conclusion',
      completed: false
    });
    
    return steps;
  };

  // Animation effects
  useEffect(() => {
    // Start animations
    Animated.loop(
      Animated.sequence([
        Animated.timing(glowAnim, {
          toValue: 1,
          duration: 2000,
          useNativeDriver: true
        }),
        Animated.timing(glowAnim, {
          toValue: 0,
          duration: 2000,
          useNativeDriver: true
        })
      ])
    ).start();

    // Brain pulse animation
    Animated.loop(
      Animated.sequence([
        Animated.timing(brainPulseAnim, {
          toValue: 1.1,
          duration: 1500,
          useNativeDriver: true
        }),
        Animated.timing(brainPulseAnim, {
          toValue: 1,
          duration: 1500,
          useNativeDriver: true
        })
      ])
    ).start();

    // Scan line animation
    Animated.loop(
      Animated.sequence([
        Animated.timing(scanLineAnim, {
          toValue: 1,
          duration: 3000,
          useNativeDriver: true
        }),
        Animated.timing(scanLineAnim, {
          toValue: 0,
          duration: 0,
          useNativeDriver: true
        })
      ])
    ).start();
  }, []);

  // Thinking sequence simulation
  useEffect(() => {
    const steps = generateThinkingSequence();
    setThinkingSteps(steps);

    // Simulate thinking process
    const simulateThinking = async () => {
      for (let i = 0; i < steps.length; i++) {
        await new Promise(resolve => setTimeout(resolve, 800 + Math.random() * 400));
        
        setThinkingSteps(prev => 
          prev.map((step, index) => 
            index === i ? { ...step, completed: true } : step
          )
        );

        // Add some dramatic effect for enterprise users
        if (userTier === 'enterprise' && i === Math.floor(steps.length / 2)) {
          await new Promise(resolve => setTimeout(resolve, 1000));
        }
      }

      // Generate final advice
      await new Promise(resolve => setTimeout(resolve, 1000));
      const advice = generateFinalAdvice();
      setCurrentAdvice(advice);
      setThinkingComplete(true);
      setIsThinking(false);
      
      // Call completion callback
      onComplete(advice, getThinkingSummary());
    };

    simulateThinking();
  }, []);

  const generateFinalAdvice = (): string => {
    const { nScore, symmetry, harmony, fluency } = analysis;
    const { scanType, event, userGoal } = context;
    
    // Base advice based on score ranges
    if (nScore >= 90) {
      return "Elite neural harmony achieved. Your visual composition triggers optimal mOFC activation. Maintain this symmetry coefficient for continued high-status signaling.";
    } else if (nScore >= 80) {
      return "Strong visual coherence detected. Minor adjustments to processing fluency could elevate your N-Score to elite tier. Focus on reducing cognitive load through simplified patterns.";
    } else if (nScore >= 70) {
      return "Solid foundation with optimization potential. Balancing visual weight distribution will decrease neural processing cost and increase mOFC reward response.";
    } else if (nScore >= 60) {
      return "Foundation established. Systematic enhancement of symmetry and chromatic harmony will elevate your visual authority signal significantly.";
    } else {
      return "Base neural architecture present. Strategic rebalancing of visual elements will create stronger cultural salience and social signaling effectiveness.";
    }
  };

  const getThinkingSummary = (): string => {
    return thinkingSteps
      .filter(step => step.completed)
      .map(step => step.text)
      .join(' → ');
  };

  const getStepColor = (type: string, completed: boolean) => {
    if (!completed) return '#666666';
    
    switch (type) {
      case 'analysis': return '#00ff88';
      case 'calculation': return '#ffaa00';
      case 'conclusion': return '#ff0088';
      default: return '#ffffff';
    }
  };

  const getStepIcon = (type: string) => {
    switch (type) {
      case 'analysis': return <Activity size={16} color="#00ff88" />;
      case 'calculation': return <Cpu size={16} color="#ffaa00" />;
      case 'conclusion': return <Zap size={16} color="#ff0088" />;
      default: return <Brain size={16} color="#ffffff" />;
    }
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#0a0a0a', '#1a1a1a', '#2a2a2a']}
        style={styles.gradientBackground}
      >
        {/* Header */}
        <View style={styles.header}>
          <Animated.View style={{ transform: [{ scale: brainPulseAnim }] }}>
            <Brain size={32} color="#FFD700" />
          </Animated.View>
          <Text style={styles.headerText}>NEURAL ANALYSIS ENGINE</Text>
          <Text style={styles.subHeaderText}>mOFC Reward Prediction System</Text>
        </View>

        {/* Neural Network Visualization */}
        <View style={styles.neuralNetwork}>
          <Animated.View
            style={[
              styles.scanLine,
              {
                transform: [{ translateY: scanLineAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0, 200]
                }) }]
              }
            ]}
          />
          
          {/* Neural nodes */}
          {[...Array(5)].map((_, i) => (
            <Animated.View
              key={i}
              style={[
                styles.neuralNode,
                {
                  left: `${20 + i * 15}%`,
                  top: `${30 + (i % 2) * 20}%`,
                  opacity: glowAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0.3, 1]
                  })
                }
              ]}
            />
          ))}
        </View>

        {/* Thinking Steps */}
        <ScrollView style={styles.thinkingContainer}>
          {thinkingSteps.map((step, index) => (
            <View key={step.id} style={[
              styles.thinkingStep,
              step.completed && styles.completedStep
            ]}>
              <View style={styles.stepIcon}>
                {getStepIcon(step.type)}
              </View>
              <Text style={[
                styles.stepText,
                { color: getStepColor(step.type, step.completed) }
              ]}>
                {step.text}
              </Text>
              {step.completed && (
                <View style={styles.checkmark}>
                  <Zap size={12} color="#00ff88" />
                </View>
              )}
            </View>
          ))}
        </ScrollView>

        {/* Current Score Display */}
        <View style={styles.scoreDisplay}>
          <Text style={styles.scoreLabel}>Current N-Score</Text>
          <Text style={styles.scoreValue}>{analysis.nScore}</Text>
          <Text style={styles.scoreMax}>/100</Text>
        </View>

        {/* Final Advice (when ready) */}
        {thinkingComplete && currentAdvice && (
          <Animated.View style={styles.adviceContainer}>
            <LinearGradient
              colors={['#1a1a00', '#2a2a0a', '#3a3a1a']}
              style={styles.adviceGradient}
            >
              <Text style={styles.adviceText}>{currentAdvice}</Text>
            </LinearGradient>
          </Animated.View>
        )}

        {/* Processing indicator */}
        {isThinking && (
          <View style={styles.processingIndicator}>
            <ActivityIndicator size="small" color="#FFD700" />
            <Text style={styles.processingText}>Neural computation in progress...</Text>
          </View>
        )}
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    borderRadius: 20,
    overflow: 'hidden',
    margin: 16,
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.5,
    shadowRadius: 15,
  },
  gradientBackground: {
    flex: 1,
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 20,
  },
  headerText: {
    fontSize: 18,
    fontWeight: '900',
    color: '#FFD700',
    marginTop: 10,
    letterSpacing: 2,
  },
  subHeaderText: {
    fontSize: 12,
    color: '#888',
    marginTop: 4,
    letterSpacing: 1,
  },
  neuralNetwork: {
    height: 100,
    marginBottom: 20,
    position: 'relative',
  },
  scanLine: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: '#FFD700',
    opacity: 0.8,
    shadowColor: '#FFD700',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 10,
  },
  neuralNode: {
    position: 'absolute',
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FFD700',
    shadowColor: '#FFD700',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 8,
  },
  thinkingContainer: {
    flex: 1,
    marginBottom: 20,
  },
  thinkingStep: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
  },
  completedStep: {
    backgroundColor: 'rgba(0, 255, 136, 0.1)',
    borderLeftWidth: 3,
    borderLeftColor: '#00ff88',
  },
  stepIcon: {
    marginRight: 12,
  },
  stepText: {
    flex: 1,
    fontSize: 14,
    fontFamily: 'monospace',
    lineHeight: 20,
  },
  checkmark: {
    marginLeft: 8,
  },
  scoreDisplay: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'center',
    marginBottom: 20,
  },
  scoreLabel: {
    fontSize: 14,
    color: '#888',
    marginRight: 8,
  },
  scoreValue: {
    fontSize: 48,
    fontWeight: '900',
    color: '#FFD700',
    fontFamily: 'monospace',
  },
  scoreMax: {
    fontSize: 24,
    color: '#666',
    marginLeft: 4,
  },
  adviceContainer: {
    marginTop: 20,
  },
  adviceGradient: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 215, 0, 0.3)',
  },
  adviceText: {
    fontSize: 16,
    color: '#ffffff',
    lineHeight: 24,
    textAlign: 'center',
    fontStyle: 'italic',
  },
  processingIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
  },
  processingText: {
    fontSize: 12,
    color: '#FFD700',
    marginLeft: 8,
    fontStyle: 'italic',
  },
});

export default NeuralAdviceTerminal;