import { useState } from "react";
import {
  Puzzle, Search, Download, Check, Star, Zap, Bot, Palette, Cpu, Globe,
  Wrench, Code2, Gamepad2, Music, Database, Shield, Terminal, Wifi,
  ChevronRight, X, Package, TrendingUp, Heart
} from "lucide-react";

interface Extension {
  id: string;
  name: string;
  description: string;
  author: string;
  icon: any;
  color: string;
  category: string;
  installed: boolean;
  stars: number;
  downloads: string;
  tags: string[];
  featured?: boolean;
}

const EXTENSIONS: Extension[] = [
  // IDE Modes
  { id: "arduino", name: "Arduino IDE Mode", description: "Full Arduino development environment with board manager, serial monitor, and library browser. Upload sketches directly to your board.", author: "Anything IDE", icon: Cpu, color: "#00979D", category: "IDE Modes", installed: false, stars: 4.9, downloads: "52K", tags: ["IoT", "Hardware", "Embedded"], featured: true },
  { id: "processing", name: "Processing Mode", description: "Creative coding with Processing.js. Visual sketches, generative art, and interactive animations right in your browser.", author: "Anything IDE", icon: Palette, color: "#0053A0", category: "IDE Modes", installed: false, stars: 4.7, downloads: "38K", tags: ["Creative", "Art", "Visual"] },
  { id: "matlab", name: "MATLAB Mode", description: "MATLAB-like environment for numerical computing. Matrix operations, plotting, and signal processing.", author: "MathWorks Community", icon: Database, color: "#e16737", category: "IDE Modes", installed: false, stars: 4.6, downloads: "45K", tags: ["Math", "Science", "Engineering"] },
  { id: "jupyter", name: "Jupyter Notebook", description: "Interactive notebooks with code cells, markdown, and inline visualizations. Perfect for data science coursework.", author: "Anything IDE", icon: Globe, color: "#F37626", category: "IDE Modes", installed: true, stars: 4.9, downloads: "89K", tags: ["Data Science", "Python", "Notebooks"], featured: true },
  { id: "unity", name: "Unity C# Mode", description: "Game development scripts with Unity API autocomplete, scene previewer, and prefab inspector.", author: "Game Dev Community", icon: Gamepad2, color: "#222C37", category: "IDE Modes", installed: false, stars: 4.5, downloads: "31K", tags: ["Games", "3D", "C#"] },
  { id: "ros", name: "ROS Mode", description: "Robot Operating System development. Write and test ROS nodes, visualize topics, and launch files.", author: "Robotics Club", icon: Wrench, color: "#22314E", category: "IDE Modes", installed: false, stars: 4.3, downloads: "12K", tags: ["Robotics", "ROS", "Python"] },

  // AI Agents
  { id: "copilot", name: "AI Code Copilot", description: "Smart code completion powered by GPT-4. Suggests entire functions, fixes bugs, and explains code in context.", author: "Anything IDE", icon: Bot, color: "#a78bfa", category: "AI Agents", installed: true, stars: 4.8, downloads: "120K", tags: ["AI", "Autocomplete", "GPT"], featured: true },
  { id: "debugger-ai", name: "AI Debugger", description: "Paste your error, get a fix. Understands stack traces, explains bugs, and suggests patches automatically.", author: "Anything IDE", icon: Shield, color: "#ef4444", category: "AI Agents", installed: false, stars: 4.7, downloads: "67K", tags: ["Debug", "AI", "Errors"] },
  { id: "tutor-ai", name: "AI Tutor", description: "Adaptive AI tutor that explains concepts at your level. Generates practice problems and tracks your understanding.", author: "EduTech", icon: Zap, color: "#fbbf24", category: "AI Agents", installed: false, stars: 4.6, downloads: "54K", tags: ["Learning", "AI", "Tutoring"] },
  { id: "essay-ai", name: "Essay Assistant", description: "AI-powered writing helper. Outline generator, grammar checker, citation formatter, and plagiarism detector.", author: "WriteWell", icon: Code2, color: "#39ff14", category: "AI Agents", installed: false, stars: 4.4, downloads: "41K", tags: ["Writing", "AI", "Essays"] },

  // Language Packs
  { id: "lang-verilog", name: "Verilog/VHDL Pack", description: "Hardware description language support with syntax highlighting, simulation, and waveform viewer.", author: "FPGA Community", icon: Cpu, color: "#ff6b6b", category: "Language Packs", installed: false, stars: 4.2, downloads: "8K", tags: ["HDL", "FPGA", "Hardware"] },
  { id: "lang-assembly", name: "Assembly Pack", description: "x86, ARM, and RISC-V assembly with step-through debugger, register viewer, and memory inspector.", author: "Low Level Gang", icon: Terminal, color: "#22d3ee", category: "Language Packs", installed: false, stars: 4.5, downloads: "15K", tags: ["Assembly", "Low-level", "CPU"] },
  { id: "lang-haskell", name: "Haskell Pack", description: "Functional programming with type inference display, REPL, and GHCi integration.", author: "FP Society", icon: Code2, color: "#5D4F85", category: "Language Packs", installed: false, stars: 4.3, downloads: "11K", tags: ["Functional", "Haskell", "Types"] },

  // Tools & Themes
  { id: "git-visual", name: "Git Visualizer", description: "See your git history as an interactive graph. Branch, merge, rebase with visual guidance.", author: "Anything IDE", icon: TrendingUp, color: "#f97316", category: "Tools", installed: true, stars: 4.8, downloads: "73K", tags: ["Git", "Visual", "Version Control"] },
  { id: "live-collab", name: "Live Collab", description: "Real-time collaborative editing. Code together with classmates, share cursors, and voice chat.", author: "Anything IDE", icon: Wifi, color: "#06b6d4", category: "Tools", installed: false, stars: 4.9, downloads: "95K", tags: ["Collab", "Real-time", "Pair Programming"], featured: true },
  { id: "sonic-pi", name: "Sonic Pi Mode", description: "Live code music! Create beats, melodies, and soundscapes with code. Built-in synths and samples.", author: "MusicHackers", icon: Music, color: "#e879f9", category: "IDE Modes", installed: false, stars: 4.6, downloads: "22K", tags: ["Music", "Creative", "Live Coding"] },
];

