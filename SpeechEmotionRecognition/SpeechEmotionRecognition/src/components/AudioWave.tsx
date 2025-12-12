import React, { useEffect, useState } from "react";

const AudioWave: React.FC = () => {
  const [bars] = useState(20);
  const [heights, setHeights] = useState<number[]>([]);

  useEffect(() => {
    // Generate random heights for the bars
    const generateHeights = () => {
      const newHeights = Array(bars).fill(0).map(() => Math.random() * 30 + 10);
      setHeights(newHeights);
    };

    // Initial generation
    generateHeights();

    // Update heights every 100ms for animation
    const interval = setInterval(generateHeights, 100);
    return () => clearInterval(interval);
  }, [bars]);

  return (
    <div className="audio-wave my-4">
      {heights.map((height, index) => (
        <div
          key={index}
          className="wave-bar animate-wave"
          style={{
            height: `${height}px`,
            animationDelay: `${index * 0.05}s`,
          }}
        />
      ))}
    </div>
  );
};

export default AudioWave;
