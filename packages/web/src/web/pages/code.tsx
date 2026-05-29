import { useState, useRef, useEffect } from "react";
import {
  Play, Copy, RotateCcw, ChevronDown, Terminal, Maximize2, Minimize2,
  Cpu, Upload, Settings, Wifi, Palette, Music, Gamepad2, Database, Wrench,
  FileCode, FolderOpen, Save, Plus, X, Layers, Monitor, ChevronRight, Zap
} from "lucide-react";

// ============== IDE MODES ==============
interface IDEMode {
  id: string;
  name: string;
  icon: any;
  color: string;
  accentBg: string;
  toolbar: { label: string; icon: any; action: string }[];
  statusItems: string[];
  defaultCode: string;
  language: string;
  outputTitle: string;
  panels?: { name: string; icon: any }[];
}

const IDE_MODES: Record<string, IDEMode> = {
  default: {
    id: "default",
    name: "Code Playground",
    icon: FileCode,
    color: "#00d4ff",
    accentBg: "#00d4ff",
    toolbar: [],
    statusItems: [],
    defaultCode: "",
    language: "javascript",
    outputTitle: "Output",
  },
  arduino: {
    id: "arduino",
    name: "Arduino IDE",
    icon: Cpu,
    color: "#00979D",
    accentBg: "#00979D",
    toolbar: [
      { label: "Verify", icon: Play, action: "verify" },
      { label: "Upload", icon: Upload, action: "upload" },
      { label: "Board: Arduino Uno", icon: Cpu, action: "board" },
      { label: "Port: COM3", icon: Wifi, action: "port" },
    ],
    statusItems: ["Arduino Uno", "COM3", "115200 baud"],
    defaultCode: `// Arduino Sketch — Blink LED
// Board: Arduino Uno

void setup() {
  pinMode(LED_BUILTIN, OUTPUT);
  Serial.begin(115200);
  Serial.println("Arduino IDE Mode activated!");
}

void loop() {
  digitalWrite(LED_BUILTIN, HIGH);
  Serial.println("LED ON");
  delay(1000);
  
  digitalWrite(LED_BUILTIN, LOW);
  Serial.println("LED OFF");
  delay(1000);
}`,
    language: "cpp",
    outputTitle: "Serial Monitor",
    panels: [
      { name: "Serial Monitor", icon: Monitor },
      { name: "Board Manager", icon: Cpu },
      { name: "Library Manager", icon: FolderOpen },
    ],
  },
  processing: {
    id: "processing",
    name: "Processing",
    icon: Palette,
    color: "#0053A0",
    accentBg: "#0053A0",
    toolbar: [
      { label: "Run", icon: Play, action: "run" },
      { label: "Stop", icon: X, action: "stop" },
    ],
    statusItems: ["Processing 4.3", "Java Mode"],
    defaultCode: `// Processing Sketch — Particle System

ArrayList<Particle> particles;

void setup() {
  size(800, 600);
  particles = new ArrayList<Particle>();
  background(15, 17, 23);
}

void draw() {
  background(15, 17, 23, 20);
  
  // Add particles at mouse
  if (mousePressed) {
    for (int i = 0; i < 5; i++) {
      particles.add(new Particle(mouseX, mouseY));
    }
  }
  
  // Update & display
  for (int i = particles.size() - 1; i >= 0; i--) {
    Particle p = particles.get(i);
    p.update();
    p.display();
    if (p.isDead()) {
      particles.remove(i);
    }
  }
  
  // Info
  fill(0, 212, 255);
  textSize(12);
  text("Click and drag to create particles", 20, 30);
  text("Particles: " + particles.size(), 20, 50);
}

class Particle {
  float x, y, vx, vy;
  float life = 255;
  color c;
  
  Particle(float x, float y) {
    this.x = x;
    this.y = y;
    vx = random(-3, 3);
    vy = random(-5, -1);
    c = color(random(100, 255), random(100, 255), random(200, 255));
  }
  
  void update() {
    x += vx;
    y += vy;
    vy += 0.05;
    life -= 2;
  }
  
  void display() {
    noStroke();
    fill(c, life);
    ellipse(x, y, life / 25, life / 25);
  }
  
  boolean isDead() {
    return life <= 0;
  }
}`,
    language: "java",
    outputTitle: "Canvas Preview",
    panels: [
      { name: "Canvas", icon: Palette },
      { name: "Console", icon: Terminal },
    ],
  },
  sonic_pi: {
    id: "sonic_pi",
    name: "Sonic Pi",
    icon: Music,
    color: "#e879f9",
    accentBg: "#e879f9",
    toolbar: [
      { label: "Run", icon: Play, action: "run" },
      { label: "Stop", icon: X, action: "stop" },
    ],
    statusItems: ["Sonic Pi v4.4", "Ruby Mode", "BPM: 120"],
    defaultCode: `# Sonic Pi — Live Code Music
# Hit Run to hear the beat!

use_bpm 120

live_loop :drums do
  sample :bd_haus, amp: 2
  sleep 0.5
  sample :sn_dub, amp: 1.5
  sleep 0.5
end

live_loop :bass do
  use_synth :tb303
  play :e1, release: 0.2, cutoff: 80
  sleep 0.25
  play :e1, release: 0.1, cutoff: 70
  sleep 0.25
  play :g1, release: 0.2, cutoff: 90
  sleep 0.5
end

live_loop :melody do
  use_synth :prophet
  notes = (ring :e4, :g4, :a4, :b4, :e5, :d5, :b4, :a4)
  play notes.tick, release: 0.2, amp: 0.6, cutoff: 100
  sleep 0.25
end

live_loop :ambient do
  use_synth :hollow
  play chord(:e3, :minor7), attack: 2, release: 4, amp: 0.3
  sleep 4
end`,
    language: "ruby",
    outputTitle: "Audio Log",
    panels: [
      { name: "Audio Scope", icon: Music },
      { name: "Log", icon: Terminal },
    ],
  },
  matlab: {
    id: "matlab",
    name: "MATLAB Mode",
    icon: Database,
    color: "#e16737",
    accentBg: "#e16737",
    toolbar: [
      { label: "Run", icon: Play, action: "run" },
      { label: "Workspace", icon: Layers, action: "workspace" },
    ],
    statusItems: ["MATLAB R2026a", "Workspace: 3 vars"],
    defaultCode: `% MATLAB — Signal Processing Example

% Generate a noisy signal
fs = 1000;          % Sampling frequency
t = 0:1/fs:1;       % Time vector
f1 = 50;            % 50 Hz signal
f2 = 120;           % 120 Hz signal

% Clean signal
signal = sin(2*pi*f1*t) + 0.5*sin(2*pi*f2*t);

% Add noise
noisy = signal + 0.8*randn(size(t));

% Apply FFT
N = length(noisy);
Y = fft(noisy);
P = abs(Y/N);
P1 = P(1:N/2+1);
P1(2:end-1) = 2*P1(2:end-1);
f = fs*(0:(N/2))/N;

% Display results
fprintf('Signal frequencies: %d Hz and %d Hz\\n', f1, f2);
fprintf('Signal length: %d samples\\n', N);
fprintf('Sampling rate: %d Hz\\n', fs);
fprintf('Peak frequency 1: %.1f Hz\\n', f1);
fprintf('Peak frequency 2: %.1f Hz\\n', f2);

% Plot
figure;
subplot(2,1,1);
plot(t, noisy);
title('Noisy Signal');
xlabel('Time (s)');
ylabel('Amplitude');

subplot(2,1,2);
plot(f, P1);
title('Frequency Spectrum (FFT)');
xlabel('Frequency (Hz)');
ylabel('|P1(f)|');`,
    language: "r",
    outputTitle: "Command Window",
    panels: [
      { name: "Command Window", icon: Terminal },
      { name: "Workspace", icon: Layers },
      { name: "Plots", icon: Database },
    ],
  },
  gamedev: {
    id: "gamedev",
    name: "Unity C#",
    icon: Gamepad2,
    color: "#222C37",
    accentBg: "#6366f1",
    toolbar: [
      { label: "Play", icon: Play, action: "play" },
      { label: "Build", icon: Wrench, action: "build" },
    ],
    statusItems: ["Unity 2026.1", "C# Script"],
    defaultCode: `using UnityEngine;

public class PlayerController : MonoBehaviour
{
    [Header("Movement")]
    public float moveSpeed = 5f;
    public float jumpForce = 10f;
    public float gravity = -20f;
    
    [Header("Ground Check")]
    public Transform groundCheck;
    public float groundDistance = 0.4f;
    public LayerMask groundMask;
    
    private CharacterController controller;
    private Vector3 velocity;
    private bool isGrounded;
    
    void Start()
    {
        controller = GetComponent<CharacterController>();
        Debug.Log("PlayerController initialized!");
    }
    
    void Update()
    {
        // Ground check
        isGrounded = Physics.CheckSphere(
            groundCheck.position, groundDistance, groundMask
        );
        
        if (isGrounded && velocity.y < 0)
            velocity.y = -2f;
        
        // Movement
        float x = Input.GetAxis("Horizontal");
        float z = Input.GetAxis("Vertical");
        
        Vector3 move = transform.right * x + transform.forward * z;
        controller.Move(move * moveSpeed * Time.deltaTime);
        
        // Jump
        if (Input.GetButtonDown("Jump") && isGrounded)
        {
            velocity.y = Mathf.Sqrt(jumpForce * -2f * gravity);
            Debug.Log("Jump!");
        }
        
        // Gravity
        velocity.y += gravity * Time.deltaTime;
        controller.Move(velocity * Time.deltaTime);
    }
}`,
    language: "csharp",
    outputTitle: "Console",
    panels: [
      { name: "Console", icon: Terminal },
      { name: "Inspector", icon: Settings },
      { name: "Scene", icon: Gamepad2 },
    ],
  },
};

