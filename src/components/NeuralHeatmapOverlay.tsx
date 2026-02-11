/**
 * NEUROLYSIS NEURAL HEATMAP OVERLAY
 * Real-time visualization of N-Score calculation on camera feed
 */

import React, { useEffect, useRef, useState } from 'react';
import { View, StyleSheet, Animated, Dimensions, Text } from 'react-native';
import Svg, { 
  Line, 
  Circle, 
  Path, 
  Polygon, 
  Defs, 
  LinearGradient, 
  Stop,
  Text as SvgText
} from 'react-native-svg';

interface NeuralHeatmapProps {
  isActive: boolean;
  nScore: number;
  symmetry: number;
  harmony: number;
  fluency: number;
  scanType: 'face' | 'outfit' | 'product' | 'environment';
  onAnalysisComplete?: (data: any) => void;
}

interface HeatmapPoint {
  x: number;
  y: number;
  intensity: number;
  type: 'symmetry' | 'harmony' | 'fluency';
}

export const NeuralHeatmapOverlay: React.FC<NeuralHeatmapProps> = ({
  isActive,
  nScore,
  symmetry,
  harmony,
  fluency,
  scanType,
  onAnalysisComplete
}) => {
  const [heatmapPoints, setHeatmapPoints] = useState<HeatmapPoint[]>([]);
  const [scanProgress, setScanProgress] = useState(0);
  const [isScanning, setIsScanning] = useState(false);
  
  // Animation refs
  const scanLineAnim = useRef(new Animated.Value(0)).current;
  const gridOpacityAnim = useRef(new Animated.Value(0)).current;
  const neuralPulseAnim = useRef(new Animated.Value(1)).current;
  const heatmapIntensityAnim = useRef(new Animated.Value(0)).current;

  const { width, height } = Dimensions.get('window');

  /**
   * Generate heatmap points based on scan type and scores
   */
  const generateHeatmapPoints = (): HeatmapPoint[] => {
    const points: HeatmapPoint[] = [];
    
    switch (scanType) {
      case 'face':
        // Facial symmetry analysis points
        points.push(...generateFacialSymmetryPoints(symmetry));
        points.push(...generateFacialHarmonyPoints(harmony));
        points.push(...generateFacialFluencyPoints(fluency));
        break;
        
      case 'outfit':
        // Outfit analysis points
        points.push(...generateOutfitSymmetryPoints(symmetry));
        points.push(...generateOutfitHarmonyPoints(harmony));
        points.push(...generateOutfitFluencyPoints(fluency));
        break;
        
      case 'product':
        // Product analysis points
        points.push(...generateProductSymmetryPoints(symmetry));
        points.push(...generateProductHarmonyPoints(harmony));
        points.push(...generateProductFluencyPoints(fluency));
        break;
        
      case 'environment':
        // Environment analysis points
        points.push(...generateEnvironmentSymmetryPoints(symmetry));
        points.push(...generateEnvironmentHarmonyPoints(harmony));
        points.push(...generateEnvironmentFluencyPoints(fluency));
        break;
    }
    
    return points;
  };

  /**
   * Generate facial symmetry analysis points
   */
  const generateFacialSymmetryPoints = (symmetryScore: number): HeatmapPoint[] => {
    const points: HeatmapPoint[] = [];
    const centerX = width / 2;
    const centerY = height / 2;
    
    // Golden ratio facial points
    const facialPoints = [
      { x: centerX - 80, y: centerY - 100, label: 'Left Eye' },
      { x: centerX + 80, y: centerY - 100, label: 'Right Eye' },
      { x: centerX - 60, y: centerY + 20, label: 'Left Cheek' },
      { x: centerX + 60, y: centerY + 20, label: 'Right Cheek' },
      { x: centerX, y: centerY - 50, label: 'Nose Bridge' },
      { x: centerX, y: centerY + 80, label: 'Chin' }
    ];
    
    facialPoints.forEach(point => {
      const distanceFromCenter = Math.abs(point.x - centerX);
      const intensity = (symmetryScore / 100) * (1 - distanceFromCenter / 200);
      
      points.push({
        x: point.x,
        y: point.y,
        intensity: Math.max(0.3, intensity),
        type: 'symmetry'
      });
    });
    
    return points;
  };

  /**
   * Generate facial harmony points (color analysis)
   */
  const generateFacialHarmonyPoints = (harmonyScore: number): HeatmapPoint[] => {
    const points: HeatmapPoint[] = [];
    const centerX = width / 2;
    const centerY = height / 2;
    
    // Color harmony zones
    const harmonyZones = [
      { x: centerX - 120, y: centerY - 80, radius: 40 },  // Left temple
      { x: centerX + 120, y: centerY - 80, radius: 40 },  // Right temple
      { x: centerX, y: centerY - 120, radius: 30 },        // Forehead
      { x: centerX, y: centerY + 60, radius: 35 }         // Jawline
    ];
    
    harmonyZones.forEach(zone => {
      points.push({
        x: zone.x,
        y: zone.y,
        intensity: harmonyScore / 100,
        type: 'harmony'
      });
    });
    
    return points;
  };

  /**
   * Generate facial fluency points (processing ease)
   */
  const generateFacialFluencyPoints = (fluencyScore: number): HeatmapPoint[] => {
    const points: HeatmapPoint[] = [];
    const centerX = width / 2;
    const centerY = height / 2;
    
    // Processing fluency indicators
    const fluencyIndicators = [
      { x: centerX - 100, y: centerY - 60, weight: 0.8 },   // Left eye region
      { x: centerX + 100, y: centerY - 60, weight: 0.8 }, // Right eye region
      { x: centerX, y: centerY - 30, weight: 1.0 },        // Nose region
      { x: centerX, y: centerY + 40, weight: 0.9 }         // Mouth region
    ];
    
    fluencyIndicators.forEach(indicator => {
      points.push({
        x: indicator.x,
        y: indicator.y,
        intensity: (fluencyScore / 100) * indicator.weight,
        type: 'fluency'
      });
    });
    
    return points;
  };

  /**
   * Generate outfit analysis points
   */
  const generateOutfitSymmetryPoints = (symmetryScore: number): HeatmapPoint[] => {
    const points: HeatmapPoint[] = [];
    const centerX = width / 2;
    const centerY = height / 2;
    
    // Outfit symmetry zones
    const outfitZones = [
      { x: centerX - 80, y: centerY - 150, type: 'shoulder' },
      { x: centerX + 80, y: centerY - 150, type: 'shoulder' },
      { x: centerX - 60, y: centerY, type: 'waist' },
      { x: centerX + 60, y: centerY, type: 'waist' },
      { x: centerX - 70, y: centerY + 150, type: 'hem' },
      { x: centerX + 70, y: centerY + 150, type: 'hem' }
    ];
    
    outfitZones.forEach(zone => {
      points.push({
        x: zone.x,
        y: zone.y,
        intensity: symmetryScore / 100,
        type: 'symmetry'
      });
    });
    
    return points;
  };

  /**
   * Generate outfit harmony points (color coordination)
   */
  const generateOutfitHarmonyPoints = (harmonyScore: number): HeatmapPoint[] => {
    const points: HeatmapPoint[] = [];
    const centerX = width / 2;
    const centerY = height / 2;
    
    // Color harmony zones
    const colorZones = [
      { x: centerX, y: centerY - 100, radius: 60 }, // Upper body
      { x: centerX - 50, y: centerY + 50, radius: 40 }, // Left lower
      { x: centerX + 50, y: centerY + 50, radius: 40 }, // Right lower
      { x: centerX, y: centerY + 120, radius: 50 }    // Footwear
    ];
    
    colorZones.forEach(zone => {
      points.push({
        x: zone.x,
        y: zone.y,
        intensity: harmonyScore / 100,
        type: 'harmony'
      });
    });
    
    return points;
  };

  /**
   * Generate outfit fluency points (visual flow)
   */
  const generateOutfitFluencyPoints = (fluencyScore: number): HeatmapPoint[] => {
    const points: HeatmapPoint[] = [];
    const centerX = width / 2;
    const centerY = height / 2;
    
    // Visual flow indicators
    const flowIndicators = [
      { x: centerX, y: centerY - 120, weight: 0.9 }, // Neckline
      { x: centerX, y: centerY - 60, weight: 1.0 }, // Chest
      { x: centerX, y: centerY, weight: 0.95 },        // Waist
      { x: centerX, y: centerY + 80, weight: 0.85 }  // Lower body
    ];
    
    flowIndicators.forEach(indicator => {
      points.push({
        x: indicator.x,
        y: indicator.y,
        intensity: (fluencyScore / 100) * indicator.weight,
        type: 'fluency'
      });
    });
    
    return points;
  };

  /**
   * Start neural heatmap visualization
   */
  const startHeatmapVisualization = () => {
    setIsScanning(true);
    setScanProgress(0);
    
    // Generate heatmap points
    const points = generateHeatmapPoints();
    setHeatmapPoints(points);
    
    // Animate scan line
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
    
    // Animate grid opacity
    Animated.timing(gridOpacityAnim, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true
    }).start();
    
    // Animate heatmap intensity
    Animated.timing(heatmapIntensityAnim, {
      toValue: 1,
      duration: 2000,
      useNativeDriver: true
    }).start();
    
    // Simulate scan progress
    const progressInterval = setInterval(() => {
      setScanProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          completeAnalysis();
          return 100;
        }
        return prev + 2;
      });
    }, 60);
  };

  /**
   * Complete analysis and trigger callback
   */
  const completeAnalysis = () => {
    setIsScanning(false);
    
    if (onAnalysisComplete) {
      onAnalysisComplete({
        nScore,
        symmetry,
        harmony,
        fluency,
        scanType,
        heatmapData: heatmapPoints
      });
    }
  };

  /**
   * Get color based on score type
   */
  const getScoreColor = (type: 'symmetry' | 'harmony' | 'fluency', intensity: number) => {
    switch (type) {
      case 'symmetry':
        return `rgba(0, 255, 136, ${intensity})`; // Green
      case 'harmony':
        return `rgba(255, 170, 0, ${intensity})`; // Orange
      case 'fluency':
        return `rgba(255, 0, 136, ${intensity})`; // Pink
      default:
        return `rgba(255, 215, 0, ${intensity})`; // Gold
    }
  };

  /**
   * Get overall heatmap color based on N-Score
   */
  const getOverallHeatmapColor = () => {
    if (nScore >= 90) return 'rgba(255, 215, 0, 0.8)'; // Gold (Elite)
    if (nScore >= 80) return 'rgba(255, 170, 0, 0.7)'; // Orange (Excellent)
    if (nScore >= 70) return 'rgba(0, 255, 136, 0.6)'; // Green (Good)
    if (nScore >= 60) return 'rgba(255, 170, 0, 0.5)'; // Orange (Average)
    return 'rgba(255, 0, 136, 0.4)'; // Pink (Needs Improvement)
  };

  // Start visualization when active
  useEffect(() => {
    if (isActive && !isScanning) {
      startHeatmapVisualization();
    } else if (!isActive && isScanning) {
      setIsScanning(false);
      setScanProgress(0);
    }
  }, [isActive]);

  if (!isActive) return null;

  return (
    <View style={styles.container}>
      <Svg width={width} height={height} style={styles.svg}>
        {/* Background heatmap */}
        <Circle
          cx={width / 2}
          cy={height / 2}
          r={Math.min(width, height) / 3}
          fill="none"
          stroke={getOverallHeatmapColor()}
          strokeWidth="2"
          opacity={heatmapIntensityAnim}
        />

        {/* Neural grid */}
        {Array.from({ length: 9 }, (_, i) => (
          <React.Fragment key={i}>
            <Line
              x1={(width / 10) * (i + 1)}
              y1={0}
              x2={(width / 10) * (i + 1)}
              y2={height}
              stroke="rgba(255, 215, 0, 0.1)"
              strokeWidth="1"
              opacity={gridOpacityAnim}
            />
            <Line
              x1={0}
              y1={(height / 10) * (i + 1)}
              x2={width}
              y2={(height / 10) * (i + 1)}
              stroke="rgba(255, 215, 0, 0.1)"
              strokeWidth="1"
              opacity={gridOpacityAnim}
            />
          </React.Fragment>
        ))}

        {/* Golden ratio lines */}
        <Line
          x1={width * 0.382}
          y1={0}
          x2={width * 0.382}
          y2={height}
          stroke="rgba(255, 215, 0, 0.2)"
          strokeWidth="2"
          opacity={gridOpacityAnim}
        />
        <Line
          x1={width * 0.618}
          y1={0}
          x2={width * 0.618}
          y2={height}
          stroke="rgba(255, 215, 0, 0.2)"
          strokeWidth="2"
          opacity={gridOpacityAnim}
        />

        {/* Heatmap points */}
        {heatmapPoints.map((point, index) => (
          <Circle
            key={index}
            cx={point.x}
            cy={point.y}
            r={15 + (point.intensity * 10)}
            fill={getScoreColor(point.type, point.intensity * 0.7)}
            stroke={getScoreColor(point.type, point.intensity)}
            strokeWidth="2"
            opacity={heatmapIntensityAnim}
          />
        ))}

        {/* Scan line animation */}
        <AnimatedLine
          x1={0}
          y1={scanLineAnim.interpolate({
            inputRange: [0, 1],
            outputRange: [0, height]
          })}
          x2={width}
          y2={scanLineAnim.interpolate({
            inputRange: [0, 1],
            outputRange: [0, height]
          })}
          stroke="rgba(255, 215, 0, 0.8)"
          strokeWidth="3"
        />

        {/* Neural pulse indicators */}
        {heatmapPoints.slice(0, 5).map((point, index) => (
          <AnimatedCircle
            key={`pulse-${index}`}
            cx={point.x}
            cy={point.y}
            r={20}
            fill="none"
            stroke={getScoreColor(point.type, 0.8)}
            strokeWidth="2"
            opacity={neuralPulseAnim.interpolate({
              inputRange: [1, 1.1],
              outputRange: [0.8, 0.3]
            })}
            scale={neuralPulseAnim}
          />
        ))}
      </Svg>

      {/* Scan progress indicator */}
      {isScanning && (
        <View style={styles.progressContainer}>
          <View style={styles.progressBar}>
            <View 
              style={[
                styles.progressFill, 
                { width: `${scanProgress}%` }
              ]} 
            />
          </View>
          <Text style={styles.progressText}>
            Neural Analysis: {scanProgress}%
          </Text>
        </View>
      )}

      {/* N-Score display */}
      <View style={styles.scoreContainer}>
        <Text style={styles.scoreLabel}>N-SCORE</Text>
        <Text style={[
          styles.scoreValue,
          { color: nScore >= 80 ? '#FFD700' : nScore >= 60 ? '#FFAA00' : '#FF0088' }
        ]}>
          {nScore}
        </Text>
        <Text style={styles.scoreMax}>/100</Text>
      </View>

      {/* Score breakdown */}
      <View style={styles.breakdownContainer}>
        <View style={styles.scoreItem}>
          <View style={[styles.scoreIndicator, { backgroundColor: '#00ff88' }]} />
          <Text style={styles.scoreText}>Symmetry: {symmetry}%</Text>
        </View>
        <View style={styles.scoreItem}>
          <View style={[styles.scoreIndicator, { backgroundColor: '#ffaa00' }]} />
          <Text style={styles.scoreText}>Harmony: {harmony}%</Text>
        </View>
        <View style={styles.scoreItem}>
          <View style={[styles.scoreIndicator, { backgroundColor: '#ff0088' }]} />
          <Text style={styles.scoreText}>Fluency: {fluency}%</Text>
        </View>
      </View>
    </View>
  );
};

