import React, { useEffect, useRef, useState } from 'react';

interface FlippingCardProps {
  delay?: number; // Delay sa milliseconds para sa sequential order
  frontContent: React.ReactNode;
  backContent: React.ReactNode;
  className?: string;
}

export default function FlippingCard({ delay = 0, frontContent, backContent, className = "" }: FlippingCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Sequential Auto-Flip Trigger sa Viewport Scroll o Navigation Visit
            setTimeout(() => {
              setIsFlipped(true);
              // Automatic flip back sa front pagkatapos ng maikling preview para kumpleto ang flip cycle
              setTimeout(() => setIsFlipped(false), 900);
            }, delay);
          }
        });
      },
      { threshold: 0.25 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, [delay]);

  return (
    <div 
      ref={cardRef}
      className={`flip-card-perspective min-h-[200px] cursor-pointer ${className}`}
      onClick={() => setIsFlipped(!isFlipped)} // Manual flip override sa click
    >
      <div className={`flip-card-inner-wrapper ${isFlipped ? 'is-flipped' : ''}`}>
        
        {/* FRONT FACE */}
        <div className="flip-card-face flip-card-front">
          {frontContent}
        </div>

        {/* BACK FACE */}
        <div className="flip-card-face flip-card-back p-6 flex flex-col justify-center items-center text-center space-y-2 border border-amber-500/50 rounded-2xl bg-slate-900/95 shadow-2xl">
          {backContent}
        </div>

      </div>
    </div>
  );
}