// ============== LANGUAGES ==============
const LANGUAGES = [
  { id: "javascript", label: "JavaScript", ext: "js", template: '// Welcome to Anything IDE!\nconsole.log("Hello, World!");\n\nconst greet = (name) => `Hey ${name}, let\'s build something!`;\nconsole.log(greet("Student"));' },
  { id: "python", label: "Python", ext: "py", template: '# Welcome to Anything IDE!\nprint("Hello, World!")\n\ndef greet(name):\n    return f"Hey {name}, let\'s build something!"\n\nprint(greet("Student"))' },
  { id: "typescript", label: "TypeScript", ext: "ts", template: '// Welcome to Anything IDE!\nconst message: string = "Hello, World!";\nconsole.log(message);\n\ninterface Student { name: string; major: string; }\nconst student: Student = { name: "Alex", major: "CS" };\nconsole.log(`${student.name} studies ${student.major}`);' },
  { id: "java", label: "Java", ext: "java", template: 'public class Main {\n    public static void main(String[] args) {\n        System.out.println("Hello, World!");\n        String name = "Student";\n        System.out.println("Hey " + name + ", let\'s build something!");\n    }\n}' },
  { id: "cpp", label: "C++", ext: "cpp", template: '#include <iostream>\nusing namespace std;\n\nint main() {\n    cout << "Hello, World!" << endl;\n    string name = "Student";\n    cout << "Hey " << name << ", let\'s build something!" << endl;\n    return 0;\n}' },
  { id: "rust", label: "Rust", ext: "rs", template: 'fn main() {\n    println!("Hello, World!");\n    let name = "Student";\n    println!("Hey {}, let\'s build something!", name);\n}' },
  { id: "go", label: "Go", ext: "go", template: 'package main\n\nimport "fmt"\n\nfunc main() {\n    fmt.Println("Hello, World!")\n    name := "Student"\n    fmt.Printf("Hey %s, let\'s build something!\\n", name)\n}' },
  { id: "ruby", label: "Ruby", ext: "rb", template: 'puts "Hello, World!"\n\ndef greet(name)\n  "Hey #{name}, let\'s build something!"\nend\n\nputs greet("Student")' },
  { id: "php", label: "PHP", ext: "php", template: '<?php\necho "Hello, World!\\n";\n\nfunction greet($name) {\n    return "Hey $name, let\'s build something!";\n}\n\necho greet("Student") . "\\n";\n?>' },
  { id: "swift", label: "Swift", ext: "swift", template: 'print("Hello, World!")\n\nfunc greet(name: String) -> String {\n    return "Hey \\(name), let\'s build something!"\n}\n\nprint(greet(name: "Student"))' },
  { id: "kotlin", label: "Kotlin", ext: "kt", template: 'fun main() {\n    println("Hello, World!")\n    val name = "Student"\n    println("Hey $name, let\'s build something!")\n}' },
  { id: "csharp", label: "C#", ext: "cs", template: 'using System;\n\nclass Program {\n    static void Main() {\n        Console.WriteLine("Hello, World!");\n        string name = "Student";\n        Console.WriteLine($"Hey {name}, let\'s build something!");\n    }\n}' },
  { id: "html", label: "HTML", ext: "html", template: '<!DOCTYPE html>\n<html>\n<head><title>Anything IDE</title>\n<style>body{font-family:sans-serif;background:#0d1117;color:#e6edf3;display:flex;align-items:center;justify-content:center;height:100vh}h1{color:#00d4ff}</style>\n</head>\n<body><div><h1>Hello, World!</h1><p>Built with Anything IDE</p></div></body>\n</html>' },
  { id: "sql", label: "SQL", ext: "sql", template: "CREATE TABLE students (\n  id INTEGER PRIMARY KEY,\n  name TEXT NOT NULL,\n  major TEXT,\n  gpa REAL DEFAULT 0.0\n);\n\nINSERT INTO students (name, major, gpa)\nVALUES ('Alex', 'Computer Science', 3.8);\n\nSELECT * FROM students WHERE gpa > 3.5;" },
  { id: "bash", label: "Bash", ext: "sh", template: '#!/bin/bash\necho "Hello, World!"\n\nNAME="Student"\necho "Hey $NAME, let\'s build something!"\n\nfor i in {1..5}; do\n  echo "Line $i"\ndone' },
  { id: "r", label: "R", ext: "r", template: 'print("Hello, World!")\n\ndata <- c(85, 92, 78, 95, 88)\nmean_score <- mean(data)\ncat("Average score:", mean_score, "\\n")' },
  { id: "scala", label: "Scala", ext: "scala", template: 'object Main extends App {\n  println("Hello, World!")\n  val name = "Student"\n  println(s"Hey $name, let\'s build something!")\n}' },
  { id: "dart", label: "Dart", ext: "dart", template: 'void main() {\n  print("Hello, World!");\n  var name = "Student";\n  print("Hey $name, let\'s build something!");\n}' },
  { id: "lua", label: "Lua", ext: "lua", template: 'print("Hello, World!")\n\nlocal name = "Student"\nprint("Hey " .. name .. ", let\'s build something!")' },
];

