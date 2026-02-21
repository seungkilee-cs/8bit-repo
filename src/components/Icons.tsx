export function SvgIcons() {
    return null; // Just a module holding generic SVGs
}

/* 
 * A collection of simple retro-styled SVG icons for the various tools.
 * Note: These are stylized/minimalist vector approximations to fit the retro theme.
 */

export const GhosttyIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter">
        <path d="M4 22V6c0-2.2 1.8-4 4-4h8c2.2 0 4 1.8 4 4v16l-4-3-4 3-4-3-4 3z" />
        <circle cx="9" cy="10" r="1" fill="currentColor" stroke="none" />
        <circle cx="15" cy="10" r="1" fill="currentColor" stroke="none" />
    </svg>
);

export const NeovimIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square">
        <path d="M3 21V3l9 12V3l9 18-9-12v12z" />
    </svg>
);

export const ZedIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square">
        <path d="M4 4h16l-16 16h16" />
        <path d="M4 12h16" opacity="0.5" />
    </svg>
);

export const TmuxIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square">
        <rect x="3" y="3" width="18" height="18" />
        <path d="M12 3v18M3 12h9" />
    </svg>
);

export const OpencodeIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square">
        <path d="M10 8L4 12l6 4M14 8l6 4-6 4M13 6l-2 12" />
    </svg>
);

export const YouTubeMusicIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square">
        <circle cx="12" cy="12" r="10" />
        <path d="M10 8l6 4-6 4V8z" fill="currentColor" />
    </svg>
);
