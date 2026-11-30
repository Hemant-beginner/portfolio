import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';

export interface TypingLoopCursor {
  visible?: boolean;
  character?: string;
  color?: string;
  blink?: boolean;
}

export interface TypingLoopTextProps {
  prefix?: string;
  phrases?: string[];
  tag?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  typeSpeed?: number;
  deleteSpeed?: number;
  pause?: number;
  loop?: boolean;
  reserve?: boolean;
  align?: 'left' | 'center' | 'right';
  color?: string;
  typedColor?: string;
  cursor?: TypingLoopCursor;
  className?: string;
  style?: React.CSSProperties;
}

const JUSTIFY: Record<'left' | 'center' | 'right', string> = {
  left: 'flex-start',
  center: 'center',
  right: 'flex-end',
};

const NEXT_DELAY = 250;

const VISUALLY_HIDDEN: React.CSSProperties = {
  position: 'absolute',
  width: 1,
  height: 1,
  margin: -1,
  padding: 0,
  overflow: 'hidden',
  clip: 'rect(0, 0, 0, 0)',
  whiteSpace: 'nowrap',
  border: 0,
};

export const TypingLoopText: React.FC<TypingLoopTextProps> = ({
  prefix = 'We design ',
  phrases = ['websites.', 'brands.', 'products.'],
  tag: Tag = 'h1',
  typeSpeed = 70,
  deleteSpeed = 40,
  pause = 1.5,
  loop = true,
  reserve = true,
  align = 'left',
  color,
  typedColor = '#f59e0b',
  cursor: cursorProp,
  className = '',
  style,
}) => {
  const cursor = {
    visible: true,
    character: '|',
    color: typedColor,
    blink: true,
    ...cursorProp,
  };

  const list = useMemo(
    () => phrases.filter(Boolean).map((phrase) => Array.from(phrase)),
    [phrases]
  );
  const phrasesKey = phrases.join('\n');
  const longest = useMemo(
    () => list.reduce((acc, phrase) => (phrase.length > acc.length ? phrase : acc), [] as string[]),
    [list]
  );

  const rootRef = useRef<HTMLElement | null>(null);
  const [started, setStarted] = useState(false);
  const [index, setIndex] = useState(0);
  const [count, setCount] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const element = rootRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setStarted(true);
        observer.disconnect();
      }
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started || list.length === 0) return;

    const phrase = list[index % list.length];
    let delay = typeSpeed;
    let next = () => setCount((c) => c + 1);

    if (!deleting && count >= phrase.length) {
      if (!loop && index >= list.length - 1) return;
      delay = pause * 1000;
      next = () => setDeleting(true);
    } else if (deleting && count > 0) {
      delay = deleteSpeed;
      next = () => setCount((c) => c - 1);
    } else if (deleting) {
      delay = NEXT_DELAY;
      next = () => {
        setDeleting(false);
        setIndex((i) => (i + 1) % list.length);
      };
    }

    const timer = window.setTimeout(next, delay);
    return () => window.clearTimeout(timer);
  }, [started, index, count, deleting, phrasesKey, list, typeSpeed, deleteSpeed, pause, loop]);

  const current = list.length ? list[index % list.length] : [];
  const typed = current.slice(0, count).join('');

  const cursorElement = cursor.visible ? (
    <motion.span
      aria-hidden="true"
      style={{ color: cursor.color }}
      animate={{ opacity: cursor.blink ? [1, 1, 0, 0] : 1 }}
      transition={{ duration: 1, times: [0, 0.5, 0.5, 1], repeat: Infinity, ease: 'linear' }}
    >
      {cursor.character}
    </motion.span>
  ) : null;

  const line = (
    <>
      {prefix}
      <span style={{ color: typedColor }}>{typed}</span>
      {cursorElement}
    </>
  );

  return (
    <Tag
      ref={(el: HTMLElement | null) => {
        rootRef.current = el;
      }}
      className={className}
      style={{
        position: 'relative',
        display: 'inline-block',
        margin: 0,
        color,
        whiteSpace: 'pre-wrap',
        ...style,
      }}
    >
      <span style={VISUALLY_HIDDEN}>
        {prefix}
        {current.join('')}
      </span>
      {reserve ? (
        <>
          <span aria-hidden="true" style={{ visibility: 'hidden' }}>
            {prefix}
            {longest.join('')}
            {cursor.visible ? cursor.character : null}
          </span>
          <span
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              justifyContent: JUSTIFY[align],
            }}
          >
            <span>{line}</span>
          </span>
        </>
      ) : (
        <span aria-hidden="true">{line}</span>
      )}
    </Tag>
  );
};

export default TypingLoopText;
