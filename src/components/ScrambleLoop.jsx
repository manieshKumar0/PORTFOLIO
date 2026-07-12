import { useState, useEffect, useRef } from 'react';

const DEFAULT_CHARS = 'アァカサタナハマヤャラワガザダバパイィキシチニヒミリヰギジヂビピウゥクスツヌフムユュルグズブヅプエェケセテネヘメレゲゼデベペオォコソトノホモヨョロゴゾドボポヴッン!<>-_\\/[]{}—=+*^?#_';

export default function ScrambleLoop({ words, interval = 3000, className = '', charset = DEFAULT_CHARS }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [displayArray, setDisplayArray] = useState(null);
  
  const originalText = useRef(words[0]);
  const frameRef = useRef(0);
  const spanRef = useRef(null);
  const isFirstRender = useRef(true);
  
  useEffect(() => {
    let timer;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          timer = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % words.length);
          }, interval);
        } else {
          clearInterval(timer);
        }
      },
      { threshold: 0.1 }
    );

    if (spanRef.current) {
      observer.observe(spanRef.current);
    }

    return () => {
      observer.disconnect();
      clearInterval(timer);
    };
  }, [words, interval]);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    const newText = words[currentIndex];
    const oldText = originalText.current;
    originalText.current = newText;
    
    let frame = 0;
    const length = newText.length;
    const queue = [];
    
    for (let i = 0; i < length; i++) {
      const char = newText[i];
      const fromChar = i < oldText.length ? oldText[i] : (char === ' ' ? ' ' : charset[Math.floor(Math.random() * charset.length)]);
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
      } else {
        setDisplayArray(arr);
        frameRef.current = requestAnimationFrame(update);
        frame++;
      }
    };

    cancelAnimationFrame(frameRef.current);
    frameRef.current = requestAnimationFrame(update);

    return () => cancelAnimationFrame(frameRef.current);
  }, [currentIndex, words, charset]);

  return (
    <span ref={spanRef} style={{ position: 'relative', display: 'inline-block' }}>
      <span style={{ visibility: 'hidden' }} className={className}>{originalText.current}</span>
      <span className={className} style={{ position: 'absolute', left: 0, top: 0, whiteSpace: 'nowrap' }}>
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
        )) : (words[currentIndex])}
      </span>
    </span>
  );
}