const CATEGORIES = ["All", "IDE Modes", "AI Agents", "Language Packs", "Tools"];

export default function ExtensionsPage() {
  const [extensions, setExtensions] = useState(EXTENSIONS);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedExt, setSelectedExt] = useState<Extension | null>(null);
  const [installing, setInstalling] = useState<string | null>(null);

  const filtered = extensions.filter((ext) => {
    const matchesSearch = ext.name.toLowerCase().includes(search.toLowerCase()) ||
      ext.description.toLowerCase().includes(search.toLowerCase()) ||
      ext.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()));
    const matchesCat = activeCategory === "All" || ext.category === activeCategory;
    return matchesSearch && matchesCat;
  });

  const featured = extensions.filter((e) => e.featured);
  const installed = extensions.filter((e) => e.installed);

  const handleInstall = (id: string) => {
    setInstalling(id);
    setTimeout(() => {
      setExtensions((prev) =>
        prev.map((e) => (e.id === id ? { ...e, installed: true } : e))
      );
      setInstalling(null);
    }, 1500);
  };

  const handleUninstall = (id: string) => {
    setExtensions((prev) =>
      prev.map((e) => (e.id === id ? { ...e, installed: false } : e))
    );
  };

  return (
    <div className="h-full overflow-y-auto bg-[#0d1117]">
      <div className="max-w-6xl mx-auto p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white flex items-center gap-2">
              <Puzzle className="w-6 h-6 text-[#a78bfa]" />
              Extensions
            </h1>
            <p className="text-sm text-[#8b949e] mt-1">Supercharge your IDE with plugins, AI agents, and IDE modes</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="px-3 py-1 rounded-full bg-[#39ff14]/10 text-[#39ff14] text-xs font-medium">
              {installed.length} installed
            </div>
          </div>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#484f58]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search extensions... (try 'Arduino', 'AI', 'music')"
            className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#161b22] border border-white/[0.06] text-sm text-white placeholder:text-[#484f58] focus:outline-none focus:border-[#a78bfa]/30"
          />
        </div>

        {/* Category tabs */}
        <div className="flex gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-lg text-xs font-medium transition-all ${
                activeCategory === cat
                  ? "bg-[#a78bfa]/10 text-[#a78bfa] border border-[#a78bfa]/20"
                  : "text-[#8b949e] bg-[#161b22] border border-white/[0.06] hover:border-white/[0.1]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Featured (only show on "All") */}
        {activeCategory === "All" && !search && (
          <div>
            <h2 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
              <Star className="w-4 h-4 text-[#fbbf24]" />
              Featured
            </h2>
            <div className="grid grid-cols-2 gap-4">
              {featured.map((ext) => (
                <div
                  key={ext.id}
                  onClick={() => setSelectedExt(ext)}
                  className="p-5 rounded-xl bg-gradient-to-br from-[#161b22] to-[#1c2333] border border-white/[0.06] hover:border-white/[0.12] cursor-pointer transition-all group"
                >
                  <div className="flex items-start gap-3">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: `${ext.color}15` }}
                    >
                      <ext.icon className="w-6 h-6" style={{ color: ext.color }} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-white">{ext.name}</span>
                        {ext.installed && (
                          <span className="px-1.5 py-0.5 rounded text-[9px] bg-[#39ff14]/10 text-[#39ff14]">Installed</span>
                        )}
                      </div>
                      <div className="text-xs text-[#8b949e] mt-1 line-clamp-2">{ext.description}</div>
                      <div className="flex items-center gap-3 mt-2">
                        <span className="text-[10px] text-[#fbbf24] flex items-center gap-1">
                          <Star className="w-3 h-3" fill="#fbbf24" /> {ext.stars}
                        </span>
                        <span className="text-[10px] text-[#484f58]">{ext.downloads} downloads</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Extensions grid */}
        <div className="grid grid-cols-3 gap-3">
          {filtered.map((ext) => (
            <div
              key={ext.id}
              onClick={() => setSelectedExt(ext)}
              className="p-4 rounded-xl bg-[#161b22] border border-white/[0.06] hover:border-white/[0.12] cursor-pointer transition-all group"
            >
              <div className="flex items-center gap-3 mb-2">
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: `${ext.color}15` }}
                >
                  <ext.icon className="w-4 h-4" style={{ color: ext.color }} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-white truncate">{ext.name}</div>
                  <div className="text-[10px] text-[#484f58]">{ext.author}</div>
                </div>
              </div>
              <div className="text-xs text-[#8b949e] line-clamp-2 mb-3">{ext.description}</div>
              <div className="flex items-center justify-between">
                <div className="flex gap-1">
                  {ext.tags.slice(0, 2).map((t) => (
                    <span key={t} className="px-1.5 py-0.5 rounded text-[9px] bg-white/[0.04] text-[#484f58]">{t}</span>
                  ))}
                </div>
                {ext.installed ? (
                  <span className="text-[10px] text-[#39ff14] flex items-center gap-1">
                    <Check className="w-3 h-3" /> Installed
                  </span>
                ) : (
                  <button
                    onClick={(e) => { e.stopPropagation(); handleInstall(ext.id); }}
                    disabled={installing === ext.id}
                    className="px-2.5 py-1 rounded-md text-[10px] font-medium bg-[#a78bfa]/10 text-[#a78bfa] hover:bg-[#a78bfa]/20 transition-all disabled:opacity-50"
                  >
                    {installing === ext.id ? (
                      <span className="flex items-center gap-1">
                        <div className="w-3 h-3 border-2 border-[#a78bfa]/30 border-t-[#a78bfa] rounded-full animate-spin" />
                        Installing...
                      </span>
                    ) : (
                      <span className="flex items-center gap-1">
                        <Download className="w-3 h-3" /> Install
                      </span>
                    )}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-12">
            <Package className="w-12 h-12 text-[#484f58] mx-auto mb-3" />
            <div className="text-sm text-[#8b949e]">No extensions found</div>
            <div className="text-xs text-[#484f58] mt-1">Try a different search term</div>
          </div>
        )}
      </div>

      {/* Extension detail modal */}
      {selectedExt && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm" onClick={() => setSelectedExt(null)}>
          <div
            className="w-full max-w-lg mx-4 rounded-2xl bg-[#161b22] border border-white/[0.08] shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="p-6 border-b border-white/[0.06]" style={{ background: `linear-gradient(135deg, ${selectedExt.color}08, transparent)` }}>
              <div className="flex items-start gap-4">
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: `${selectedExt.color}20` }}
                >
                  <selectedExt.icon className="w-7 h-7" style={{ color: selectedExt.color }} />
                </div>
                <div className="flex-1">
                  <h2 className="text-lg font-bold text-white">{selectedExt.name}</h2>
                  <div className="text-xs text-[#8b949e] mt-0.5">by {selectedExt.author}</div>
                  <div className="flex items-center gap-3 mt-2">
                    <span className="text-xs text-[#fbbf24] flex items-center gap-1">
                      <Star className="w-3 h-3" fill="#fbbf24" /> {selectedExt.stars}
                    </span>
                    <span className="text-xs text-[#484f58]">{selectedExt.downloads} downloads</span>
                    <span className="text-xs text-[#484f58]">{selectedExt.category}</span>
                  </div>
                </div>
                <button onClick={() => setSelectedExt(null)} className="p-1 rounded-lg hover:bg-white/[0.04]">
                  <X className="w-5 h-5 text-[#484f58]" />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="p-6">
              <p className="text-sm text-[#8b949e] leading-relaxed">{selectedExt.description}</p>

              <div className="flex flex-wrap gap-2 mt-4">
                {selectedExt.tags.map((t) => (
                  <span key={t} className="px-2 py-1 rounded-md text-xs bg-white/[0.04] text-[#8b949e]">{t}</span>
                ))}
              </div>

              {/* What it does */}
              <div className="mt-6 p-4 rounded-lg bg-[#0d1117] border border-white/[0.04]">
                <div className="text-xs font-medium text-white mb-2">What this extension does:</div>
                <ul className="space-y-1.5">
                  {selectedExt.category === "IDE Modes" && (
                    <>
                      <li className="text-xs text-[#8b949e] flex items-center gap-2"><ChevronRight className="w-3 h-3 text-[#00d4ff]" /> Transforms the Code page into a specialized IDE</li>
                      <li className="text-xs text-[#8b949e] flex items-center gap-2"><ChevronRight className="w-3 h-3 text-[#00d4ff]" /> Custom toolbar, templates, and project structure</li>
                      <li className="text-xs text-[#8b949e] flex items-center gap-2"><ChevronRight className="w-3 h-3 text-[#00d4ff]" /> Specialized output panel and debugging tools</li>
                    </>
                  )}
                  {selectedExt.category === "AI Agents" && (
                    <>
                      <li className="text-xs text-[#8b949e] flex items-center gap-2"><ChevronRight className="w-3 h-3 text-[#a78bfa]" /> AI-powered assistance integrated into your workflow</li>
                      <li className="text-xs text-[#8b949e] flex items-center gap-2"><ChevronRight className="w-3 h-3 text-[#a78bfa]" /> Available from any page via the AI Helper</li>
                      <li className="text-xs text-[#8b949e] flex items-center gap-2"><ChevronRight className="w-3 h-3 text-[#a78bfa]" /> Context-aware suggestions based on your code</li>
                    </>
                  )}
                  {selectedExt.category === "Language Packs" && (
                    <>
                      <li className="text-xs text-[#8b949e] flex items-center gap-2"><ChevronRight className="w-3 h-3 text-[#39ff14]" /> Adds new language to the Code Playground</li>
                      <li className="text-xs text-[#8b949e] flex items-center gap-2"><ChevronRight className="w-3 h-3 text-[#39ff14]" /> Syntax highlighting and code templates</li>
                      <li className="text-xs text-[#8b949e] flex items-center gap-2"><ChevronRight className="w-3 h-3 text-[#39ff14]" /> Custom debugger and visualizer tools</li>
                    </>
                  )}
                  {selectedExt.category === "Tools" && (
                    <>
                      <li className="text-xs text-[#8b949e] flex items-center gap-2"><ChevronRight className="w-3 h-3 text-[#fbbf24]" /> Adds new functionality to the IDE</li>
                      <li className="text-xs text-[#8b949e] flex items-center gap-2"><ChevronRight className="w-3 h-3 text-[#fbbf24]" /> Accessible from the sidebar or toolbar</li>
                      <li className="text-xs text-[#8b949e] flex items-center gap-2"><ChevronRight className="w-3 h-3 text-[#fbbf24]" /> Works alongside existing features</li>
                    </>
                  )}
                </ul>
              </div>
            </div>

            {/* Footer */}
            <div className="p-4 border-t border-white/[0.06] flex items-center justify-between">
              <div className="text-[10px] text-[#484f58]">
                {selectedExt.installed ? "Installed and active" : "Free to install"}
              </div>
              {selectedExt.installed ? (
                <button
                  onClick={() => { handleUninstall(selectedExt.id); setSelectedExt(null); }}
                  className="px-4 py-2 rounded-lg text-xs font-medium bg-[#ef4444]/10 text-[#ef4444] hover:bg-[#ef4444]/20 transition-all"
                >
                  Uninstall
                </button>
              ) : (
                <button
                  onClick={() => { handleInstall(selectedExt.id); setSelectedExt(null); }}
                  className="px-4 py-2 rounded-lg text-xs font-medium text-white transition-all hover:scale-105"
                  style={{ backgroundColor: selectedExt.color }}
                >
                  <span className="flex items-center gap-1.5">
                    <Download className="w-3 h-3" /> Install Extension
                  </span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
