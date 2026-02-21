import type { ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import './TerminalWindow.css';

interface Props {
    children: ReactNode;
    booting?: boolean;
}

export function TerminalWindow({ children, booting = false }: Props) {
    const location = useLocation();
    const currentPath = location.pathname === '/' ? '/home' : location.pathname;

    const title = booting ? 'booting...' : `guest@seungkilee: ~${currentPath}`;

    return (
        <div className="terminal-window-wrapper">
            <div className="terminal-window-glass">
                <div className="terminal-titlebar">
                    <div className="terminal-traffic-lights">
                        <div className="traffic-light close"></div>
                        <div className="traffic-light minimize"></div>
                        <div className="traffic-light maximize"></div>
                    </div>
                    <div className="terminal-title">{title}</div>
                    <div className="terminal-spacer"></div>
                </div>
                <div className="terminal-window-content">
                    {children}
                </div>
            </div>
        </div>
    );
}
