import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import './DotWipe.css';

interface Props {
    children: ReactNode;
    triggerKey: string; // changing this key triggers the wipe
}

export function DotWipeTransition({ children, triggerKey }: Props) {
    const [displayChildren, setDisplayChildren] = useState(children);
    const [isWiping, setIsWiping] = useState(false);

    useEffect(() => {
        setIsWiping(true);

        // Halfway through animation, swap the DOM contents
        const timer1 = setTimeout(() => {
            setDisplayChildren(children);
        }, 400);

        // End of animation
        const timer2 = setTimeout(() => {
            setIsWiping(false);
        }, 800);

        return () => {
            clearTimeout(timer1);
            clearTimeout(timer2);
        };
    }, [triggerKey, children]);

    return (
        <>
            {displayChildren}
            {isWiping && (
                <div className="dot-wipe-overlay">
                    <div className="dot-wipe-progress"></div>
                </div>
            )}
        </>
    );
}
