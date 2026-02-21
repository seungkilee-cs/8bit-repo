import { useState, useEffect } from 'react';

interface TypewriterProps {
    text: string | string[];
    delay?: number;
    onComplete?: () => void;
    className?: string;
    hideCursorOnComplete?: boolean;
}

export function Typewriter({
    text,
    delay = 30,
    onComplete,
    className = '',
    hideCursorOnComplete = false
}: TypewriterProps) {
    const [content, setContent] = useState('');
    const [currentIndex, setCurrentIndex] = useState(0);
    const fullText = Array.isArray(text) ? text.join('\n') : text;

    useEffect(() => {
        if (currentIndex < fullText.length) {
            const timeout = setTimeout(() => {
                setContent(prev => prev + fullText[currentIndex]);
                setCurrentIndex(prev => prev + 1);
            }, delay);
            return () => clearTimeout(timeout);
        } else if (onComplete) {
            onComplete();
        }
    }, [currentIndex, delay, fullText, onComplete]);

    const isFinished = currentIndex >= fullText.length;

    return (
        <div className={className} style={{ whiteSpace: 'pre-wrap' }}>
            {content}
            {(!isFinished || !hideCursorOnComplete) && <span className="cursor-blink"></span>}
        </div>
    );
}
