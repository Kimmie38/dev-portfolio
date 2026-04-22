import { useEffect, useState } from 'react';

const techIcons = [
  { icon: '⚛️', delay: 0, x: -60, y: -60 },
  { icon: '🔷', delay: 0.5, x: 60, y: -80 },
  { icon: '🟢', delay: 1, x: -80, y: 60 },
  { icon: '📱', delay: 1.5, x: 80, y: 40 },
  { icon: '🎨', delay: 2, x: -40, y: 80 },
];

export default function FloatingTech() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {techIcons.map((tech, index) => (
        <div
          key={index}
          className="absolute text-5xl md:text-6xl animate-float"
          style={{
            left: `calc(50% + ${tech.x}px)`,
            top: `calc(50% + ${tech.y}px)`,
            animationDelay: `${tech.delay}s`,
            transform: `translate(-50%, -50%) translate(${mousePosition.x * 0.02}px, ${mousePosition.y * 0.02}px)`,
            transition: 'transform 0.3s ease-out',
          }}
        >
          {tech.icon}
        </div>
      ))}
    </div>
  );
}
