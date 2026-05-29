import { useState, useRef, useEffect } from "react";
import { Send, Bot, User, Sparkles, Lightbulb, BookOpen, Calculator, Cpu, Palette, Music, Gamepad2, Database, Terminal, Download, Zap, Wrench, ChevronRight } from "lucide-react";
import { useLocation } from "wouter";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
  action?: { type: string; label: string; data: any };
}

const SUGGESTIONS = [
  { icon: Lightbulb, text: "Explain Big-O notation", color: "#fbbf24" },
  { icon: BookOpen, text: "Help me outline an essay on climate change", color: "#39ff14" },
  { icon: Calculator, text: "Solve: derivative of x^3 + 2x^2 - 5", color: "#a78bfa" },
  { icon: Sparkles, text: "Give me study tips for final exams", color: "#00d4ff" },
  { icon: Cpu, text: "I want to use Arduino", color: "#00979D" },
  { icon: Palette, text: "Switch to Processing for creative coding", color: "#0053A0" },
  { icon: Music, text: "Install Sonic Pi to make music with code", color: "#e879f9" },
  { icon: Terminal, text: "Install Python and show me data science examples", color: "#3776AB" },
];

// Detect commands from user input
interface DetectedCommand {
  type: "install_mode" | "install_language" | "switch_mode" | "study_help" | "general";
  mode?: string;
  language?: string;
  response: string;
  action?: { type: string; label: string; data: any };
}