function simulateOutput(code: string, lang: string): string {
  const lines: string[] = [];
  const printPatterns: Record<string, RegExp[]> = {
    javascript: [/console\.log\(["'`](.+?)["'`]\)/g],
    typescript: [/console\.log\(["'`](.+?)["'`]\)/g],
    python: [/print\(["'](.+?)["']\)/g],
    java: [/System\.out\.println\(["'](.+?)["']\)/g, /println!\(["'](.+?)["']/g],
    cpp: [/cout\s*<<\s*"(.+?)"/g],
    rust: [/println!\(["'](.+?)["']/g],
    go: [/fmt\.Println\(["'](.+?)["']\)/g],
    ruby: [/puts\s+["'](.+?)["']/g],
    php: [/echo\s+["'](.+?)["']/g],
    swift: [/print\(["'](.+?)["']\)/g],
    kotlin: [/println\(["'](.+?)["']\)/g],
    csharp: [/Console\.WriteLine\(["'](.+?)["']\)/g],
    bash: [/echo\s+["'](.+?)["']/g],
    r: [/print\(["'](.+?)["']\)/g, /cat\((.+?)\)/g],
    scala: [/println\(["'](.+?)["']\)/g],
    dart: [/print\(["'](.+?)["']\)/g],
    lua: [/print\(["'](.+?)["']\)/g],
  };
  const patterns = printPatterns[lang] || [/print.*?\(["'](.+?)["']\)/g];
  for (const p of patterns) {
    let match;
    const regex = new RegExp(p.source, p.flags);
    while ((match = regex.exec(code)) !== null) {
      lines.push(match[1].replace(/\\n/g, "\n"));
    }
  }
  if (lines.length === 0) {
    lines.push(`[${LANGUAGES.find((l) => l.id === lang)?.label || lang}] Program executed successfully.`);
  }
  return lines.join("\n");
}

function simulateIDEOutput(code: string, mode: IDEMode): string {
  if (mode.id === "arduino") {
    const lines = [
      "Compiling sketch...",
      "Sketch uses 3,212 bytes (9%) of program storage space. Maximum is 32,256 bytes.",
      "Global variables use 188 bytes (9%) of dynamic memory, leaving 1,860 bytes for local variables.",
      "",
      "--- Serial Monitor (115200 baud) ---",
    ];
    const serialPrints = code.match(/Serial\.println?\(["'](.+?)["']\)/g);
    if (serialPrints) {
      serialPrints.forEach((sp) => {
        const match = sp.match(/["'](.+?)["']/);
        if (match) lines.push(match[1]);
      });
    }
    return lines.join("\n");
  }
  if (mode.id === "processing") {
    return "Processing sketch running...\nCanvas size: 800x600\nFrame rate: 60fps\n\n[Click and drag on the canvas to create particles]";
  }
  if (mode.id === "sonic_pi") {
    return "=> Playing buffer 0...\n\n[drums] => :bd_haus, amp: 2\n[bass] => :tb303, note: :e1, cutoff: 80\n[melody] => :prophet, note: :e4, cutoff: 100\n[ambient] => :hollow, chord: :e3 :minor7\n\nBPM: 120 | Threads: 4 | Audio latency: 12ms";
  }
  if (mode.id === "matlab") {
    const fprintfs = code.match(/fprintf\(["'](.+?)["']/g);
    const lines = [">> Running script...", ""];
    if (fprintfs) {
      fprintfs.forEach((fp) => {
        const match = fp.match(/["'](.+?)["']/);
        if (match) {
          let text = match[1].replace(/\\n/g, "").replace(/%d/g, "50").replace(/%\.1f/g, "50.0");
          lines.push(text);
        }
      });
    }
    lines.push("", ">> Figure 1: 2 subplots rendered");
    return lines.join("\n");
  }
  if (mode.id === "gamedev") {
    const debugLogs = code.match(/Debug\.Log\(["'](.+?)["']\)/g);
    const lines = ["[Unity] Entering Play Mode...", "[Unity] Compilation successful", ""];
    if (debugLogs) {
      debugLogs.forEach((dl) => {
        const match = dl.match(/["'](.+?)["']/);
        if (match) lines.push(`[Log] ${match[1]}`);
      });
    }
    return lines.join("\n");
  }
  return simulateOutput(code, mode.language);
}

export default function CodePage() {
  const [lang, setLang] = useState(LANGUAGES[0]);
  const [code, setCode] = useState(LANGUAGES[0].template);
  const [output, setOutput] = useState("");
  const [showOutput, setShowOutput] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [ideMode, setIdeMode] = useState<IDEMode>(IDE_MODES.default);
  const [showModeSelector, setShowModeSelector] = useState(false);
  const [activePanel, setActivePanel] = useState(0);
  const [isCompiling, setIsCompiling] = useState(false);
  const [files, setFiles] = useState<{ name: string; code: string }[]>([]);
  const [activeFile, setActiveFile] = useState(0);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Listen for IDE mode change events (from AI helper)
  useEffect(() => {
    const handleModeChange = (e: CustomEvent) => {
      const modeId = e.detail?.mode;
      if (modeId && IDE_MODES[modeId]) {
        switchMode(modeId);
      }
    };
    window.addEventListener("ide-mode-change" as any, handleModeChange);
    return () => window.removeEventListener("ide-mode-change" as any, handleModeChange);
  }, []);

  const switchMode = (modeId: string) => {
    const mode = IDE_MODES[modeId];
    if (!mode) return;
    setIdeMode(mode);
    if (modeId !== "default") {
      setCode(mode.defaultCode);
      setFiles([{ name: `main.${modeId === "arduino" ? "ino" : modeId === "processing" ? "pde" : modeId === "sonic_pi" ? "rb" : modeId === "matlab" ? "m" : "cs"}`, code: mode.defaultCode }]);
    }
    setOutput("");
    setShowOutput(false);
    setShowModeSelector(false);
  };

  const handleRun = () => {
    if (ideMode.id !== "default") {
      setIsCompiling(true);
      setShowOutput(true);
      setOutput("Compiling...");
      setTimeout(() => {
        setOutput(simulateIDEOutput(code, ideMode));
        setIsCompiling(false);
      }, 800 + Math.random() * 700);
    } else {
      setOutput(simulateOutput(code, lang.id));
      setShowOutput(true);
    }
  };

  const handleCopy = () => navigator.clipboard.writeText(code);
  const handleReset = () => {
    if (ideMode.id !== "default") {
      setCode(ideMode.defaultCode);
    } else {
      setCode(lang.template);
    }
    setOutput("");
    setShowOutput(false);
  };

  const handleLangChange = (newLang: typeof LANGUAGES[0]) => {
    setLang(newLang);
    setCode(newLang.template);
    setOutput("");
    setShowOutput(false);
    setDropdownOpen(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Tab") {
      e.preventDefault();
      const textarea = textareaRef.current;
      if (!textarea) return;
      const start = textarea.selectionStart;
      const end = textarea.selectionEnd;
      setCode(code.substring(0, start) + "  " + code.substring(end));
      setTimeout(() => { textarea.selectionStart = textarea.selectionEnd = start + 2; }, 0);
    }
    if ((e.metaKey || e.ctrlKey) && e.key === "Enter") handleRun();
    if ((e.metaKey || e.ctrlKey) && e.key === "s") { e.preventDefault(); }
  };

  const isSpecialMode = ideMode.id !== "default";

  return (
    <div className={`flex flex-col ${fullscreen ? "fixed inset-0 z-50 bg-[#0d1117]" : "h-full"}`}>
      {/* Mode banner (for special modes) */}
      {isSpecialMode && (
        <div
          className="flex items-center justify-between px-4 h-9 border-b border-white/[0.06]"
          style={{ background: `linear-gradient(90deg, ${ideMode.color}15, transparent)` }}
        >
          <div className="flex items-center gap-2">
            <ideMode.icon className="w-4 h-4" style={{ color: ideMode.color }} />
            <span className="text-xs font-bold" style={{ color: ideMode.color }}>{ideMode.name}</span>
            <span className="text-[10px] text-[#484f58]">Extension Mode</span>
          </div>
          <button
            onClick={() => switchMode("default")}
            className="flex items-center gap-1 px-2 py-0.5 rounded text-[10px] text-[#8b949e] hover:text-white hover:bg-white/[0.04] transition-all"
          >
            <X className="w-3 h-3" /> Exit Mode
          </button>
        </div>
      )}

      {/* Toolbar */}
      <div className="flex items-center justify-between px-4 h-12 border-b border-white/[0.06] bg-[#161b22]">
        <div className="flex items-center gap-3">
          {isSpecialMode ? (
            /* Special mode toolbar */
            <div className="flex items-center gap-2">
              {ideMode.toolbar.map((btn, i) => (
                <button
                  key={i}
                  onClick={btn.action === "run" || btn.action === "verify" || btn.action === "play" ? handleRun : undefined}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all"
                  style={{
                    backgroundColor: i === 0 ? `${ideMode.color}20` : "transparent",
                    color: i === 0 ? ideMode.color : "#8b949e",
                    border: i > 0 ? "1px solid rgba(255,255,255,0.06)" : "none",
                  }}
                >
                  <btn.icon className="w-3.5 h-3.5" />
                  {btn.label}
                </button>
              ))}
            </div>
          ) : (
            /* Default language selector */
            <>
              <div className="relative">
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#0d1117] border border-white/[0.08] text-sm text-[#e6edf3] hover:border-white/[0.15] transition-colors"
                >
                  <span className="font-mono text-[#00d4ff] text-xs">.{lang.ext}</span>
                  <span>{lang.label}</span>
                  <ChevronDown className="w-3 h-3 text-[#484f58]" />
                </button>
                {dropdownOpen && (
                  <>
                    <div className="fixed inset-0 z-10" onClick={() => setDropdownOpen(false)} />
                    <div className="absolute top-full left-0 mt-1 w-56 max-h-64 overflow-y-auto rounded-lg bg-[#1c2333] border border-white/[0.08] shadow-xl z-20">
                      {LANGUAGES.map((l) => (
                        <button
                          key={l.id}
                          onClick={() => handleLangChange(l)}
                          className={`w-full flex items-center gap-2 px-3 py-2 text-sm text-left hover:bg-white/[0.04] transition-colors ${
                            l.id === lang.id ? "text-[#00d4ff] bg-[#00d4ff]/5" : "text-[#8b949e]"
                          }`}
                        >
                          <span className="font-mono text-xs text-[#484f58] w-8">.{l.ext}</span>
                          <span>{l.label}</span>
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </div>
              <span className="text-xs text-[#484f58] font-mono">main.{lang.ext}</span>
            </>
          )}
        </div>

        <div className="flex items-center gap-2">
          {/* Mode switcher button */}
          <div className="relative">
            <button
              onClick={() => setShowModeSelector(!showModeSelector)}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs border border-white/[0.06] text-[#8b949e] hover:text-white hover:border-white/[0.12] transition-all"
            >
              <Layers className="w-3.5 h-3.5" />
              IDE Modes
            </button>
            {showModeSelector && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setShowModeSelector(false)} />
                <div className="absolute top-full right-0 mt-1 w-64 rounded-xl bg-[#1c2333] border border-white/[0.08] shadow-xl z-20 overflow-hidden">
                  <div className="p-2 border-b border-white/[0.06]">
                    <span className="text-[10px] text-[#484f58] px-2">Switch IDE Mode</span>
                  </div>
                  <div className="p-1">
                    <button
                      onClick={() => switchMode("default")}
                      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-all ${
                        ideMode.id === "default" ? "bg-[#00d4ff]/10 text-[#00d4ff]" : "text-[#8b949e] hover:bg-white/[0.04]"
                      }`}
                    >
                      <FileCode className="w-4 h-4" />
                      <div>
                        <div className="text-xs font-medium">Code Playground</div>
                        <div className="text-[10px] opacity-60">Default multi-language editor</div>
                      </div>
                    </button>
                    {Object.values(IDE_MODES).filter((m) => m.id !== "default").map((mode) => (
                      <button
                        key={mode.id}
                        onClick={() => switchMode(mode.id)}
                        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-all ${
                          ideMode.id === mode.id ? `text-white` : "text-[#8b949e] hover:bg-white/[0.04]"
                        }`}
                        style={ideMode.id === mode.id ? { backgroundColor: `${mode.color}15` } : {}}
                      >
                        <mode.icon className="w-4 h-4" style={{ color: mode.color }} />
                        <div>
                          <div className="text-xs font-medium">{mode.name}</div>
                          <div className="text-[10px] opacity-60">
                            {mode.id === "arduino" && "Hardware & IoT"}
                            {mode.id === "processing" && "Creative coding"}
                            {mode.id === "sonic_pi" && "Live code music"}
                            {mode.id === "matlab" && "Numerical computing"}
                            {mode.id === "gamedev" && "Game development"}
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                  <div className="p-2 border-t border-white/[0.06]">
                    <span className="text-[10px] text-[#484f58] px-2">Install more from Extensions page</span>
                  </div>
                </div>
              </>
            )}
          </div>

          <div className="w-px h-5 bg-white/[0.06]" />
          <button onClick={handleCopy} className="p-1.5 rounded-md text-[#484f58] hover:text-[#8b949e] hover:bg-white/[0.04]" title="Copy"><Copy className="w-4 h-4" /></button>
          <button onClick={handleReset} className="p-1.5 rounded-md text-[#484f58] hover:text-[#8b949e] hover:bg-white/[0.04]" title="Reset"><RotateCcw className="w-4 h-4" /></button>
          <button onClick={() => setFullscreen(!fullscreen)} className="p-1.5 rounded-md text-[#484f58] hover:text-[#8b949e] hover:bg-white/[0.04]">
            {fullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
          {!isSpecialMode && (
            <button
              onClick={handleRun}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#00d4ff] text-[#0d1117] text-sm font-medium hover:bg-[#22d3ee] transition-colors"
            >
              <Play className="w-3.5 h-3.5" /> Run
            </button>
          )}
        </div>
      </div>

      {/* Editor + Output */}
      <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
        {/* File tabs for special modes */}
        {isSpecialMode && files.length > 0 && (
          <div className="md:hidden flex items-center h-8 bg-[#161b22] border-b border-white/[0.06] overflow-x-auto">
            {files.map((f, i) => (
              <button
                key={i}
                onClick={() => setActiveFile(i)}
                className={`px-3 h-full text-[10px] font-mono border-r border-white/[0.06] transition-all ${
                  i === activeFile ? "text-white bg-[#0d1117]" : "text-[#484f58] hover:text-[#8b949e]"
                }`}
              >
                {f.name}
              </button>
            ))}
          </div>
        )}

        {/* Code editor */}
        <div className="flex-1 relative">
          <div className="absolute inset-0 flex">
            <div className="w-12 bg-[#0d1117] border-r border-white/[0.04] pt-4 text-right pr-3 overflow-hidden select-none">
              {code.split("\n").map((_, i) => (
                <div key={i} className="text-[#484f58] text-xs font-mono leading-6">{i + 1}</div>
              ))}
            </div>
            <textarea
              ref={textareaRef}
              value={code}
              onChange={(e) => setCode(e.target.value)}
              onKeyDown={handleKeyDown}
              spellCheck={false}
              className="flex-1 bg-[#0d1117] text-[#e6edf3] font-mono text-sm leading-6 p-4 resize-none focus:outline-none placeholder:text-[#484f58]"
              placeholder="Start coding..."
            />
          </div>
        </div>

        {/* Output panel */}
        {showOutput && (
          <div className="md:w-[40%] h-[200px] md:h-auto border-t md:border-t-0 md:border-l border-white/[0.06] bg-[#0d1117] flex flex-col">
            {/* Panel tabs for special modes */}
            {isSpecialMode && ideMode.panels && (
              <div className="flex items-center border-b border-white/[0.06] bg-[#161b22]">
                {ideMode.panels.map((panel, i) => (
                  <button
                    key={i}
                    onClick={() => setActivePanel(i)}
                    className={`flex items-center gap-1.5 px-3 h-9 text-xs border-r border-white/[0.06] transition-all ${
                      i === activePanel ? "text-white bg-[#0d1117]" : "text-[#484f58] hover:text-[#8b949e]"
                    }`}
                  >
                    <panel.icon className="w-3 h-3" />
                    {panel.name}
                  </button>
                ))}
              </div>
            )}
            {!isSpecialMode && (
              <div className="flex items-center gap-2 px-4 h-9 border-b border-white/[0.06] bg-[#161b22]">
                <Terminal className="w-3.5 h-3.5 text-[#39ff14]" />
                <span className="text-xs font-mono text-[#8b949e]">Output</span>
              </div>
            )}
            <pre className="flex-1 p-4 text-sm font-mono overflow-auto whitespace-pre-wrap" style={{ color: isSpecialMode ? ideMode.color : "#39ff14" }}>
              {isCompiling ? (
                <span className="flex items-center gap-2">
                  <div className="w-3 h-3 border-2 rounded-full animate-spin" style={{ borderColor: `${ideMode.color}30`, borderTopColor: ideMode.color }} />
                  Compiling...
                </span>
              ) : output}
            </pre>
          </div>
        )}
      </div>

      {/* Status bar */}
      <div
        className="flex items-center justify-between px-4 h-6 border-t border-white/[0.06] text-[10px] font-mono"
        style={{ backgroundColor: isSpecialMode ? `${ideMode.color}08` : "#161b22", color: "#484f58" }}
      >
        <div className="flex items-center gap-3">
          {isSpecialMode ? (
            ideMode.statusItems.map((item, i) => (
              <span key={i} style={i === 0 ? { color: ideMode.color } : {}}>{item}</span>
            ))
          ) : (
            <>
              <span>{lang.label}</span>
              <span>UTF-8</span>
              <span>Spaces: 2</span>
            </>
          )}
        </div>
        <div className="flex items-center gap-3">
          <span>Ln {code.split("\n").length}</span>
          <span>{code.length} chars</span>
          <span style={{ color: isSpecialMode ? ideMode.color : "#00d4ff" }}>Ctrl+Enter to run</span>
        </div>
      </div>
    </div>
  );
}
