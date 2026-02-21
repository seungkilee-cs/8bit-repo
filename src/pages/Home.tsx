import { useState, useEffect } from 'react';
import { Typewriter } from '../components/Typewriter';
import { RetroModal } from '../components/RetroModal';
import { AvatarGrid } from '../components/AvatarGrid';
import { GhosttyIcon, NeovimIcon, ZedIcon, TmuxIcon, OpencodeIcon, YouTubeMusicIcon } from '../components/Icons';
import './Home.css';

export function Home() {
    const [showAbout, setShowAbout] = useState(false);

    useEffect(() => {
        const handleOpenAbout = () => setShowAbout(true);
        document.addEventListener('open-about', handleOpenAbout);
        return () => document.removeEventListener('open-about', handleOpenAbout);
    }, []);

    const changeColors = (color: string) => {
        document.documentElement.style.setProperty('--color-text', color);
        // Also subtle accent update based on text
        document.documentElement.style.setProperty('--color-accent', color);
        // Ensure dark-theme resets background appropriately 
        if (!document.documentElement.classList.contains('light-theme')) {
            document.documentElement.style.setProperty('--color-bg', '#000000');
        }
    };

    return (
        <div className="home-container">
            <div className="neofetch-container">
                <div className="neofetch-avatar">
                    <AvatarGrid />
                </div>
                <div className="neofetch-info">
                    <div className="neofetch-header">
                        <span className="user-text">guest</span>@<span className="host-text">seungkilee</span>
                    </div>
                    <div className="neofetch-divider">-------------------</div>
                    <div className="rpg-stats">
                        <div className="stat-row">
                            <span className="stat-label">HP</span>
                            <div className="stat-bar-container"><div className="stat-bar hp-bar" style={{ width: '100%' }}></div></div>
                            <span className="stat-value">999/999</span>
                        </div>
                        <div className="stat-row">
                            <span className="stat-label">MP</span>
                            <div className="stat-bar-container"><div className="stat-bar mp-bar" style={{ width: '85%' }}></div></div>
                            <span className="stat-value">850/999</span>
                        </div>
                        <div className="stat-row">
                            <span className="stat-label">EXP</span>
                            <div className="stat-bar-container"><div className="stat-bar exp-bar" style={{ width: '60%' }}></div></div>
                            <span className="stat-value">Lv.42</span>
                        </div>
                    </div>
                    <div className="neofetch-row" style={{ marginTop: '0.5rem' }}><span className="neofetch-label">OS:</span> Portfolio-OS 1.0</div>
                    <div className="neofetch-row"><span className="neofetch-label">Class:</span> Software Engineer / Wizard</div>
                    <div className="neofetch-row"><span className="neofetch-label">Kernel:</span> React 18.x</div>
                    <div className="neofetch-row"><span className="neofetch-label">Uptime:</span> 9,001 days, 13 hours, 37 mins</div>
                    <div className="neofetch-row"><span className="neofetch-label">Shell:</span> zsh 5.9</div>

                    <div className="neofetch-tools-title">{">>"} INVENTORY & TOOLS</div>
                    <div className="tool-badges">
                        <span className="tool-badge"><GhosttyIcon /> Ghostty</span>
                        <span className="tool-badge"><NeovimIcon /> Neovim</span>
                        <span className="tool-badge"><ZedIcon /> Zed</span>
                        <span className="tool-badge"><TmuxIcon /> Tmux</span>
                        <span className="tool-badge"><OpencodeIcon /> Opencode</span>
                        <span className="tool-badge" style={{ whiteSpace: 'nowrap' }}><YouTubeMusicIcon /> YouTube Music</span>
                    </div>

                    <div className="neofetch-colors" style={{ cursor: 'pointer' }}>
                        <div className="color-block c1" onClick={() => changeColors('#ff3333')}></div>
                        <div className="color-block c2" onClick={() => changeColors('#ffb000')}></div>
                        <div className="color-block c3" onClick={() => changeColors('#33ff00')}></div>
                        <div className="color-block c4" onClick={() => changeColors('#00ffcc')}></div>
                        <div className="color-block c5" onClick={() => changeColors('#007aff')}></div>
                        <div className="color-block c6" onClick={() => changeColors('#cc00ff')}></div>
                        <div className="color-block c7" onClick={() => changeColors('#ffffff')}></div>
                        <div className="color-block c8" onClick={() => {
                            // Reset
                            document.documentElement.style.removeProperty('--color-text');
                            document.documentElement.style.removeProperty('--color-accent');
                            document.documentElement.style.removeProperty('--color-bg');
                        }}></div>
                    </div>
                </div>
            </div>

            <button className="shortcut-btn" style={{ marginTop: '1rem' }} onClick={() => setShowAbout(true)}>cat about.md</button>

            {showAbout && (
                <RetroModal title="about.md" className="about-box" onClose={() => setShowAbout(false)}>
                    <Typewriter
                        text={[
                            "Hi, I'm Seungki.",
                            "I build resilient software, explore economic theories, and philosophize about the future.",
                            "This space is my digital garden, built entirely as a retro terminal.",
                            "Feel free to explore the files using 'cd' and 'ls', or click around if you must."
                        ]}
                        delay={25}
                        hideCursorOnComplete={false}
                    />
                </RetroModal>
            )}
        </div>
    );
}
