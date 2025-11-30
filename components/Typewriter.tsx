import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface TypewriterProps {
  texts: string[];
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseDuration?: number;
  className?: string;
}

export const Typewriter: React.FC<TypewriterProps> = ({
  texts,
  typingSpeed = 150,
  deletingSpeed = 100,
  pauseDuration = 2000,
  className = "",
}) => {
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [textIndex, setTextIndex] = useState(0);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;

    const currentFullText = texts[textIndex % texts.length];

    const handleTyping = () => {
      if (isDeleting) {
        // Deleting
        setDisplayText((prev) => prev.substring(0, prev.length - 1));
        if (displayText.length === 0) {
          setIsDeleting(false);
          setTextIndex((prev) => prev + 1);
        }
      } else {
        // Typing
        setDisplayText((prev) => currentFullText.substring(0, prev.length + 1));
        if (displayText.length === currentFullText.length) {
          // Finished typing, wait before deleting
          timer = setTimeout(() => setIsDeleting(true), pauseDuration);
          return;
        }
      }
    };

    timer = setTimeout(handleTyping, isDeleting ? deletingSpeed : typingSpeed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, textIndex, texts, typingSpeed, deletingSpeed, pauseDuration]);

  return (
    <span className={`inline-block ${className}`}>
      {displayText}
      <motion.span
        animate={{ opacity: [1, 0] }}
        transition={{ duration: 0.5, repeat: Infinity, repeatType: "reverse" }}
        className="inline-block w-[3px] h-[1.2em] ml-1 align-middle bg-blue-500"
      />
    </span>
  );
};