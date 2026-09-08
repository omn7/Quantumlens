import { useEffect, useRef } from 'react';

export default function BlinkingDots({
  dotSize = 2,
  gridSpacing = 24,
  dotColor = 'rgba(6, 182, 212, 0.4)',
  blinkSpeed = 0.02,
  className = ''
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      initDots();
    };

    window.addEventListener('resize', handleResize);

    let dots = [];

    function initDots() {
      dots = [];
      const cols = Math.ceil(width / gridSpacing);
      const rows = Math.ceil(height / gridSpacing);

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          dots.push({
            x: c * gridSpacing + gridSpacing / 2,
            y: r * gridSpacing + gridSpacing / 2,
            opacity: Math.random(),
            speed: (Math.random() * 0.015 + 0.005) * (Math.random() > 0.5 ? 1 : -1),
            maxOpacity: Math.random() * 0.6 + 0.2
          });
        }
      }
    }

    initDots();

    function render() {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < dots.length; i++) {
        const dot = dots[i];
        dot.opacity += dot.speed;

        if (dot.opacity > dot.maxOpacity || dot.opacity < 0.05) {
          dot.speed = -dot.speed;
        }

        ctx.fillStyle = dotColor.replace(/[\d.]+\)$/, `${Math.max(0, dot.opacity)})`);
        ctx.beginPath();
        ctx.arc(dot.x, dot.y, dotSize, 0, Math.PI * 2);
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(render);
    }

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [dotSize, gridSpacing, dotColor, blinkSpeed]);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        pointerEvents: 'none',
        zIndex: 0,
        opacity: 0.8
      }}
    />
  );
}
