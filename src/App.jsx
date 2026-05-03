import React, { useState, useEffect, useRef } from 'react';

const APP_VERSION = "3.0.0-PRO";
const USERNAME = "klown3d";
const REAL_NAME = "Geronimo Carpignano";
const EMAIL = "carpignanogeronimo@gmail.com";

const BOOT_SEQUENCE = [
  "BIOS Date 05/03/26 14:11:32 Ver 08.00.15",
  "CPU : Intel(R) Core(TM) i9-14900K CPU @ 3.20GHz",
  "Speed : 3.20 GHz",
  "262144 MB System RAM Passed",
  "System BIOS shadowed",
  "Video BIOS shadowed",
  "Fixed Disk 0: SAMSUNG MZVLB1T0HALR-00000",
  "Mouse initialized",
  " ",
  "Loading kernel modules...",
  "[OK] Mounted root file system.",
  "[OK] Started Network Manager.",
  "[OK] Started Neural Engine Server.",
  "[OK] Started Security Protocol Alpha.",
  " ",
  "Welcome to Klown3d Workspace."
];

const ASCII_LOGO = `
  _  ___                     _____     _ 
 | |/ / |                   |____ |   | |
 | ' /| | _____      ___ __     / / __| |
 |  < | |/ _ \\ \\ /\\ / / '_ \\    \\ \\/ _\` |
 | . \\| | (_) \\ V  V /| | | |___/ / (_| |
 |_|\\_\\_|\\___/ \\_/\\_/ |_| |_|\\___/ \\__,_|
                                         
`;

const PROJECTS = {
  "1": { name: "Baby AI", url: "https://github.com/Klown3d/Baby_IA" },
  "2": { name: "BlueSky Fintech", url: "https://github.com/Klown3d/Bank_Antifraud" },
  "3": { name: "LaborTracker", url: "https://github.com/Klown3d/Laboral-Tracker " }
};

