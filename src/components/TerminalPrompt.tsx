import { useState, useRef, useEffect } from 'react';
import type { KeyboardEvent, ReactNode } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './TerminalPrompt.css';

interface CommandOutput {
    command: string;
    output: string | ReactNode;
}

export function TerminalPrompt() {
    const [input, setInput] = useState('');
    const [history, setHistory] = useState<CommandOutput[]>([]);
    const [inputHistory, setInputHistory] = useState<string[]>([]);
    const [historyIndex, setHistoryIndex] = useState(-1);
    const [suggestions, setSuggestions] = useState<string[]>([]);

    const inputRef = useRef<HTMLInputElement>(null);
    const bottomRef = useRef<HTMLDivElement>(null);

    const navigate = useNavigate();
    const location = useLocation();

    const currentPath = location.pathname === '/' ? '~/home' : `~${location.pathname}`;

    // Keep focus on input if clicking anywhere in the document
    useEffect(() => {
        const handleClick = () => inputRef.current?.focus();
        document.addEventListener('click', handleClick);
        return () => document.removeEventListener('click', handleClick);
    }, []);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [history]);

    const handleCommand = (cmd: string) => {
        const trimmed = cmd.trim();
        if (!trimmed) return;

        const parts = trimmed.split(' ');
        const baseCmd = parts[0].toLowerCase();
        let output: string | ReactNode = '';

        switch (baseCmd) {
            case 'help':
                output = 'Available commands: cd, ls, cat, theme, clear, whoami, help, echo, :q!';
                break;
            case 'clear':
                setHistory([]);
                setInput('');
                return;
            case ':q!':
            case 'q':
            case 'quit':
            case 'exit':
                document.dispatchEvent(new CustomEvent('retro-modal-close'));
                output = 'Closing active modals...';
                break;
            case 'whoami':
                output = 'guest';
                break;
            case 'pwd':
                output = `/home/guest${location.pathname === '/' ? '/home' : location.pathname}`;
                break;
            case 'theme':
                const themeOption = parts[1];
                if (themeOption === 'light') {
                    document.documentElement.classList.add('light-theme');
                    output = 'Switched to light theme.';
                } else if (themeOption === 'dark') {
                    document.documentElement.classList.remove('light-theme');
                    output = 'Switched to dark theme.';
                } else {
                    output = 'Usage: theme <light|dark>';
                }
                break;
            case 'cd':
                const target = parts[1];
                if (!target || target === '~' || target === '~/home' || target === '/home') {
                    navigate('/home');
                } else if (target.includes('projects')) {
                    navigate('/projects');
                } else if (target.includes('docs')) {
                    navigate('/docs');
                } else {
                    output = `cd: no such file or directory: ${target}`;
                }
                break;
            case 'ls':
                if (location.pathname === '/projects') {
                    output = 'portfolio-v1  crypto-bot  kernel-module  8bit-terminal';
                } else if (location.pathname === '/docs') {
                    output = 'economic-insights/  technical-blog/  philosophical/';
                } else {
                    output = 'projects/  docs/  about.md';
                }
                break;
            case 'cat':
            case 'vim':
            case 'neofetch':
                const fileTarget = parts[1];
                if (baseCmd === 'neofetch' || (!fileTarget && location.pathname === '/home')) {
                    output = 'Executing neofetch... Check the display window above!';
                    navigate('/home');
                } else if (location.pathname === '/projects' && fileTarget) {
                    document.dispatchEvent(new CustomEvent('open-project', { detail: fileTarget }));
                    output = `Displaying properties for ${fileTarget}... Check the window above!`;
                } else if (location.pathname === '/docs' && fileTarget) {
                    output = `Opening ${fileTarget} in vim simulator...`;
                } else if (fileTarget === 'about.md' && location.pathname === '/home') {
                    document.dispatchEvent(new CustomEvent('open-about'));
                    output = "Opening about.md...";
                } else if (fileTarget === 'about.md') {
                    output = "Opening about.md requires navigating to ~/home first or click suggestion.";
                } else {
                    output = `cat: ${fileTarget || 'missing argument'}: No such file or directory`;
                }
                break;
            case 'echo':
                output = parts.slice(1).join(' ');
                break;
            case 'sudo':
                if (trimmed === 'sudo rm -rf /') {
                    output = 'Permission denied... just kidding, nice try!';
                } else {
                    output = 'guest is not in the sudoers file. This incident will be reported.';
                }
                break;
            case 'matrix':
                output = 'Wake up, Neo... The Matrix has you.';
                break;
            default:
                output = `command not found: ${baseCmd}`;
        }

        setHistory(prev => [...prev, { command: cmd, output }]);
        setInputHistory(prev => [cmd, ...prev]);
        setHistoryIndex(-1);
        setInput('');
    };

    const autocompleteOptions = [
        'cd ~/projects', 'cd ~/docs', 'cd ~/home',
        'theme light', 'theme dark',
        'cat about.md', 'neofetch', 'clear', 'help', 'whoami'
    ];

    const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            handleCommand(input);
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            if (inputHistory.length > 0 && historyIndex < inputHistory.length - 1) {
                const newIndex = historyIndex + 1;
                setHistoryIndex(newIndex);
                setInput(inputHistory[newIndex]);
            }
        } else if (e.key === 'ArrowDown') {
            e.preventDefault();
            if (historyIndex > 0) {
                const newIndex = historyIndex - 1;
                setHistoryIndex(newIndex);
                setInput(inputHistory[newIndex]);
            } else if (historyIndex === 0) {
                setHistoryIndex(-1);
                setInput('');
            }
        } else if (e.key === 'Tab') {
            e.preventDefault();
            if (input.trim() === '') return;

            const trimmedInput = input.trim();
            const matches = autocompleteOptions.filter(opt => opt.startsWith(trimmedInput));

            if (matches.length === 1) {
                setInput(matches[0]);
                setSuggestions([]);
            } else if (matches.length > 1) {
                // Find longest common prefix
                const prefix = matches.reduce((acc, str) => {
                    let i = 0;
                    while (acc[i] && str[i] && acc[i] === str[i]) i++;
                    return acc.slice(0, i);
                });
                setInput(prefix);
                setSuggestions(matches);
            }
        } else {
            // Clear suggestions on any other key
            if (suggestions.length > 0) setSuggestions([]);
        }
    };

    return (
        <div className="terminal-prompt-container">
            <div className="terminal-history">
                {history.map((item, idx) => (
                    <div key={idx} className="history-item">
                        <div className="prompt">
                            <span className="prompt-user">guest@seungkilee</span>
                            <span className="prompt-separator">:</span>
                            <span className="prompt-path">{currentPath}</span>
                            <span className="prompt-symbol">$</span>
                            <span className="history-command">{item.command}</span>
                        </div>
                        {item.output && <div className="command-output">{item.output}</div>}
                    </div>
                ))}
                <div ref={bottomRef} />
            </div>

            <div className="prompt active-prompt">
                <span className="prompt-user">guest@seungkilee</span>
                <span className="prompt-separator">:</span>
                <span className="prompt-path">{currentPath}</span>
                <span className="prompt-symbol">$</span>
                <div className="input-wrapper">
                    <input
                        ref={inputRef}
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={onKeyDown}
                        autoFocus
                        spellCheck={false}
                        autoComplete="off"
                        className="terminal-input"
                    />
                    {suggestions.length > 0 && (
                        <div className="tab-suggestions">
                            {suggestions.map(s => (
                                <span key={s} className="suggestion-item" onClick={() => {
                                    setInput(s);
                                    setSuggestions([]);
                                }}>{s}</span>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            <div className="terminal-shortcuts">
                <span className="shortcut-label">Suggestions: </span>
                <button className="shortcut-btn" onClick={() => handleCommand('theme light')}>theme light</button>
                <button className="shortcut-btn" onClick={() => handleCommand('theme dark')}>theme dark</button>
                <button className="shortcut-btn" onClick={() => handleCommand('cd ~/projects')}>cd ~/projects</button>
                {location.pathname === '/home' && <button className="shortcut-btn" onClick={() => handleCommand('cat about.md')}>cat about.md</button>}
                {location.pathname === '/projects' && <button className="shortcut-btn" onClick={() => handleCommand('cat 8bit-terminal')}>cat 8bit-terminal</button>}
                {location.pathname === '/docs' && <button className="shortcut-btn" onClick={() => handleCommand('vim concurrency.md')}>vim concurrency.md</button>}
            </div>
        </div>
    );
}