function detectCommand(input: string): DetectedCommand {
  const lower = input.toLowerCase();

  // Arduino
  if (lower.includes("arduino")) {
    return {
      type: "install_mode",
      mode: "arduino",
      response: "**Arduino IDE Mode activated!** 🔌\n\nI've set up the Arduino development environment for you. Here's what's ready:\n\n- **Board:** Arduino Uno (default)\n- **Port:** Auto-detect enabled\n- **Serial Monitor:** 115200 baud\n- **Libraries:** Wire, SPI, Servo pre-installed\n\nThe Code page is now in **Arduino Mode** with:\n- Verify & Upload buttons\n- Serial Monitor panel\n- Board & Library Manager\n- A starter blink sketch\n\nClick the button below to switch, or head to the Code page!",
      action: { type: "switch_mode", label: "Switch to Arduino IDE", data: { mode: "arduino" } },
    };
  }

  // Processing
  if (lower.includes("processing") || lower.includes("creative coding") || lower.includes("generative art")) {
    return {
      type: "install_mode",
      mode: "processing",
      response: "**Processing Mode activated!** 🎨\n\nCreative coding environment is ready:\n\n- **Processing 4.3** with Java mode\n- **Canvas:** 800x600 default\n- **Features:** Shapes, colors, animations, particle systems\n- **Template:** Particle system sketch loaded\n\nPerfect for:\n- Generative art assignments\n- Data visualization\n- Interactive installations\n- Creative coding homework\n\nHit the button to jump in!",
      action: { type: "switch_mode", label: "Switch to Processing", data: { mode: "processing" } },
    };
  }

  // Sonic Pi / Music
  if (lower.includes("sonic pi") || lower.includes("music") && lower.includes("code")) {
    return {
      type: "install_mode",
      mode: "sonic_pi",
      response: "**Sonic Pi Mode activated!** 🎵\n\nLive code music environment is ready:\n\n- **Sonic Pi v4.4** with Ruby syntax\n- **Built-in synths:** prophet, tb303, hollow, blade\n- **Samples:** drums, bass, ambient, FX\n- **BPM:** 120 default\n\nYou can:\n- Write `live_loop` blocks that play in real-time\n- Layer drums, bass, melody, and ambient\n- Change BPM, synth parameters, and effects\n- Create entire songs with code!\n\nLet's make some beats!",
      action: { type: "switch_mode", label: "Switch to Sonic Pi", data: { mode: "sonic_pi" } },
    };
  }

  // MATLAB
  if (lower.includes("matlab") || lower.includes("numerical") || lower.includes("signal processing")) {
    return {
      type: "install_mode",
      mode: "matlab",
      response: "**MATLAB Mode activated!** 📊\n\nNumerical computing environment is ready:\n\n- **MATLAB R2026a** syntax\n- **Toolboxes:** Signal Processing, Statistics, Optimization\n- **Features:** Matrix ops, FFT, plotting, data analysis\n- **Workspace:** Variable inspector\n\nPerfect for:\n- Engineering homework\n- Signal processing labs\n- Control systems\n- Data analysis projects\n\nA signal processing example is loaded!",
      action: { type: "switch_mode", label: "Switch to MATLAB Mode", data: { mode: "matlab" } },
    };
  }

  // Unity / Game Dev
  if (lower.includes("unity") || lower.includes("game dev") || lower.includes("gamedev") || lower.includes("game development")) {
    return {
      type: "install_mode",
      mode: "gamedev",
      response: "**Unity C# Mode activated!** 🎮\n\nGame development environment is ready:\n\n- **Unity 2026.1** C# scripting\n- **Templates:** PlayerController, enemy AI, physics\n- **Panels:** Console, Inspector, Scene view\n- **API:** Full Unity API autocomplete\n\nA PlayerController script is loaded with:\n- Movement (WASD)\n- Jumping with gravity\n- Ground detection\n- Debug logging\n\nLet's build a game!",
      action: { type: "switch_mode", label: "Switch to Unity C#", data: { mode: "gamedev" } },
    };
  }

  // Install language
  if (lower.includes("install") && (lower.includes("python") || lower.includes("rust") || lower.includes("go") || lower.includes("java") || lower.includes("c++"))) {
    const lang = lower.includes("python") ? "Python" : lower.includes("rust") ? "Rust" : lower.includes("go") ? "Go" : lower.includes("java") ? "Java" : "C++";
    return {
      type: "install_language",
      language: lang,
      response: `**${lang} is ready to use!** ✅\n\n${lang} is already available in the Code Playground. Here's how to get started:\n\n1. Go to the **Code** page\n2. Click the language dropdown\n3. Select **${lang}**\n4. Start coding!\n\n${lang === "Python" ? "**Pro tip:** Try the Jupyter Notebook extension for interactive notebooks with data visualization!" : ""}\n${lang === "Rust" ? "**Pro tip:** Rust's ownership system might be tricky at first. I can help explain borrowing and lifetimes!" : ""}\n${lang === "Go" ? "**Pro tip:** Go is great for concurrent programming. Try goroutines and channels!" : ""}\n\nNeed help with ${lang} syntax or concepts? Just ask!`,
      action: { type: "navigate", label: `Open ${lang} in Code Playground`, data: { path: "/code" } },
    };
  }

  // Big-O / complexity
  if (lower.includes("big-o") || lower.includes("complexity") || lower.includes("big o")) {
    return {
      type: "study_help",
      response: "**Big-O Notation** measures how an algorithm's runtime scales with input size.\n\n| Complexity | Name | Example |\n|---|---|---|\n| O(1) | Constant | Array access by index |\n| O(log n) | Logarithmic | Binary search |\n| O(n) | Linear | Simple loop |\n| O(n log n) | Linearithmic | Merge sort |\n| O(n²) | Quadratic | Nested loops |\n| O(2ⁿ) | Exponential | Recursive Fibonacci |\n\n**Quick rules:**\n- Drop constants: O(2n) → O(n)\n- Drop smaller terms: O(n² + n) → O(n²)\n- Nested loops multiply: O(n) × O(n) = O(n²)\n\nWant me to analyze the complexity of specific code?",
    };
  }

  // Essay
  if (lower.includes("essay") || lower.includes("outline")) {
    return {
      type: "study_help",
      response: "Here's a solid essay outline structure:\n\n**I. Introduction**\n- Hook: Compelling fact or question\n- Context: Brief background\n- Thesis: Your main argument\n\n**II. Body Paragraph 1**\n- Topic sentence\n- Evidence + analysis\n- Transition\n\n**III. Body Paragraph 2**\n- Counter-argument + rebuttal\n\n**IV. Body Paragraph 3**\n- Strongest supporting point\n- Real-world examples\n\n**V. Conclusion**\n- Restate thesis (differently)\n- Call to action or broader implication\n\nWant me to help flesh out any section?",
    };
  }

  // Derivative / calculus
  if (lower.includes("derivative") || lower.includes("calculus") || lower.includes("integral")) {
    return {
      type: "study_help",
      response: "Let me solve that step by step:\n\n**f(x) = x³ + 2x² - 5**\n\nUsing the power rule: d/dx[xⁿ] = nxⁿ⁻¹\n\n- d/dx[x³] = **3x²**\n- d/dx[2x²] = **4x**\n- d/dx[-5] = **0**\n\n**f'(x) = 3x² + 4x**\n\nCritical points (f'(x) = 0):\n3x² + 4x = 0 → x(3x + 4) = 0\nx = 0 or x = -4/3\n\nNeed the second derivative test?",
    };
  }

  // Study tips
  if (lower.includes("study") || lower.includes("exam") || lower.includes("tips")) {
    return {
      type: "study_help",
      response: "**Study Tips for Finals** 📚\n\n1. **Active Recall** — Test yourself instead of re-reading. Flashcards > highlighting.\n2. **Spaced Repetition** — Review at intervals: 1 day, 3 days, 7 days.\n3. **Pomodoro** — 25 min focus → 5 min break → repeat.\n4. **Teach Someone** — Explaining concepts = deepest understanding.\n5. **Past Papers** — Practice with old exams under timed conditions.\n6. **Sleep > Cramming** — 7-8 hours consolidates memory way better than all-nighters.\n7. **Interleaving** — Mix different subjects instead of cramming one.\n\n**Your personalized tip:** Based on your study tracker, you focus best between 2-4 PM. Schedule hard topics there!\n\nWant me to create a study plan for a specific exam?",
    };
  }

  // Default
  return {
    type: "general",
    response: `Great question about "${input}"!\n\nHere's what I can help with:\n\n🔧 **IDE Commands:**\n- "I want to use Arduino" → switches to Arduino IDE\n- "Switch to Processing" → creative coding mode\n- "Install Sonic Pi" → music coding mode\n- "Install [language]" → sets up any language\n\n📚 **Study Help:**\n- Explain any concept\n- Solve math problems step-by-step\n- Help outline essays\n- Generate practice problems\n- Create study plans\n\n🤖 **Extensions:**\n- "Show me extensions" → browse the marketplace\n- AI agents, debuggers, themes, and more\n\nTry asking me something specific!`,
  };
}

