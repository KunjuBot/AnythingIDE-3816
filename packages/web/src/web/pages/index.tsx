import { useState, useEffect } from "react";
import {
  Code2, ClipboardList, Calendar, TrendingUp, Zap, BookOpen, Target, Clock,
  Flame, Trophy, Star, Cpu, Bot, Puzzle, ChevronRight, Play, Sparkles,
  BarChart3, Heart, Coffee
} from "lucide-react";
import { Link } from "wouter";

const GREETINGS = [
  "Let's build something epic today",
  "Ready to crush some code?",
  "Your streak is on fire!",
  "Time to level up",
  "What are we learning today?",
];

const CODING_TIPS = [
  { tip: "Use `console.table()` instead of `console.log()` for arrays", lang: "JavaScript" },
  { tip: "List comprehensions are 2x faster than for loops", lang: "Python" },
  { tip: "`git stash` saves uncommitted changes for later", lang: "Git" },
  { tip: "Use `Ctrl+Shift+F` to search across all files", lang: "VS Code" },
  { tip: "Always handle your promises with `.catch()`", lang: "JavaScript" },
  { tip: "`flex: 1` means grow, shrink, and basis all at once", lang: "CSS" },
];

export default function DashboardPage() {
  const [greeting] = useState(GREETINGS[Math.floor(Math.random() * GREETINGS.length)]);
  const [tip] = useState(CODING_TIPS[Math.floor(Math.random() * CODING_TIPS.length)]);
  const [xp, setXp] = useState(2450);
  const [showXpPop, setShowXpPop] = useState(false);
  const level = Math.floor(xp / 500) + 1;
  const xpProgress = (xp % 500) / 500;
  const timeOfDay = new Date().getHours() < 12 ? "morning" : new Date().getHours() < 17 ? "afternoon" : "evening";

  // Simulated activity data for heatmap
  const activityData = Array.from({ length: 28 }, () => Math.floor(Math.random() * 5));

  const quickActions = [
    { label: "Code Playground", path: "/code", icon: Code2, color: "#00d4ff", desc: "Write & run code" },
    { label: "Study Tracker", path: "/study-tracker", icon: BookOpen, color: "#39ff14", desc: "Track study time" },
    { label: "AI Assistant", path: "/ai-helper", icon: Bot, color: "#a78bfa", desc: "Ask anything" },
    { label: "Extensions", path: "/extensions", icon: Puzzle, color: "#f59e0b", desc: "Add superpowers" },
    { label: "Assignments", path: "/assignments", icon: ClipboardList, color: "#ef4444", desc: "Due tasks" },
    { label: "Schedule", path: "/schedule", icon: Calendar, color: "#06b6d4", desc: "Today's classes" },
  ];

  const recentActivity = [
    { type: "study", text: "Studied Data Structures — Binary Trees", time: "2h ago", icon: BookOpen, color: "#00d4ff" },
    { type: "code", text: "Wrote Python script — data_analysis.py", time: "3h ago", icon: Code2, color: "#39ff14" },
    { type: "assignment", text: "Submitted CS201 — Linked Lists homework", time: "5h ago", icon: ClipboardList, color: "#a78bfa" },
    { type: "extension", text: "Installed Arduino IDE Mode", time: "Yesterday", icon: Cpu, color: "#00979D" },
    { type: "study", text: "Studied Calculus II — Integration", time: "Yesterday", icon: BookOpen, color: "#fbbf24" },
  ];

  const achievements = [
    { icon: Flame, label: "7-Day Streak", color: "#ef4444", unlocked: true },
    { icon: Code2, label: "100 Lines", color: "#00d4ff", unlocked: true },
    { icon: Star, label: "First Extension", color: "#fbbf24", unlocked: true },
    { icon: Trophy, label: "3hr Session", color: "#a78bfa", unlocked: false },
    { icon: Heart, label: "Wellness Pro", color: "#f472b6", unlocked: false },
    { icon: Zap, label: "Speed Coder", color: "#39ff14", unlocked: false },
  ];

  const stats = [
    { label: "Study Streak", value: "7 days", icon: Flame, color: "#ef4444", change: "+1 today" },
    { label: "Code Written", value: "2,847", icon: Code2, color: "#00d4ff", change: "lines this week" },
    { label: "Tasks Done", value: "12/18", icon: Target, color: "#39ff14", change: "67% complete" },
    { label: "Hours Today", value: "4.2h", icon: Clock, color: "#fbbf24", change: "above average!" },
  ];

  return (
    <div className="h-full overflow-y-auto bg-[#0d1117]">
      <div className="max-w-6xl mx-auto p-6 space-y-6">
        {/* Hero greeting */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">
              Good {timeOfDay}! <span className="inline-block animate-bounce">👋</span>
            </h1>
            <p className="text-sm text-[#8b949e] mt-1">{greeting}</p>
          </div>

          {/* XP & Level */}
          <div className="flex items-center gap-4 p-3 rounded-xl bg-[#161b22] border border-white/[0.06]">
            <div className="text-center">
              <div className="text-[10px] text-[#484f58]">LEVEL</div>
              <div className="text-xl font-black text-[#fbbf24]">{level}</div>
            </div>
            <div className="w-px h-10 bg-white/[0.06]" />
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] text-[#8b949e]">{xp} / {(level) * 500} XP</span>
                <span className="text-[10px] text-[#fbbf24]">Level {level + 1}</span>
              </div>
              <div className="w-40 h-2.5 rounded-full bg-[#0d1117] overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#fbbf24] to-[#f59e0b] transition-all duration-1000"
                  style={{ width: `${xpProgress * 100}%` }}
                />
              </div>
              <div className="text-[9px] text-[#484f58] mt-0.5">{Math.round((1 - xpProgress) * 500)} XP to next level</div>
            </div>
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-4 gap-4">
          {stats.map((stat, i) => (
            <div key={i} className="p-4 rounded-xl bg-[#161b22] border border-white/[0.06] hover:border-white/[0.1] transition-all group cursor-default">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-[#8b949e]">{stat.label}</span>
                <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${stat.color}15` }}>
                  <stat.icon className="w-4 h-4" style={{ color: stat.color }} />
                </div>
              </div>
              <div className="text-2xl font-bold text-white">{stat.value}</div>
              <div className="text-[10px] mt-1" style={{ color: stat.color }}>{stat.change}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-6">
          {/* Left: Quick actions + Activity */}
          <div className="col-span-2 space-y-6">
            {/* Quick actions */}
            <div>
              <h2 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
                <Zap className="w-4 h-4 text-[#fbbf24]" />
                Quick Actions
              </h2>
              <div className="grid grid-cols-3 gap-3">
                {quickActions.map((action, i) => (
                  <Link key={i} to={action.path}>
                    <div className="p-4 rounded-xl bg-[#161b22] border border-white/[0.06] hover:border-white/[0.12] transition-all group cursor-pointer hover:translate-y-[-2px]">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110" style={{ backgroundColor: `${action.color}15` }}>
                          <action.icon className="w-5 h-5" style={{ color: action.color }} />
                        </div>
                        <div>
                          <div className="text-sm font-medium text-white">{action.label}</div>
                          <div className="text-[10px] text-[#484f58]">{action.desc}</div>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Activity heatmap */}
            <div className="p-4 rounded-xl bg-[#161b22] border border-white/[0.06]">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-sm font-semibold text-white flex items-center gap-2">
                  <BarChart3 className="w-4 h-4 text-[#00d4ff]" />
                  Coding Activity — Last 4 Weeks
                </h2>
                <span className="text-[10px] text-[#484f58]">142 contributions</span>
              </div>
              <div className="grid grid-cols-7 gap-1.5">
                {activityData.map((val, i) => (
                  <div
                    key={i}
                    className="aspect-square rounded-sm transition-all hover:scale-125 cursor-default"
                    style={{
                      backgroundColor: val === 0 ? "#1c2333" : val === 1 ? "#0e4429" : val === 2 ? "#006d32" : val === 3 ? "#26a641" : "#39d353",
                    }}
                    title={`${val} sessions`}
                  />
                ))}
              </div>
              <div className="flex items-center gap-2 mt-2 justify-end">
                <span className="text-[9px] text-[#484f58]">Less</span>
                {[0, 1, 2, 3, 4].map((v) => (
                  <div
                    key={v}
                    className="w-3 h-3 rounded-sm"
                    style={{
                      backgroundColor: v === 0 ? "#1c2333" : v === 1 ? "#0e4429" : v === 2 ? "#006d32" : v === 3 ? "#26a641" : "#39d353",
                    }}
                  />
                ))}
                <span className="text-[9px] text-[#484f58]">More</span>
              </div>
            </div>

            {/* Recent activity */}
            <div className="p-4 rounded-xl bg-[#161b22] border border-white/[0.06]">
              <h2 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#a78bfa]" />
                Recent Activity
              </h2>
              <div className="space-y-2">
                {recentActivity.map((act, i) => (
                  <div key={i} className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-white/[0.02] transition-all">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${act.color}15` }}>
                      <act.icon className="w-4 h-4" style={{ color: act.color }} />
                    </div>
                    <div className="flex-1">
                      <div className="text-xs text-[#e6edf3]">{act.text}</div>
                      <div className="text-[10px] text-[#484f58]">{act.time}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right sidebar */}
          <div className="space-y-4">
            {/* Daily coding tip */}
            <div className="p-4 rounded-xl bg-gradient-to-br from-[#00d4ff]/5 to-[#a78bfa]/5 border border-[#00d4ff]/10">
              <div className="flex items-center gap-2 mb-2">
                <Coffee className="w-4 h-4 text-[#00d4ff]" />
                <span className="text-xs font-semibold text-[#00d4ff]">Daily Tip</span>
              </div>
              <div className="text-sm text-[#e6edf3] leading-relaxed">{tip.tip}</div>
              <div className="text-[10px] text-[#484f58] mt-2">— {tip.lang}</div>
            </div>

            {/* Achievements */}
            <div className="p-4 rounded-xl bg-[#161b22] border border-white/[0.06]">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                  <Trophy className="w-4 h-4 text-[#fbbf24]" />
                  Achievements
                </h3>
                <span className="text-[10px] text-[#484f58]">3/6</span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {achievements.map((ach, i) => (
                  <div
                    key={i}
                    className={`p-2.5 rounded-lg text-center transition-all ${
                      ach.unlocked
                        ? "bg-[#0d1117] border border-white/[0.06] hover:border-white/[0.1]"
                        : "bg-[#0d1117]/50 border border-white/[0.03] opacity-30"
                    }`}
                  >
                    <ach.icon className="w-5 h-5 mx-auto mb-1" style={{ color: ach.unlocked ? ach.color : "#484f58" }} />
                    <div className="text-[9px] font-medium text-white">{ach.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Continue where you left off */}
            <div className="p-4 rounded-xl bg-[#161b22] border border-white/[0.06]">
              <h3 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
                <Play className="w-4 h-4 text-[#39ff14]" />
                Continue
              </h3>
              <div className="space-y-2">
                <Link to="/study-tracker">
                  <div className="flex items-center gap-3 p-2.5 rounded-lg bg-[#0d1117] border border-white/[0.04] hover:border-white/[0.1] transition-all cursor-pointer">
                    <div className="text-lg">🌳</div>
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-medium text-white">Binary Trees — AVL rotations</div>
                      <div className="text-[10px] text-[#484f58]">Data Structures · 2h ago</div>
                    </div>
                    <ChevronRight className="w-3 h-3 text-[#484f58]" />
                  </div>
                </Link>
                <Link to="/code">
                  <div className="flex items-center gap-3 p-2.5 rounded-lg bg-[#0d1117] border border-white/[0.04] hover:border-white/[0.1] transition-all cursor-pointer">
                    <div className="text-lg">🐍</div>
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-medium text-white">data_analysis.py</div>
                      <div className="text-[10px] text-[#484f58]">Python · 3h ago</div>
                    </div>
                    <ChevronRight className="w-3 h-3 text-[#484f58]" />
                  </div>
                </Link>
                <Link to="/assignments">
                  <div className="flex items-center gap-3 p-2.5 rounded-lg bg-[#0d1117] border border-white/[0.04] hover:border-white/[0.1] transition-all cursor-pointer">
                    <div className="text-lg">📝</div>
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-medium text-white">CS301 — Graph Algorithms</div>
                      <div className="text-[10px] text-[#ef4444]">Due tomorrow!</div>
                    </div>
                    <ChevronRight className="w-3 h-3 text-[#484f58]" />
                  </div>
                </Link>
              </div>
            </div>

            {/* Explore extensions CTA */}
            <Link to="/extensions">
              <div className="p-4 rounded-xl bg-gradient-to-br from-[#a78bfa]/10 to-[#e879f9]/10 border border-[#a78bfa]/15 hover:border-[#a78bfa]/25 transition-all cursor-pointer group">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#a78bfa]/15 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Sparkles className="w-5 h-5 text-[#a78bfa]" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white">Explore Extensions</div>
                    <div className="text-[10px] text-[#8b949e]">Arduino, AI Agents, Music & more</div>
                  </div>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