// Animated components
const AnimatedLine = Animated.createAnimatedComponent(Line);
const AnimatedCircle = Animated.createAnimatedComponent(Circle);

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    pointerEvents: 'none'
  },
  svg: {
    position: 'absolute',
    top: 0,
    left: 0
  },
  progressContainer: {
    position: 'absolute',
    top: 60,
    left: 20,
    right: 20
  },
  progressBar: {
    height: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 2,
    overflow: 'hidden'
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#FFD700',
    borderRadius: 2
  },
  progressText: {
    color: '#FFD700',
    fontSize: 12,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 8,
    letterSpacing: 1
  },
  scoreContainer: {
    position: 'absolute',
    top: 120,
    right: 20,
    alignItems: 'center'
  },
  scoreLabel: {
    color: '#FFD700',
    fontSize: 12,
    fontWeight: 'bold',
    letterSpacing: 2
  },
  scoreValue: {
    fontSize: 48,
    fontWeight: '900',
    fontFamily: 'monospace'
  },
  scoreMax: {
    color: '#666',
    fontSize: 16,
    marginTop: -8
  },
  breakdownContainer: {
    position: 'absolute',
    bottom: 100,
    left: 20,
    right: 20
  },
  scoreItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8
  },
  scoreIndicator: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 8
  },
  scoreText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '500'
  }
});

export default NeuralHeatmapOverlay;