export default function AIHelperPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [, setLocation] = useLocation();
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;
    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMsg]);
    const currentInput = input;
    setInput("");
    setIsTyping(true);

    await new Promise((r) => setTimeout(r, 600 + Math.random() * 800));

    const cmd = detectCommand(currentInput);
    const aiMsg: Message = {
      id: (Date.now() + 1).toString(),
      role: "assistant",
      content: cmd.response,
      timestamp: new Date(),
      action: cmd.action,
    };
    setMessages((prev) => [...prev, aiMsg]);
    setIsTyping(false);
  };

  const handleAction = (action: { type: string; label: string; data: any }) => {
    if (action.type === "switch_mode") {
      // Dispatch custom event and navigate to code page
      window.dispatchEvent(new CustomEvent("ide-mode-change", { detail: { mode: action.data.mode } }));
      setLocation("/code");
    } else if (action.type === "navigate") {
      setLocation(action.data.path);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-full bg-[#0d1117]">
      {/* Header */}
      <div className="flex items-center gap-3 px-6 h-14 border-b border-white/[0.06] bg-[#161b22]">
        <div className="w-8 h-8 rounded-lg bg-[#a78bfa]/10 flex items-center justify-center">
          <Bot className="w-4 h-4 text-[#a78bfa]" />
        </div>
        <div>
          <h1 className="text-sm font-semibold text-white">AI Assistant</h1>
          <p className="text-[10px] text-[#39ff14]">Online — Can install languages & IDE modes</p>
        </div>
        <div className="ml-auto flex items-center gap-1 px-2 py-1 rounded-md bg-[#a78bfa]/10">
          <Zap className="w-3 h-3 text-[#a78bfa]" />
          <span className="text-[10px] text-[#a78bfa]">GPT-4 Powered</span>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#a78bfa]/20 to-[#00d4ff]/20 flex items-center justify-center mb-4">
              <Sparkles className="w-8 h-8 text-[#a78bfa]" />
            </div>
            <h2 className="text-lg font-semibold text-white mb-1">AI Assistant</h2>
            <p className="text-sm text-[#8b949e] mb-2">Study help, code assistance, and IDE control</p>
            <p className="text-xs text-[#484f58] mb-6">Try: "I want to use Arduino" or "Install Python"</p>
            <div className="grid grid-cols-2 gap-2 max-w-lg">
              {SUGGESTIONS.map((s, i) => (
                <button
                  key={i}
                  onClick={() => setInput(s.text)}
                  className="flex items-center gap-2 p-3 rounded-lg bg-[#1c2333] border border-white/[0.06] text-left text-xs text-[#8b949e] hover:border-white/[0.12] hover:text-white transition-all group"
                >
                  <s.icon className="w-4 h-4 flex-shrink-0 transition-colors" style={{ color: s.color }} />
                  <span className="truncate">{s.text}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((msg) => (
          <div key={msg.id} className={`flex gap-3 ${msg.role === "user" ? "justify-end" : ""}`}>
            {msg.role === "assistant" && (
              <div className="w-7 h-7 rounded-lg bg-[#a78bfa]/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                <Bot className="w-3.5 h-3.5 text-[#a78bfa]" />
              </div>
            )}
            <div className={`max-w-[75%] ${msg.role === "user" ? "order-first" : ""}`}>
              <div
                className={`px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                  msg.role === "user"
                    ? "bg-[#00d4ff] text-[#0d1117] rounded-br-sm"
                    : "bg-[#1c2333] text-[#e6edf3] rounded-bl-sm border border-white/[0.06]"
                }`}
              >
                {msg.content.split("\n").map((line, i) => {
                  if (line.startsWith("**") && line.endsWith("**")) {
                    return <div key={i} className="font-bold mt-1">{line.replace(/\*\*/g, "")}</div>;
                  }
                  if (line.startsWith("- ")) {
                    return <div key={i} className="pl-3 flex items-start gap-1"><span className="mt-1.5 w-1 h-1 rounded-full bg-current flex-shrink-0" />{line.slice(2)}</div>;
                  }
                  if (line.startsWith("| ")) return null;
                  if (line.startsWith("#")) return <div key={i} className="font-bold text-base mt-2">{line.replace(/#+ /, "")}</div>;
                  if (line.trim() === "") return <div key={i} className="h-2" />;
                  return <div key={i}>{line.replace(/\*\*/g, "").replace(/`/g, "")}</div>;
                })}
              </div>

              {/* Action button */}
              {msg.action && (
                <button
                  onClick={() => handleAction(msg.action!)}
                  className="mt-2 flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-medium transition-all hover:scale-[1.02] active:scale-[0.98]"
                  style={{
                    backgroundColor: msg.action.type === "switch_mode" ? "#00d4ff15" : "#39ff1415",
                    color: msg.action.type === "switch_mode" ? "#00d4ff" : "#39ff14",
                    border: `1px solid ${msg.action.type === "switch_mode" ? "#00d4ff20" : "#39ff1420"}`,
                  }}
                >
                  {msg.action.type === "switch_mode" ? <Cpu className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
                  {msg.action.label}
                </button>
              )}

              <div className="text-[10px] text-[#484f58] mt-1 px-1">
                {msg.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
              </div>
            </div>
            {msg.role === "user" && (
              <div className="w-7 h-7 rounded-lg bg-[#00d4ff]/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                <User className="w-3.5 h-3.5 text-[#00d4ff]" />
              </div>
            )}
          </div>
        ))}

        {isTyping && (
          <div className="flex gap-3">
            <div className="w-7 h-7 rounded-lg bg-[#a78bfa]/10 flex items-center justify-center flex-shrink-0">
              <Bot className="w-3.5 h-3.5 text-[#a78bfa]" />
            </div>
            <div className="px-4 py-3 rounded-2xl rounded-bl-sm bg-[#1c2333] border border-white/[0.06]">
              <div className="flex gap-1.5">
                <div className="w-2 h-2 rounded-full bg-[#a78bfa] animate-bounce" style={{ animationDelay: "0ms" }} />
                <div className="w-2 h-2 rounded-full bg-[#a78bfa] animate-bounce" style={{ animationDelay: "150ms" }} />
                <div className="w-2 h-2 rounded-full bg-[#a78bfa] animate-bounce" style={{ animationDelay: "300ms" }} />
              </div>
            </div>
          </div>
        )}
        <div ref={endRef} />
      </div>

      {/* Quick actions bar */}
      <div className="px-6 py-2 border-t border-white/[0.06] bg-[#161b22]/50 overflow-x-auto">
        <div className="flex gap-2">
          {[
            { label: "Arduino Mode", icon: Cpu, color: "#00979D", cmd: "I want to use Arduino" },
            { label: "Processing", icon: Palette, color: "#0053A0", cmd: "Switch to Processing" },
            { label: "Sonic Pi", icon: Music, color: "#e879f9", cmd: "Install Sonic Pi" },
            { label: "MATLAB", icon: Database, color: "#e16737", cmd: "Switch to MATLAB" },
            { label: "Unity C#", icon: Gamepad2, color: "#6366f1", cmd: "Switch to Unity game dev" },
            { label: "Install Python", icon: Terminal, color: "#3776AB", cmd: "Install Python" },
          ].map((q, i) => (
            <button
              key={i}
              onClick={() => setInput(q.cmd)}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[10px] font-medium whitespace-nowrap border border-white/[0.06] transition-all hover:border-white/[0.12]"
              style={{ color: q.color }}
            >
              <q.icon className="w-3 h-3" />
              {q.label}
            </button>
          ))}
        </div>
      </div>

      {/* Input */}
      <div className="p-4 border-t border-white/[0.06] bg-[#161b22]">
        <div className="flex items-end gap-3 max-w-4xl mx-auto">
          <div className="flex-1 relative">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask anything, or type a command like 'I want to use Arduino'..."
              rows={1}
              className="w-full px-4 py-3 rounded-xl bg-[#0d1117] border border-white/[0.08] text-sm text-white placeholder:text-[#484f58] focus:outline-none focus:border-[#a78bfa]/30 resize-none"
              style={{ minHeight: "44px", maxHeight: "120px" }}
            />
          </div>
          <button
            onClick={handleSend}
            disabled={!input.trim() || isTyping}
            className="w-10 h-10 rounded-xl bg-[#a78bfa] flex items-center justify-center text-white hover:bg-[#8b5cf6] transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex-shrink-0"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
