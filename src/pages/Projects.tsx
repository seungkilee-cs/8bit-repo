import { useState, useEffect } from 'react';
import { Typewriter } from '../components/Typewriter';
import { RetroModal } from '../components/RetroModal';
import './Projects.css';

interface Project {
    name: string;
    permissions: string;
    size: string;
    date: string;
    description: string;
    tech: string[];
}

const projects: Project[] = [
    { name: 'portfolio-v1', permissions: 'drwxr-xr-x', size: '4096', date: 'Feb 10 14:22', description: 'Previous iteration of personal portfolio. Too much CSS fluff.', tech: ['React', 'SCSS'] },
    { name: 'crypto-bot', permissions: '-rwxr-xr-x', size: '15M', date: 'Jan 05 09:15', description: 'Automated algorithmic trading system based on momentum strategies.', tech: ['Python', 'Pandas', 'Binance API'] },
    { name: 'kernel-module', permissions: '-rw-r--r--', size: '204K', date: 'Dec 12 2024', description: 'A custom linux kernel module for optimized networking packet filtering.', tech: ['C', 'Linux Kernel'] },
    { name: '8bit-terminal', permissions: 'drwxrwxr-x', size: '4096', date: 'Feb 21 17:25', description: 'The current website you are viewing. Built with retro aesthetics.', tech: ['React', 'Vite', 'TypeScript', 'CSS Vars'] },
];

export function Projects() {
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);

    useEffect(() => {
        const handleOpenProject = (e: Event) => {
            const ce = e as CustomEvent<string>;
            const proj = projects.find(p => p.name === ce.detail);
            if (proj) {
                setSelectedProject(proj);
            }
        };
        document.addEventListener('open-project', handleOpenProject);
        return () => document.removeEventListener('open-project', handleOpenProject);
    }, []);

    return (
        <div className="projects-container">
            <h2 style={{ marginBottom: '1rem', color: 'var(--color-accent)' }}>{'>'} ls -al ~/projects</h2>
            <div className="ls-output">
                <div className="ls-header">
                    <span className="ls-col perms">Permissions</span>
                    <span className="ls-col size">Size</span>
                    <span className="ls-col date">Last Modified</span>
                    <span className="ls-col name">Name</span>
                </div>
                {projects.map(p => (
                    <div key={p.name} className="ls-row" onClick={() => setSelectedProject(p)}>
                        <span className="ls-col perms">{p.permissions}</span>
                        <span className="ls-col size">{p.size}</span>
                        <span className="ls-col date">{p.date}</span>
                        <span className={`ls-col name ${p.permissions.startsWith('d') ? 'dir' : 'exec'}`}>{p.name}</span>
                    </div>
                ))}
            </div>

            {selectedProject && (
                <RetroModal title={`cat ${selectedProject.name}`} className="project-detail-box" onClose={() => setSelectedProject(null)}>
                    <Typewriter
                        key={selectedProject.name}
                        text={[
                            `Name: ${selectedProject.name}`,
                            `Description: ${selectedProject.description}`,
                            `Tech Stack: [${selectedProject.tech.join(', ')}]`,
                            '',
                            '> execution ready.'
                        ]}
                        delay={20}
                    />
                </RetroModal>
            )}
        </div>
    );
}
