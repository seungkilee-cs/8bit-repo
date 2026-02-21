import { useState } from 'react';
import { Typewriter } from '../components/Typewriter';
import './Docs.css';

export function Docs() {
    const [activeDoc, setActiveDoc] = useState<string | null>(null);

    if (!activeDoc) {
        return (
            <div className="docs-container">
                <h2 style={{ marginBottom: '1rem', color: 'var(--color-accent)' }}>{'>'} ls -l ~/docs</h2>
                <div className="docs-list">
                    <div className="doc-item dir" onClick={() => setActiveDoc('economic-insights/wealth-cycles.md')}>
                        <span className="perms">drwxr-xr-x</span>
                        <span className="name">economic-insights/</span>
                    </div>
                    <div className="doc-item dir" onClick={() => setActiveDoc('technical-blog/concurrency.md')}>
                        <span className="perms">drwxr-xr-x</span>
                        <span className="name">technical-blog/</span>
                    </div>
                    <div className="doc-item dir" onClick={() => setActiveDoc('philosophical/determinism.md')}>
                        <span className="perms">drwxr-xr-x</span>
                        <span className="name">philosophical/</span>
                    </div>
                </div>
                <p className="docs-hint" style={{ marginTop: '2rem', color: 'var(--color-text-dim)' }}>
                    Click to open an article in `vim`.
                </p>
            </div>
        );
    }

    const generateContent = () => {
        if (activeDoc.includes('economic')) {
            return [
                `# ${activeDoc.split('/').pop()}`,
                '',
                'The flow of capital inevitably follows paths of least resistance.',
                'In this essay, we explore how macroeconomic cycles mirror system entropy,',
                'and why decentralized markets correct faster than heavily regulated ones.',
                '',
                '> "Markets are never wrong; opinions often are."',
            ];
        } else if (activeDoc.includes('technical')) {
            return [
                `# ${activeDoc.split('/').pop()}`,
                '',
                'Understanding concurrency models in modern software architectures.',
                'Event-driven, asynchronous I/O vs multithreaded blocking.',
                'We look at how Node.js and Go handle heavy workloads differently.',
                '',
                'Code snippet:',
                '  go func() {',
                '      fmt.Println("Concurrency is not parallelism")',
                '  }()'
            ];
        } else {
            return [
                `# ${activeDoc.split('/').pop()}`,
                '',
                'Are we simply complex state machines executing pre-compiled logic?',
                'The classical determinism argument vs quantum probability.',
                'If my code has bugs, is it the compiler\'s fault?',
            ];
        }
    };

    return (
        <div className="vim-container">
            <div className="vim-content">
                <Typewriter
                    text={generateContent()}
                    delay={15}
                />
                <div className="vim-empty-lines">
                    {Array.from({ length: 8 }).map((_, i) => (
                        <div key={i} className="vim-line">
                            <span className="vim-tilde">~</span>
                        </div>
                    ))}
                </div>
            </div>
            <div className="vim-statusbar">
                <div className="vim-status-left">
                    <span className="vim-mode">NORMAL</span>
                    <span className="vim-filename">{activeDoc}</span>
                    <span className="vim-modified">[RO]</span>
                </div>
                <div className="vim-status-right">
                    <span className="vim-encoding">utf-8</span>
                    <span className="vim-filetype">markdown</span>
                    <span className="vim-cursor-pos">1,1</span>
                    <span className="vim-percent">Top</span>
                </div>
            </div>
            <button className="vim-exit-btn" onClick={() => setActiveDoc(null)}>
                :q!
            </button>
        </div>
    );
}