const App = () => {
  const [history, setHistory] = useState([]);
  const [input, setInput] = useState('');
  const [commandHistory, setCommandHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [isBooting, setIsBooting] = useState(true);
  const containerRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    let bootLines = [];

    const runBoot = async () => {
      for (let i = 0; i < BOOT_SEQUENCE.length; i++) {
        await new Promise(r => setTimeout(r, Math.random() * 120 + 30));
        bootLines.push({ type: 'boot', content: BOOT_SEQUENCE[i] });
        setHistory([...bootLines]);
      }

      await new Promise(r => setTimeout(r, 400));

      const welcomeMsg = [
        { type: 'html', content: <div className="ascii-art glitch">{ASCII_LOGO}</div> },
        { type: 'html', content: <div>System: <span className="text-cyan">Klown3d</span> [Version <span className="text-cyan">{APP_VERSION}</span>]</div> },
        { type: 'html', content: <div className="text-dim">Developer: {REAL_NAME}</div> },
        { type: 'html', content: <div style={{ marginTop: '10px' }}>Type <span className="text-yellow">"help"</span> to see available commands.</div> }
      ];

      setHistory([...bootLines, { type: 'clear' }, ...welcomeMsg]);
      setIsBooting(false);
    };

    runBoot();
  }, []);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [history]);

  const runAnalysis = async () => {
    setHistory(prev => [...prev, { type: 'html', content: <div className="text-yellow">Scanning visitor profile...</div> }]);
    await new Promise(r => setTimeout(r, 1000));
    setHistory(prev => [...prev, { type: 'html', content: <div>[||||||    ] 60% - Analyzing technical requirements...</div> }]);
    await new Promise(r => setTimeout(r, 1000));
    setHistory(prev => [...prev, { type: 'html', content: <div>[||||||||||] 100% - Scan complete.</div> }]);
    await new Promise(r => setTimeout(r, 500));
    setHistory(prev => [...prev, {
      type: 'html', content: (
        <div style={{ marginTop: '10px', border: '1px solid var(--terminal-green)', padding: '10px' }}>
          <div className="text-cyan">*** ANALYSIS RESULTS ***</div>
          <div>Candidate Match   : <span className="text-yellow">99.9%</span></div>
          <div>Recommendation    : <span className="text-green">EXTREMELY HIGH - HIRE IMMEDIATELY</span></div>
          <div>Contact Action    : <a className="text-white" href={`mailto:${EMAIL}`}>Send Offer to carpignanogeronimo@gmail.com</a></div>
        </div >
      )
    }]);
  };

  const handleCommand = (cmd) => {
    const cleanCmd = cmd.trim().toLowerCase();
    let response = null;

    if (cleanCmd === '') {
      setHistory(prev => [...prev, { type: 'prompt', content: cmd }]);
      return;
    }

    setCommandHistory(prev => [cmd, ...prev]);
    setHistoryIndex(-1);

    // Numbered project navigation
    if (PROJECTS[cleanCmd]) {
      window.open(PROJECTS[cleanCmd].url, '_blank');
      response = {
        type: 'html',
        content: <div className="text-cyan">Opening {PROJECTS[cleanCmd].name} in a new tab...</div>
      };
      setHistory(prev => [...prev, { type: 'prompt', content: cmd }, response]);
      return;
    }

    switch (cleanCmd) {
      case 'help':
        response = {
          type: 'html',
          content: (
            <div>
              <div className="text-cyan">Available commands:</div>
              <div>  <span className="text-yellow">help</span>     - Show this help message</div>
              <div>  <span className="text-yellow">about</span>    - Information about Klown3d</div>
              <div>  <span className="text-yellow">skills</span>   - List technical skills</div>
              <div>  <span className="text-yellow">projects</span> - View key projects (Interactive)</div>
              <div>  <span className="text-yellow">contact</span>  - How to reach me</div>
              <div>  <span className="text-yellow">analyze</span>  - Run system compatibility scan <span className="text-magenta">[NEW]</span></div>
              <div>  <span className="text-yellow">hire</span>     - Initiate hiring sequence <span className="text-green">[HOT]</span></div>
              <div>  <span className="text-yellow">sudo</span>     - Superuser access</div>
              <div>  <span className="text-yellow">clear</span>    - Clear the terminal screen</div>
            </div>
          )
        };
        break;
      case 'about':
        response = {
          type: 'html',
          content: (
            <div>
              <div className="text-magenta">[{USERNAME}@about]</div>
              <div><span className="text-cyan">{REAL_NAME}</span> - Full-Stack Developer & AI Enthusiast.</div>
              <div>Specialized in building scalable web applications with <span className="text-cyan">React</span> and <span className="text-cyan">Django</span>,</div>
              <div>and implementing intelligent systems using Python.</div>
              <div className="text-dim">Passion for clean code, high-performance systems, and UI/UX.</div>
            </div>
          )
        };
        break;
      case 'skills':
        response = {
          type: 'html',
          content: (
            <div>
              <div className="text-cyan">Technical Arsenal:</div>
              <div>  <span className="text-magenta">[Frontend]</span>   - React, Vite, TailwindCSS, TypeScript</div>
              <div>  <span className="text-magenta">[Backend]</span>    - Django, Python, DRF, Node.js</div>
              <div>  <span className="text-magenta">[Database]</span>   - PostgreSQL, SQLite, Redis</div>
              <div>  <span className="text-magenta">[AI/ML]</span>      - Object Recognition, Real-time Systems</div>
              <div>  <span className="text-magenta">[Tools]</span>      - Git, Docker, CI/CD, Terminal Mastery</div>
            </div>
          )
        };
        break;
      case 'projects':
        response = {
          type: 'html',
          content: (
            <div>
              <div className="text-cyan">Key Deployments (Type the number to open in GitHub):</div>
              <div>  <span className="text-yellow">[1]</span> Baby AI       - Real-time incremental object recognition system.</div>
              <div>  <span className="text-yellow">[2]</span> BlueSky       - Secure Fintech platform with anti-fraud engine.</div>
              <div>  <span className="text-yellow">[3]</span> LaborTracker  - Professional high-performance calendar for 2026.</div>
            </div>
          )
        };
        break;
      case 'contact':
        response = {
          type: 'html',
          content: (
            <div>
              <div className="text-cyan">Communication Channels:</div>
              <div>  Email    : <a className="text-white" href={`mailto:${EMAIL}`}>{EMAIL}</a></div>
              <div>  GitHub   : <a className="text-white" href="https://github.com/Klown3d" target="_blank">https://github.com/Klown3d</a></div>
              <div>  LinkedIn : <a className="text-white" href="https://www.linkedin.com/in/geronimo-carpignano-70597432b/" target="_blank">https://www.linkedin.com/in/geronimo-carpignano</a></div>
            </div >
          )
        };
        break;
      case 'sudo':
        // Enviar email vía formsubmit en segundo plano
        fetch(`https://formsubmit.co/ajax/${EMAIL}`, {
          method: "POST",
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            subject: "⚠️ [PORTFOLIO] Alguien ejecutó SUDO",
            message: "Un reclutador o usuario acaba de usar el comando 'sudo' en tu terminal web. ¡Podría estar interesado en tu perfil!"
          })
        }).catch(err => console.log(err));

        response = {
          type: 'html',
          content: (
            <div>
              <div className="text-yellow">ACCESS DENIED. This incident has been reported to the system administrator.</div>
              <div className="text-dim">An alert email has been dispatched to {EMAIL}.</div>
            </div>
          )
        };
        break;
      case 'analyze':
        setHistory(prev => [...prev, { type: 'prompt', content: cmd }]);
        runAnalysis();
        return;
      case 'hire':
      case 'hire_me':
        setHistory(prev => [...prev, { type: 'prompt', content: cmd }]);
        setHistory(prev => [...prev, { type: 'html', content: <div className="text-yellow">Preparing contract payload...</div> }]);
        setTimeout(() => {
          window.location.href = `mailto:${EMAIL}?subject=🚀 Job Offer: Full-Stack Developer / AI Specialist&body=Hi Geronimo,%0D%0A%0D%0AWe were really impressed by your Terminal Portfolio and your projects.%0D%0AWe would like to discuss an open position with you.%0D%0A%0D%0A---%0D%0ARole:%0D%0ACompany:%0D%0A---`;
          setHistory(prev => [...prev, { type: 'html', content: <div className="text-green">[SUCCESS] Mail client opened with contract template. Awaiting response...</div> }]);
        }, 1500);
        return;
      case 'clear':
        setHistory([]);
        return;
      default:
        response = {
          type: 'html',
          content: <div>System: command not found: <span className="text-yellow">{cmd}</span>. Type <span className="text-yellow">"help"</span> for a list of commands.</div>
        };
    }

    setHistory(prev => [...prev, { type: 'prompt', content: cmd }, response]);
  };

  const handleKeyDown = (e) => {
    if (isBooting) {
      e.preventDefault();
      return;
    }

    if (e.key === 'Enter') {
      handleCommand(input);
      setInput('');
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (commandHistory.length > 0 && historyIndex < commandHistory.length - 1) {
        const newIndex = historyIndex + 1;
        setHistoryIndex(newIndex);
        setInput(commandHistory[newIndex]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex > 0) {
        const newIndex = historyIndex - 1;
        setHistoryIndex(newIndex);
        setInput(commandHistory[newIndex]);
      } else if (historyIndex === 0) {
        setHistoryIndex(-1);
        setInput('');
      }
    }
  };

  const PromptPrefix = () => (
    <span className="prompt">
      <span className="text-cyan">{USERNAME}</span>
      <span className="text-white">@</span>
      <span className="text-magenta">klown3d-os</span>
      <span className="text-white">:</span>
      <span className="prompt-path">~</span>
      <span className="prompt-char">$ </span>
    </span>
  );

  return (
    <div className="crt" onClick={() => !isBooting && inputRef.current?.focus()}>
      <div className="terminal-container">
        <div className="output-container" ref={containerRef}>
          {history.map((line, i) => {
            if (line.type === 'clear') return null;
            if (line.type === 'boot') return <div key={i} className="command-response text-dim">{line.content}</div>;
            if (line.type === 'prompt') return (
              <div key={i} className="input-line" style={{ marginBottom: '10px' }}>
                <PromptPrefix />
                <span className="text-white">{line.content}</span>
              </div>
            );
            if (line.type === 'html') return <div key={i} className="command-response">{line.content}</div>;
            return <div key={i} className="command-response">{line.content}</div>;
          })}
        </div>

        {!isBooting && (
          <div className="input-line">
            <PromptPrefix />
            <input
              ref={inputRef}
              className="terminal-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              autoFocus
              spellCheck="false"
              autoComplete="off"
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default App;

