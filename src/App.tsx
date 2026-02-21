import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { TerminalPrompt } from './components/TerminalPrompt';
import { DotWipeTransition } from './components/DotWipeTransition';
// @ts-ignore
import { Home } from './pages/Home';
// @ts-ignore
import { Projects } from './pages/Projects';
// @ts-ignore
import { Docs } from './pages/Docs';
import { TerminalWindow } from './components/TerminalWindow';
import './App.css';

function MainLayout() {
  const location = useLocation();
  const [booting, setBooting] = useState(true);

  useEffect(() => {
    // Simulate CRT boot sequence only once
    const timer = setTimeout(() => {
      setBooting(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  if (booting) {
    return (
      <TerminalWindow booting>
        <div className="boot-sequence">
          <p>BIOS Date 02/21/26 17:25:16 Ver 1.00</p>
          <p>CPU: 8-Bit Quantum Processor...</p>
          <p>Memory Test: 640K OK</p>
          <p>Initializing Filesystem...</p>
          <p>Loading Kernel... <span className="cursor-blink"></span></p>
        </div>
      </TerminalWindow>
    );
  }

  return (
    <TerminalWindow>
      <main className="terminal-layout">
        <DotWipeTransition triggerKey={location.pathname}>
          <div className="page-content" style={{ flexGrow: 1 }}>
            <Routes location={location}>
              <Route path="/" element={<Navigate to="/home" replace />} />
              <Route path="/home" element={<Home />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/docs" element={<Docs />} />
            </Routes>
          </div>
        </DotWipeTransition>
      </main>
      <TerminalPrompt />
    </TerminalWindow>
  );
}

function App() {
  return (
    <div className="crt app-container">
      <BrowserRouter>
        <MainLayout />
      </BrowserRouter>
    </div>
  );
}

export default App;
