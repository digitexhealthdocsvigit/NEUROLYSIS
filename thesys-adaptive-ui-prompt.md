# THESYS.DEV PROMPT: Generate Adaptive UI Artifacts for Neurolysis
# Copy this into Thesys.dev for C1 artifact generation

"""
🎨 THESYS.DEV: Generate Adaptive UI Artifacts for Neurolysis Neural Beauty App

## DESIGN REQUIREMENTS:

### 1. "Neural Mirror" - Adaptive Score Display
Create a dynamic UI component that changes based on N-Score:

```json
{
  "component": "NeuralMirror",
  "adaptive_rules": {
    "n_score_0_40": {
      "theme": "obsidian_base",
      "pulse_speed": "slow",
      "glow_intensity": "minimal",
      "color_palette": ["#1a1a1a", "#333333", "#666666"],
      "message": "Building your foundation..."
    },
    "n_score_41_60": {
      "theme": "bronze_emerging", 
      "pulse_speed": "medium",
      "glow_intensity": "moderate",
      "color_palette": ["#2a1810", "#cd7f32", "#daa520"],
      "message": "Discovering your potential..."
    },
    "n_score_61_80": {
      "theme": "gold_refined",
      "pulse_speed": "fast",
      "glow_intensity": "strong",
      "color_palette": ["#1a1a00", "#ffd700", "#ffed4e"],
      "message": "Radiating confidence..."
    },
    "n_score_81_100": {
      "theme": "platinum_elite",
      "pulse_speed": "rapid",
      "glow_intensity": "maximum",
      "color_palette": ["#f8f8ff", "#e5e4e2", "#c0c0c0"],
      "message": "Supreme neural harmony!"
    }
  }
}
```

### 2. "Glow-Up" Animation System
Generate smooth transitions when N-Score improves:

```css
/* C1 Artifact: glow-up-transitions.css */
@keyframes neuralGlowUp {
  0% { 
    filter: brightness(0.8) saturate(0.8);
    transform: scale(0.95);
    box-shadow: 0 0 20px rgba(255, 215, 0, 0.1);
  }
  50% { 
    filter: brightness(1.2) saturate(1.3);
    transform: scale(1.05);
    box-shadow: 0 0 60px rgba(255, 215, 0, 0.6);
  }
  100% { 
    filter: brightness(1.0) saturate(1.1);
    transform: scale(1.0);
    box-shadow: 0 0 40px rgba(255, 215, 0, 0.3);
  }
}

@keyframes neuralPulse {
  0%, 100% { opacity: 0.6; transform: scale(1); }
  50% { opacity: 1; transform: scale(1.02); }
}

@keyframes thinkingMode {
  0% { opacity: 0; transform: translateY(10px); }
  100% { opacity: 1; transform: translateY(0); }
}

.neural-mirror-container {
  position: relative;
  background: radial-gradient(circle at center, 
    rgba(26, 26, 26, 0.9) 0%, 
    rgba(10, 10, 10, 0.95) 70%, 
    rgba(0, 0, 0, 1) 100%);
  border: 2px solid rgba(255, 215, 0, 0.3);
  border-radius: 20px;
  padding: 20px;
  backdrop-filter: blur(10px);
}

.neural-score-display {
  font-family: 'Orbitron', monospace;
  font-size: 3rem;
  font-weight: 900;
  text-align: center;
  background: linear-gradient(45deg, #ffd700, #ffed4e, #fff59d);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  text-shadow: 0 0 30px rgba(255, 215, 0, 0.5);
  animation: neuralPulse 2s ease-in-out infinite;
}

.neural-thought-bubble {
  background: linear-gradient(135deg, 
    rgba(255, 215, 0, 0.1) 0%, 
    rgba(26, 26, 26, 0.8) 50%, 
    rgba(10, 10, 10, 0.9) 100%);
  border-left: 3px solid #ffd700;
  padding: 15px;
  margin: 10px 0;
  border-radius: 0 15px 15px 15px;
  animation: thinkingMode 0.8s ease-out;
}
```

### 3. "Fit Check" Viral Mode UI
Generate the viral social media sharing interface:

```jsx
// C1 Artifact: ViralShareCard.jsx
import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const ViralShareCard = ({ nScore, scanType, advice, beforeImage, afterImage }) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;
  const glowAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Staggered animation for dramatic reveal
    Animated.sequence([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 4,
        tension: 40,
        useNativeDriver: true,
      }),
      Animated.loop(
        Animated.sequence([
          Animated.timing(glowAnim, {
            toValue: 1,
            duration: 2000,
            useNativeDriver: true,
          }),
          Animated.timing(glowAnim, {
            toValue: 0,
            duration: 2000,
            useNativeDriver: true,
          }),
        ])
      ),
    ]).start();
  }, []);

  const getScoreColor = (score) => {
    if (score >= 81) return ['#f8f8ff', '#e5e4e2', '#c0c0c0']; // Platinum
    if (score >= 61) return ['#ffd700', '#ffed4e', '#fff59d']; // Gold
    if (score >= 41) return ['#cd7f32', '#daa520', '#f4a460']; // Bronze
    return ['#1a1a1a', '#333333', '#666666']; // Obsidian
  };

  const getScoreLabel = (score) => {
    if (score >= 81) return 'ELITE';
    if (score >= 61) return 'REFINED';
    if (score >= 41) return 'EMERGING';
    return 'FOUNDATION';
  };

  return (
    <Animated.View style={[styles.container, { opacity: fadeAnim, transform: [{ scale: scaleAnim }] }]}>
      <LinearGradient
        colors={getScoreColor(nScore)}
        style={styles.backgroundGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={styles.header}>
          <Text style={styles.appName}>NEUROLYSIS</Text>
          <Text style={styles.tagline}>The Universal Standard of Visual Value</Text>
        </View>

        <View style={styles.scoreContainer}>
          <Animated.View style={[styles.scoreCircle, {
            shadowColor: getScoreColor(nScore)[0],
            shadowOpacity: glowAnim,
            shadowRadius: 20,
          }]}>
            <Text style={styles.scoreNumber}>{nScore}</Text>
            <Text style={styles.scoreLabel}>{getScoreLabel(nScore)}</Text>
          </Animated.View>
        </View>

        <View style={styles.content}>
          <Text style={styles.scanType}>{scanType.toUpperCase()} ANALYSIS</Text>
          <Text style={styles.advice} numberOfLines={3}>
            "{advice}"
          </Text>
        </View>

        <View style={styles.footer}>
          <Text style={styles.cta}>Download Neurolysis for your Neural Analysis</Text>
          <Text style={styles.url}>neurolysis.ai</Text>
        </View>
      </LinearGradient>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: 350,
    height: 600,
    borderRadius: 25,
    overflow: 'hidden',
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 15,
  },
  backgroundGradient: {
    flex: 1,
    padding: 30,
    justifyContent: 'space-between',
  },
  header: {
    alignItems: 'center',
  },
  appName: {
    fontSize: 24,
    fontWeight: '900',
    letterSpacing: 3,
    color: '#000',
    marginBottom: 5,
  },
  tagline: {
    fontSize: 10,
    color: '#000',
    opacity: 0.7,
    letterSpacing: 1,
  },
  scoreContainer: {
    alignItems: 'center',
    marginVertical: 20,
  },
  scoreCircle: {
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
  },
  scoreNumber: {
    fontSize: 48,
    fontWeight: '900',
    color: '#000',
  },
  scoreLabel: {
    fontSize: 12,
    color: '#000',
    opacity: 0.7,
    marginTop: 5,
    letterSpacing: 2,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scanType: {
    fontSize: 14,
    fontWeight: '700',
    color: '#000',
    marginBottom: 15,
    letterSpacing: 1,
  },
  advice: {
    fontSize: 16,
    color: '#000',
    textAlign: 'center',
    lineHeight: 22,
    fontStyle: 'italic',
  },
  footer: {
    alignItems: 'center',
  },
  cta: {
    fontSize: 10,
    color: '#000',
    textAlign: 'center',
    marginBottom: 5,
    opacity: 0.8,
  },
  url: {
    fontSize: 14,
    fontWeight: '700',
    color: '#000',
    letterSpacing: 1,
  },
});

export default ViralShareCard;
```

### 4. "Golden Ratio" Overlay System
Generate the mathematical overlay for real-time analysis:

```jsx
// C1 Artifact: GoldenRatioOverlay.jsx
import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated } from 'react-native';
import Svg, { Line, Circle, Path } from 'react-native-svg';

const GoldenRatioOverlay = ({ symmetry, harmony, fluency, isActive }) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const gridAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (isActive) {
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(gridAnim, {
          toValue: 1,
          duration: 1500,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.timing(gridAnim, {
          toValue: 0,
          duration: 500,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [isActive]);

  const getGridColor = () => {
    const avgScore = (symmetry + harmony + fluency) / 3;
    if (avgScore >= 80) return '#FFD700'; // Gold
    if (avgScore >= 60) return '#CD7F32'; // Bronze
    return '#666666'; // Gray
  };

  const getGridOpacity = () => {
    const avgScore = (symmetry + harmony + fluency) / 3;
    return 0.3 + (avgScore / 100) * 0.4; // 0.3 to 0.7
  };

  return (
    <Animated.View style={[styles.overlay, { opacity: fadeAnim }]}>
      <Svg width="100%" height="100%" style={styles.svg}>
        {/* Golden Ratio Grid Lines */}
        {[0.236, 0.382, 0.5, 0.618, 0.764].map((ratio, index) => (
          <React.Fragment key={index}>
            <Line
              x1={`${ratio * 100}%`}
              y1="0%"
              x2={`${ratio * 100}%`}
              y2="100%"
              stroke={getGridColor()}
              strokeWidth="1"
              opacity={getGridOpacity()}
            />
            <Line
              x1="0%"
              y1={`${ratio * 100}%`}
              x2="100%"
              y2={`${ratio * 100}%`}
              stroke={getGridColor()}
              strokeWidth="1"
              opacity={getGridOpacity()}
            />
          </React.Fragment>
        ))}

        {/* Symmetry Lines */}
        <Line
          x1="50%"
          y1="0%"
          x2="50%"
          y2="100%"
          stroke="#FFD700"
          strokeWidth="2"
          opacity={0.8}
        />

        {/* Harmony Circles */}
        <Circle
          cx="50%"
          cy="50%"
          r="30%"
          fill="none"
          stroke={getGridColor()}
          strokeWidth="2"
          opacity={harmony / 100}
        />

        {/* Fluency Curves */}
        <Path
          d="M 0% 50% Q 25% 30% 50% 50% T 100% 50%"
          fill="none"
          stroke={getGridColor()}
          strokeWidth="2"
          opacity={fluency / 100}
        />
      </Svg>

      {/* Animated Score Indicators */}
      <View style={styles.indicators}>
        <Animated.View
          style={[
            styles.indicator,
            {
              backgroundColor: `rgba(255, 215, 0, ${symmetry / 100})`,
              transform: [{ scale: gridAnim }],
            },
          ]}
        >
          <Text style={styles.indicatorText}>S: {symmetry}</Text>
        </Animated.View>

        <Animated.View
          style={[
            styles.indicator,
            {
              backgroundColor: `rgba(255, 215, 0, ${harmony / 100})`,
              transform: [{ scale: gridAnim }],
            },
          ]}
        >
          <Text style={styles.indicatorText}>H: {harmony}</Text>
        </Animated.View>

        <Animated.View
          style={[
            styles.indicator,
            {
              backgroundColor: `rgba(255, 215, 0, ${fluency / 100})`,
              transform: [{ scale: gridAnim }],
            },
          ]}
        >
          <Text style={styles.indicatorText}>F: {fluency}</Text>
        </Animated.View>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    pointerEvents: 'none',
  },
  svg: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  indicators: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  indicator: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: 'rgba(255, 215, 0, 0.5)',
  },
  indicatorText: {
    color: '#000',
    fontSize: 12,
    fontWeight: 'bold',
  },
});

export default GoldenRatioOverlay;
```

## 🎯 GENERATION INSTRUCTIONS:

1. **Copy each code block into Thesys.dev**
2. **Generate C1 artifacts for each component**
3. **Export as React Native components**
4. **Test adaptive behavior with different N-Scores**

## 📱 TESTING SCENARIOS:

### Test N-Score Ranges:
- **Foundation (0-40)**: Dark obsidian theme
- **Emerging (41-60)**: Bronze warming theme  
- **Refined (61-80)**: Gold luxury theme
- **Elite (81-100)**: Platinum premium theme

### Test Animation Triggers:
- Score improvement glow-up
- Thinking mode bubble appearance
- Viral share card generation
- Golden ratio overlay activation

## 🚀 EXPECTED OUTPUT:

✅ **Neural Mirror**: Adaptive score display with real-time theme changes
✅ **Glow-Up System**: Smooth transitions when scores improve
✅ **Viral Share Cards**: Instagram-ready shareable content
✅ **Golden Ratio Overlay**: Mathematical precision visualization

**These artifacts will make your Neurolysis app feel like a premium neural beauty experience!** 🎨✨
""" 

## 🎯 EXECUTION STEPS:

1. **Copy this prompt into Thesys.dev**
2. **Generate all C1 artifacts**
3. **Export React Native components**
4. **Integrate into your mobile app**
5. **Test adaptive UI behavior**

**Your Neurolysis app will have the most sophisticated adaptive UI in the neural beauty space!** 🚀