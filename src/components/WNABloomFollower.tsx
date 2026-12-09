import { useEffect, useRef, useState } from "react";

interface WNABloomFollowerProps {
  isActive: boolean;
  originPos?: { x: number; y: number } | null;
  onClose: () => void;
}

export function WNABloomFollower({ isActive, originPos, onClose }: WNABloomFollowerProps) {
  const flowerRef = useRef<HTMLDivElement>(null);
  const [isClosing, setIsClosing] = useState(false);
  const [isRendered, setIsRendered] = useState(false);
  const [isTouchOrReduced, setIsTouchOrReduced] = useState(false);

  // Position and velocity refs (to prevent repeated React state re-renders)
  const pos = useRef({
    currentX: originPos ? originPos.x : window.innerWidth / 2,
    currentY: originPos ? originPos.y : window.innerHeight / 2,
    targetX: originPos ? originPos.x : window.innerWidth / 2,
    targetY: originPos ? originPos.y : window.innerHeight / 2,
    angle: 0,
    targetAngle: 0,
  });

  const requestRef = useRef<number | null>(null);

  useEffect(() => {
    // Check for touch device or reduced motion
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setIsTouchOrReduced(isTouch || prefersReducedMotion);

    if (isTouch || prefersReducedMotion) {
      if (isActive) {
        setIsRendered(true);
        setIsClosing(false);
      } else if (isRendered) {
        setIsClosing(true);
        const t = setTimeout(() => {
          setIsRendered(false);
          setIsClosing(false);
        }, 300);
        return () => clearTimeout(t);
      }
      return;
    }

    if (isActive) {
      setIsRendered(true);
      setIsClosing(false);

      if (originPos) {
        pos.current.currentX = originPos.x;
        pos.current.currentY = originPos.y;
        pos.current.targetX = originPos.x;
        pos.current.targetY = originPos.y;
      }

      const handleMouseMove = (e: MouseEvent) => {
        // Offset slightly above-right of cursor so it doesn't obscure the cursor arrow
        pos.current.targetX = e.clientX + 22;
        pos.current.targetY = e.clientY - 26;
      };

      window.addEventListener("mousemove", handleMouseMove, { passive: true });

      let lastX = pos.current.currentX;
      let startTime = performance.now();

      const animate = (time: number) => {
        const lerpFactor = 0.085;
        const dx = pos.current.targetX - pos.current.currentX;
        const dy = pos.current.targetY - pos.current.currentY;

        pos.current.currentX += dx * lerpFactor;
        pos.current.currentY += dy * lerpFactor;

        // Velocity-based subtle tilt + gentle breathing idle oscillation
        const speedX = pos.current.currentX - lastX;
        lastX = pos.current.currentX;
        const idleWobble = Math.sin((time - startTime) * 0.003) * 6;
        pos.current.targetAngle = speedX * 1.8 + idleWobble;
        pos.current.angle += (pos.current.targetAngle - pos.current.angle) * 0.1;

        if (flowerRef.current) {
          flowerRef.current.style.transform = `translate3d(${pos.current.currentX}px, ${pos.current.currentY}px, 0) rotate(${pos.current.angle}deg)`;
        }

        requestRef.current = requestAnimationFrame(animate);
      };

      requestRef.current = requestAnimationFrame(animate);

      return () => {
        window.removeEventListener("mousemove", handleMouseMove);
        if (requestRef.current) cancelAnimationFrame(requestRef.current);
      };
    } else if (isRendered) {
      // Trigger closing petal fold animation
      setIsClosing(true);
      const timer = setTimeout(() => {
        setIsRendered(false);
        setIsClosing(false);
        onClose();
      }, 550);
      return () => clearTimeout(timer);
    }
  }, [isActive, originPos, onClose]);

  if (!isRendered) return null;

  return (
    <div
      ref={flowerRef}
      className={
        isTouchOrReduced
          ? "fixed bottom-20 right-4 sm:bottom-20 sm:right-6 z-40 pointer-events-none select-none transition-opacity duration-300"
          : "fixed top-0 left-0 -ml-7 -mt-7 z-50 pointer-events-none select-none transition-opacity duration-300 will-change-transform"
      }
      style={
        isTouchOrReduced
          ? undefined
          : {
              transform: `translate3d(${pos.current.currentX}px, ${pos.current.currentY}px, 0)`,
            }
      }
      aria-hidden="true"
    >
      {/* Botanical Illustrated Flower */}
      <div
        className={`relative w-14 h-14 ${
          isClosing
            ? "animate-[bloomClose_0.55s_cubic-bezier(0.4,0,0.2,1)_forwards]"
            : "animate-[bloomOpen_0.65s_cubic-bezier(0.34,1.56,0.64,1)_forwards]"
        }`}
      >
        {/* Glow halo behind flower */}
        <div className="absolute inset-0 bg-[#E9BFC0]/30 rounded-full blur-md -z-10" />

        <svg
          viewBox="0 0 100 100"
          className="w-full h-full drop-shadow-[0_4px_12px_rgba(113,60,76,0.22)]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <radialGradient id="bloomCenter" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFF9E6" />
              <stop offset="65%" stopColor="#E9D7A8" />
              <stop offset="100%" stopColor="#C9795D" />
            </radialGradient>
            <linearGradient id="petalGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F7E5E5" />
              <stop offset="60%" stopColor="#E9BFC0" />
              <stop offset="100%" stopColor="#C7797B" />
            </linearGradient>
            <linearGradient id="petalGrad2" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFFDFC" />
              <stop offset="50%" stopColor="#E9BFC0" />
              <stop offset="100%" stopColor="#A95D60" />
            </linearGradient>
          </defs>

          {/* Outer Layer: 8 Organic Botanical Petals */}
          {[0, 45, 90, 135, 180, 225, 270, 315].map((rot, i) => (
            <path
              key={`outer-${i}`}
              d="M50 50 C44 32 36 14 50 4 C64 14 56 32 50 50 Z"
              fill="url(#petalGrad1)"
              stroke="#713C4C"
              strokeWidth="1.2"
              strokeLinejoin="round"
              opacity="0.95"
              transform={`rotate(${rot} 50 50)`}
            />
          ))}

          {/* Inner Layer: 8 Offset Smaller Highlight Petals */}
          {[22.5, 67.5, 112.5, 157.5, 202.5, 247.5, 292.5, 337.5].map((rot, i) => (
            <path
              key={`inner-${i}`}
              d="M50 50 C46 36 41 24 50 16 C59 24 54 36 50 50 Z"
              fill="url(#petalGrad2)"
              stroke="#C7797B"
              strokeWidth="1"
              opacity="0.98"
              transform={`rotate(${rot} 50 50)`}
            />
          ))}

          {/* Golden Pistil Core */}
          <circle
            cx="50"
            cy="50"
            r="11"
            fill="url(#bloomCenter)"
            stroke="#713C4C"
            strokeWidth="1.4"
          />

          {/* Tiny Stamen Dots */}
          {[0, 60, 120, 180, 240, 300].map((rot, i) => (
            <circle
              key={`dot-${i}`}
              cx="50"
              cy="44"
              r="1.4"
              fill="#713C4C"
              transform={`rotate(${rot} 50 50)`}
            />
          ))}
          <circle cx="50" cy="50" r="2.2" fill="#713C4C" />
        </svg>

        {/* Floating Sparkle Micro-particles */}
        <span className="absolute -top-1 -right-1 text-[9px] text-[#E9D7A8] animate-ping font-serif">
          ✧
        </span>
        <span className="absolute -bottom-1 -left-1 text-[8px] text-[#C7797B] animate-pulse font-serif">
          ✳
        </span>
      </div>
    </div>
  );
}
