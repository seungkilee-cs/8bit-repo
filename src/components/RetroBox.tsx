import type { ReactNode } from 'react';
import './RetroBox.css';

interface Props {
    title?: string;
    children: ReactNode;
    className?: string;
}

export function RetroBox({ title, children, className = '' }: Props) {
    return (
        <div className={`retro-box ${className}`}>
            {title && (
                <div className="retro-box-header">
                    <span className="retro-box-title">{title}</span>
                    <div className="retro-box-controls">
                        <span className="retro-box-btn">_</span>
                        <span className="retro-box-btn">X</span>
                    </div>
                </div>
            )}
            <div className="retro-box-content">
                {children}
            </div>
        </div>
    );
}
