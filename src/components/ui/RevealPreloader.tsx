import React, { useEffect, useRef, useState } from 'react';
import { motion, useAnimation } from 'framer-motion';

type BlindsEasing = 'linear' | 'easeIn' | 'easeOut' | 'easeInOut' | 'custom';

export interface RevealPreloaderProps {
  logoText?: string;
  backgroundColor?: string;
  textColor?: string;
  underlineColor?: string;
  underlineThickness?: number;
  autoStart?: boolean;
  blindsEasing?: BlindsEasing;
  zIndex?: number;
  onComplete?: () => void;
}

const EASING_MAP: Record<BlindsEasing, [number, number, number, number]> = {
  linear: [0, 0, 1, 1],
  easeIn: [0.42, 0, 1, 1],
  easeOut: [0, 0, 0.58, 1],
  easeInOut: [0.42, 0, 0.58, 1],
  custom: [0.76, 0, 0.24, 1],
};

export const RevealPreloader: React.FC<RevealPreloaderProps> = ({
  logoText = 'HEMANT CHOUDHARY',
  backgroundColor = 'var(--bg-primary)',
  textColor = 'var(--text-primary)',
  underlineColor = 'var(--accent-amber)',
  underlineThickness = 2,
  autoStart = true,
  blindsEasing = 'custom',
  zIndex = 9999,
  onComplete,
}) => {
  const [animationComplete, setAnimationComplete] = useState(false);
  const [shouldRender, setShouldRender] = useState(() => {
    if (
      typeof window !== 'undefined' &&
      (window.matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.webdriver)
    ) {
      return false;
    }
    return true;
  });

  const topControls = useAnimation();
  const bottomControls = useAnimation();
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  const letters = logoText.split('');
  const letterDelay = 0.055;
  const underlineDelay = letters.length * letterDelay + 0.35;
  const fadeOutDelay = underlineDelay + 0.55 + 1.0;
  const blindsDelay = fadeOutDelay + 0.3;

  useEffect(() => {
    if (!autoStart || !shouldRender) return;

    let cancelled = false;
    let removeTimer = 0;

    const runAnimation = async () => {
      await new Promise((resolve) => window.setTimeout(resolve, blindsDelay * 1000));
      if (cancelled) return;

      await Promise.all([
        topControls.start({
          y: '-100%',
          transition: { duration: 0.6, ease: EASING_MAP[blindsEasing] },
        }),
        bottomControls.start({
          y: '100%',
          transition: { duration: 0.6, ease: EASING_MAP[blindsEasing] },
        }),
      ]);

      if (cancelled) return;
      setAnimationComplete(true);
      removeTimer = window.setTimeout(() => {
        if (!cancelled) setShouldRender(false);
      }, 100);
      onCompleteRef.current?.();
    };

    runAnimation();

    return () => {
      cancelled = true;
      topControls.stop();
      bottomControls.stop();
      if (removeTimer) window.clearTimeout(removeTimer);
    };
  }, [autoStart, shouldRender, topControls, bottomControls, blindsDelay, blindsEasing]);

  if (!shouldRender) return null;

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex,
        pointerEvents: animationComplete ? 'none' : 'auto',
      }}
    >
      <motion.div
        animate={topControls}
        initial={{ y: 0 }}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '50%',
          backgroundColor,
          pointerEvents: animationComplete ? 'none' : 'auto',
        }}
      />
      <motion.div
        animate={bottomControls}
        initial={{ y: 0 }}
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          width: '100%',
          height: '50%',
          backgroundColor,
          pointerEvents: animationComplete ? 'none' : 'auto',
        }}
      />
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ delay: fadeOutDelay, duration: 0.3 }}
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 16,
          zIndex: zIndex + 1,
          pointerEvents: animationComplete ? 'none' : 'auto',
        }}
      >
        <div
          style={{
            display: 'flex',
            color: textColor,
            fontFamily: 'var(--font-display)',
            fontWeight: 200,
            fontSize: 'clamp(2.5rem, 6vw, 4.75rem)',
            lineHeight: 1,
            letterSpacing: '0.02em',
            whiteSpace: 'nowrap',
          }}
        >
          {letters.map((letter, index) => (
            <motion.span
              key={`${letter}-${index}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: index * letterDelay,
                duration: 0.4,
                ease: [0.25, 0.1, 0.25, 1],
              }}
              style={{ display: 'inline-block' }}
            >
              {letter === ' ' ? '\u00A0' : letter}
            </motion.span>
          ))}
        </div>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: '100%' }}
          transition={{
            delay: underlineDelay,
            duration: 0.6,
            ease: [0.76, 0, 0.24, 1],
          }}
          style={{
            height: underlineThickness,
            backgroundColor: underlineColor,
          }}
        />
      </motion.div>
    </div>
  );
};

export default RevealPreloader;
