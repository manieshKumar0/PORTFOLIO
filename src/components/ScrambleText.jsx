import { useState, useEffect, useRef } from 'react';

const DEFAULT_CHARS = 'アァカサタナハマヤャラワガザダバパイィキシチニヒミリヰギジヂビピウゥクスツヌフムユュルグズブヅプエェケセテネヘメレゲゼデベペオォコソトノホモヨョロゴゾドボポヴッン!<>-_\\/[]{}—=+*^?#_';

export default function ScrambleText({ text, delay = 0, className = '', charset = DEFAULT_CHARS, initialText = '' }) {
  const [displayArray, setDisplayArray] = useState(() => {
    return initialText ? initialText.split('').map(char => ({ char, isFinal: false })) : null;
  });
  const [isScrambling, setIsScrambling] = useState(false);
  const originalText = useRef(text);
  const frameRef = useRef(0);
  const spanRef = useRef(null);
  const hasScrambled = useRef(false);

  useEffect(() => {
    originalText.current = text;
  }, [text]);

  const scramble = () => {
    if (isScrambling || hasScrambled.current) return;
    setIsScrambling(true);
    hasScrambled.current = true;
    
    let frame = 0;
    const length = originalText.current.length;
    const queue = [];
    
    // Ensure the initialText is padded or truncated to match the final text length for the starting frame
    const startStr = initialText || text;

    for (let i = 0; i < length; i++) {
      const char = originalText.current[i];
      const fromChar = i < startStr.length ? startStr[i] : (char === ' ' ? ' ' : charset[Math.floor(Math.random() * charset.length)]);
      queue.push({
        from: fromChar,
        to: char,
        start: Math.floor(Math.random() * 20),
        end: Math.floor(Math.random() * 20) + Math.floor(Math.random() * 30)
      });
    }

    const update = () => {
      let arr = [];
      let complete = 0;

      for (let i = 0; i < length; i++) {
        let { from, to, start, end } = queue[i];
        
        if (frame >= end) {
          complete++;
          arr.push({ char: to, isFinal: true });
        } else if (frame >= start) {
          if (!to || to === ' ') {
            arr.push({ char: ' ', isFinal: false });
          } else {
            arr.push({ char: charset[Math.floor(Math.random() * charset.length)], isFinal: false });
          }
        } else {
          arr.push({ char: from, isFinal: false });
        }
      }

      if (complete === length) {
        setDisplayArray(null);
        setIsScrambling(false);
      } else {
        setDisplayArray(arr);
        frameRef.current = requestAnimationFrame(update);
        frame++;
      }
    };

    frameRef.current = requestAnimationFrame(update);
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(scramble, delay);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (spanRef.current) {
      observer.observe(spanRef.current);
    }

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frameRef.current);
    };
  }, [delay]);

  return (
    <span 
      ref={spanRef}
      className={className} 
      style={{ position: 'relative', display: 'inline-block' }}
    >
      {/* Invisible placeholder ensures the container never changes size */}
      <span style={{ visibility: 'hidden' }}>{text}</span>
      {/* Absolutely positioned visible text */}
      <span style={{ position: 'absolute', left: 0, top: 0, whiteSpace: 'nowrap' }}>
        {displayArray ? displayArray.map((item, i) => (
          <span 
            key={i} 
            style={{
              fontFamily: item.isFinal ? "inherit" : "'Courier New', Courier, monospace",
              fontWeight: item.isFinal ? "inherit" : 100,
              opacity: item.isFinal ? 1 : 0.7,
              fontStyle: item.isFinal ? "inherit" : "normal"
            }}
          >
            {item.char}
          </span>
        )) : (text)}
      </span>
    </span>
  );
}
