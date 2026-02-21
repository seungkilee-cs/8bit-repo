import { useEffect } from 'react';
import type { ReactNode } from 'react';
import './RetroModal.css';

interface Props {
    title?: string;
    children: ReactNode;
    onClose?: () => void;
    className?: string;
}

export function RetroModal({ title, children, onClose, className = '' }: Props) {
    useEffect(() => {
        const handleCustomClose = () => {
            if (onClose) onClose();
        };
        document.addEventListener('retro-modal-close', handleCustomClose);
        return () => document.removeEventListener('retro-modal-close', handleCustomClose);
    }, [onClose]);

    return (
        <div className={`retro-modal-overlay`} onClick={onClose}>
            <div className={`retro-modal ${className}`} onClick={(e) => e.stopPropagation()}>
                {title && (
                    <div className="retro-modal-header">
                        <span className="retro-modal-title">{title}</span>
                        <div className="retro-modal-controls">
                            <span className="retro-modal-btn" onClick={onClose}>X</span>
                        </div>
                    </div>
                )}
                <div className="retro-modal-content">
                    {children}
                </div>
            </div>
        </div>
    );
}
