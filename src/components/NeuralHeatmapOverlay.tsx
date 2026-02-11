import React, { useEffect, useRef } from 'react';

interface NeuralHeatmapOverlayProps {
  nScore: number;
  symmetry: number;
  harmony: number;
  fluency: number;
  isActive: boolean;
  className?: string;
}

export const NeuralHeatmapOverlay: React.FC<NeuralHeatmapOverlayProps> = ({
  nScore,
  symmetry,
  harmony,
  fluency,
  isActive,
  className = ''
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!isActive || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw neural heatmap
    drawNeuralHeatmap(ctx, canvas.width, canvas.height, {
      nScore,
      symmetry,
      harmony,
      fluency
    });

    // Draw golden ratio grid
    drawGoldenRatioGrid(ctx, canvas.width, canvas.height);

    // Draw neural pulse
    if (isActive) {
      drawNeuralPulse(ctx, canvas.width, canvas.height);
    }
  }, [nScore, symmetry, harmony, fluency, isActive]);

  const drawNeuralHeatmap = (
    ctx: CanvasRenderingContext2D,
    width: number,
    height: number,
    scores: { nScore: number; symmetry: number; harmony: number; fluency: number }
  ) => {
    const centerX = width / 2;
    const centerY = height / 2;
    const maxRadius = Math.min(width, height) / 3;

    // Create radial gradients for each metric
    const gradients = [
      {
        score: scores.symmetry,
        color: `rgba(59, 130, 246, ${scores.symmetry / 100})`,
        radius: maxRadius * 0.8
      },
      {
        score: scores.harmony,
        color: `rgba(168, 85, 247, ${scores.harmony / 100})`,
        radius: maxRadius * 0.6
      },
      {
        score: scores.fluency,
        color: `rgba(245, 158, 11, ${scores.fluency / 100})`,
        radius: maxRadius * 0.4
      }
    ];

    gradients.forEach(({ score, color, radius }) => {
      const gradient = ctx.createRadialGradient(
        centerX, centerY, 0,
        centerX, centerY, radius
      );
      gradient.addColorStop(0, color);
      gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');

      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI);
      ctx.fill();
    });
  };

  const drawGoldenRatioGrid = (
    ctx: CanvasRenderingContext2D,
    width: number,
    height: number
  ) => {
    const phi = 1.618; // Golden ratio
    const gridSize = Math.min(width, height) / 10;

    ctx.strokeStyle = 'rgba(255, 215, 0, 0.3)';
    ctx.lineWidth = 1;

    // Draw golden ratio spirals
    for (let i = 0; i < 8; i++) {
      const radius = gridSize * (phi ** i / 10);
      
      ctx.beginPath();
      ctx.arc(width / 2, height / 2, radius, 0, 2 * Math.PI);
      ctx.stroke();
    }

    // Draw golden ratio lines
    ctx.beginPath();
    ctx.moveTo(width / 2 - gridSize * phi, height / 2);
    ctx.lineTo(width / 2 + gridSize * phi, height / 2);
    ctx.moveTo(width / 2, height / 2 - gridSize * phi);
    ctx.lineTo(width / 2, height / 2 + gridSize * phi);
    ctx.stroke();
  };

  const drawNeuralPulse = (
    ctx: CanvasRenderingContext2D,
    width: number,
    height: number
  ) => {
    const centerX = width / 2;
    const centerY = height / 2;
    const time = Date.now() / 1000;
    const pulseRadius = Math.min(width, height) / 4;

    ctx.strokeStyle = `rgba(255, 215, 0, ${0.5 + 0.3 * Math.sin(time * 2)})`;
    ctx.lineWidth = 3;
    ctx.setLineDash([5, 5]);

    ctx.beginPath();
    ctx.arc(centerX, centerY, pulseRadius, 0, 2 * Math.PI);
    ctx.stroke();

    ctx.setLineDash([]);
  };

  return (
    <div className={`relative ${className}`}>
      <canvas
        ref={canvasRef}
        className="w-full h-full"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          pointerEvents: 'none',
          zIndex: 10
        }}
      />
      
      {/* N-Score Display */}
      <div className="absolute top-4 left-4 bg-black bg-opacity-70 text-white p-2 rounded">
        <div className="text-xs font-bold">N-SCORE</div>
        <div className="text-2xl font-bold">{nScore.toFixed(1)}</div>
      </div>

      {/* Metrics Display */}
      <div className="absolute bottom-4 right-4 bg-black bg-opacity-70 text-white p-2 rounded text-xs">
        <div>Symmetry: {symmetry.toFixed(0)}</div>
        <div>Harmony: {harmony.toFixed(0)}</div>
        <div>Fluency: {fluency.toFixed(0)}</div>
      </div>

      {/* Neural Pulse Indicator */}
      {isActive && (
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <div className="w-4 h-4 bg-yellow-400 rounded-full animate-ping"></div>
        </div>
      )}
    </div>
  );
};

export default NeuralHeatmapOverlay;