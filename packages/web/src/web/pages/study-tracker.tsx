import { useState, useEffect } from "react";
import {
  BookOpen, Clock, Flame, TrendingUp, Plus, Play, Pause, Square,
  Calendar, ChevronRight, BarChart3, Trophy, Target, Zap, Star
} from "lucide-react";

interface StudySession {
  id: string;
  subject: string;
  topic: string;
  duration: number; // seconds
  date: string;
  notes: string;
  mood: "great" | "good" | "okay" | "tired";
}

interface SubjectStats {
  subject: string;
  totalMinutes: number;
  sessions: number;
  color: string;
  lastStudied: string;
}

const SUBJECTS = [
  { name: "Data Structures", color: "#00d4ff", emoji: "🌳" },
  { name: "Calculus II", color: "#a78bfa", emoji: "📐" },
  { name: "Physics", color: "#fbbf24", emoji: "⚛️" },
  { name: "Web Development", color: "#39ff14", emoji: "🌐" },
  { name: "Database Systems", color: "#f472b6", emoji: "🗄️" },
  { name: "Machine Learning", color: "#fb923c", emoji: "🤖" },
  { name: "Operating Systems", color: "#22d3ee", emoji: "💻" },
  { name: "Linear Algebra", color: "#e879f9", emoji: "📊" },
];

const MOODS = [
  { value: "great" as const, emoji: "🔥", label: "Crushing it" },
  { value: "good" as const, emoji: "😊", label: "Feeling good" },
  { value: "okay" as const, emoji: "😐", label: "Just okay" },
  { value: "tired" as const, emoji: "😴", label: "Tired" },
];

const ACHIEVEMENTS = [
  { icon: Flame, label: "7-Day Streak", desc: "Study 7 days in a row", unlocked: true, color: "#ef4444" },
  { icon: Clock, label: "Night Owl", desc: "Study past midnight", unlocked: true, color: "#a78bfa" },
  { icon: BookOpen, label: "Bookworm", desc: "10 study sessions", unlocked: true, color: "#39ff14" },
  { icon: Trophy, label: "Marathon", desc: "3-hour session", unlocked: false, color: "#fbbf24" },
  { icon: Star, label: "All-Rounder", desc: "Study 5+ subjects", unlocked: false, color: "#00d4ff" },
  { icon: Zap, label: "Speed Demon", desc: "5 sessions in one day", unlocked: false, color: "#f472b6" },
];

export default function StudyTrackerPage() {
  const [sessions, setSessions] = useState<StudySession[]>([
    { id: "1", subject: "Data Structures", topic: "Binary Trees - AVL rotations", duration: 5400, date: "2026-05-29T14:30:00", notes: "Covered left/right rotations, practice problems", mood: "great" },
    { id: "2", subject: "Calculus II", topic: "Integration by parts", duration: 3600, date: "2026-05-29T10:00:00", notes: "Chapter 7.1 exercises", mood: "good" },
    { id: "3", subject: "Web Development", topic: "React hooks deep dive", duration: 7200, date: "2026-05-28T20:00:00", notes: "useEffect cleanup, custom hooks", mood: "great" },
    { id: "4", subject: "Physics", topic: "Electromagnetic waves", duration: 2700, date: "2026-05-28T15:00:00", notes: "Maxwell's equations review", mood: "okay" },
    { id: "5", subject: "Database Systems", topic: "SQL joins & normalization", duration: 4500, date: "2026-05-27T11:00:00", notes: "3NF and BCNF examples", mood: "good" },
    { id: "6", subject: "Machine Learning", topic: "Gradient descent", duration: 5400, date: "2026-05-26T16:00:00", notes: "Batch vs SGD vs Mini-batch", mood: "tired" },
  ]);

  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [selectedSubject, setSelectedSubject] = useState(SUBJECTS[0]);
  const [currentTopic, setCurrentTopic] = useState("");
  const [showAddSession, setShowAddSession] = useState(false);
  const [selectedMood, setSelectedMood] = useState<"great" | "good" | "okay" | "tired">("good");
  const [activeTab, setActiveTab] = useState<"timer" | "history" | "stats">("timer");

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isTimerRunning) {
      interval = setInterval(() => setTimerSeconds((s) => s + 1), 1000);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning]);

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  const formatDuration = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    if (h > 0) return `${h}h ${m}m`;
    return `${m}m`;
  };

  const totalStudyTime = sessions.reduce((acc, s) => acc + s.duration, 0);
  const todaySessions = sessions.filter(
    (s) => new Date(s.date).toDateString() === new Date().toDateString()
  );
  const todayTime = todaySessions.reduce((acc, s) => acc + s.duration, 0);
  const streak = 7; // simulated
  const xp = 2450;
  const level = Math.floor(xp / 500) + 1;
  const xpProgress = (xp % 500) / 500;

  const subjectStats: SubjectStats[] = SUBJECTS.map((sub) => {
    const subSessions = sessions.filter((s) => s.subject === sub.name);
    return {
      subject: sub.name,
      totalMinutes: Math.round(subSessions.reduce((a, s) => a + s.duration, 0) / 60),
      sessions: subSessions.length,
      color: sub.color,
      lastStudied: subSessions.length > 0 ? subSessions[0].date : "Never",
    };
  }).filter((s) => s.sessions > 0);

  const handleStopSession = () => {
    if (timerSeconds < 60) {
      setIsTimerRunning(false);
      setTimerSeconds(0);
      return;
    }
    const newSession: StudySession = {
      id: Date.now().toString(),
      subject: selectedSubject.name,
      topic: currentTopic || "General study",
      duration: timerSeconds,
      date: new Date().toISOString(),
      notes: "",
      mood: selectedMood,
    };
    setSessions([newSession, ...sessions]);
    setIsTimerRunning(false);
    setTimerSeconds(0);
    setCurrentTopic("");
  };

  // Weekly heatmap data
  const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const heatmapData = [120, 90, 45, 180, 60, 200, 150]; // minutes per day (simulated)

  return (
    <div className="h-full overflow-y-auto bg-[#0d1117]">
      <div className="max-w-6xl mx-auto p-6 space-y-6">
        {/* Header with XP bar */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white flex items-center gap-2">
              <BookOpen className="w-6 h-6 text-[#00d4ff]" />
              Study Tracker
            </h1>
            <p className="text-sm text-[#8b949e] mt-1">Track your grind, level up your brain</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <div className="text-xs text-[#8b949e]">Level {level}</div>
              <div className="text-sm font-bold text-[#fbbf24]">{xp} XP</div>
            </div>
            <div className="w-32 h-3 rounded-full bg-[#1c2333] overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#fbbf24] to-[#f59e0b] transition-all duration-500"
                style={{ width: `${xpProgress * 100}%` }}
              />
            </div>
          </div>
        </div>

        {/* Quick stats row */}
        <div className="grid grid-cols-4 gap-4">
          {[
            { label: "Today", value: formatDuration(todayTime), icon: Clock, color: "#00d4ff", sub: `${todaySessions.length} sessions` },
            { label: "Streak", value: `${streak} days`, icon: Flame, color: "#ef4444", sub: "Keep it going!" },
            { label: "Total Hours", value: `${Math.round(totalStudyTime / 3600)}h`, icon: TrendingUp, color: "#39ff14", sub: `${sessions.length} sessions` },
            { label: "Top Subject", value: "Data Structures", icon: Trophy, color: "#fbbf24", sub: "5.4 hours" },
          ].map((stat, i) => (
            <div key={i} className="p-4 rounded-xl bg-[#161b22] border border-white/[0.06]">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-[#8b949e]">{stat.label}</span>
                <stat.icon className="w-4 h-4" style={{ color: stat.color }} />
              </div>
              <div className="text-xl font-bold text-white">{stat.value}</div>
              <div className="text-[10px] mt-1" style={{ color: stat.color }}>{stat.sub}</div>
            </div>
          ))}
        </div>

        {/* Tab switcher */}
        <div className="flex gap-1 p-1 rounded-lg bg-[#161b22] border border-white/[0.06] w-fit">
          {(["timer", "history", "stats"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                activeTab === tab
                  ? "bg-[#00d4ff]/10 text-[#00d4ff]"
                  : "text-[#8b949e] hover:text-white"
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* Timer Tab */}
        {activeTab === "timer" && (
          <div className="grid grid-cols-5 gap-6">
            {/* Timer section */}
            <div className="col-span-3 space-y-4">
              <div className="p-8 rounded-2xl bg-[#161b22] border border-white/[0.06] text-center">
                {/* Big timer */}
                <div className="relative inline-block mb-6">
                  <div className="w-48 h-48 rounded-full border-4 border-[#1c2333] flex items-center justify-center relative">
                    <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 100 100">
                      <circle
                        cx="50" cy="50" r="46"
                        fill="none" stroke={selectedSubject.color}
                        strokeWidth="3" strokeLinecap="round"
                        strokeDasharray={`${Math.min((timerSeconds / 3600) * 289, 289)} 289`}
                        opacity={isTimerRunning ? 1 : 0.3}
                        className="transition-all duration-1000"
                      />
                    </svg>
                    <div>
                      <div className="text-4xl font-mono font-bold text-white">{formatTime(timerSeconds)}</div>
                      <div className="text-xs text-[#8b949e] mt-1">{isTimerRunning ? "Studying..." : "Ready"}</div>
                    </div>
                  </div>
                  {isTimerRunning && (
                    <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-[#39ff14] animate-pulse" />
                  )}
                </div>

                {/* Subject selector */}
                <div className="flex flex-wrap gap-2 justify-center mb-4">
                  {SUBJECTS.map((sub) => (
                    <button
                      key={sub.name}
                      onClick={() => !isTimerRunning && setSelectedSubject(sub)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                        selectedSubject.name === sub.name
                          ? "text-white border"
                          : "text-[#8b949e] border border-transparent hover:border-white/[0.06]"
                      }`}
                      style={{
                        borderColor: selectedSubject.name === sub.name ? sub.color : undefined,
                        backgroundColor: selectedSubject.name === sub.name ? `${sub.color}15` : "#1c2333",
                      }}
                    >
                      {sub.emoji} {sub.name}
                    </button>
                  ))}
                </div>

                {/* Topic input */}
                <input
                  type="text"
                  value={currentTopic}
                  onChange={(e) => setCurrentTopic(e.target.value)}
                  placeholder="What are you studying? (e.g., Chapter 5 - Linked Lists)"
                  disabled={isTimerRunning}
                  className="w-full max-w-md px-4 py-2.5 rounded-lg bg-[#0d1117] border border-white/[0.06] text-sm text-white placeholder:text-[#484f58] focus:outline-none focus:border-[#00d4ff]/30 mb-6"
                />

                {/* Controls */}
                <div className="flex items-center gap-3 justify-center">
                  {!isTimerRunning ? (
                    <button
                      onClick={() => setIsTimerRunning(true)}
                      className="flex items-center gap-2 px-8 py-3 rounded-xl text-[#0d1117] font-bold text-sm transition-all hover:scale-105"
                      style={{ backgroundColor: selectedSubject.color }}
                    >
                      <Play className="w-4 h-4" />
                      Start Session
                    </button>
                  ) : (
                    <>
                      <button
                        onClick={() => setIsTimerRunning(false)}
                        className="flex items-center gap-2 px-6 py-3 rounded-xl bg-[#fbbf24] text-[#0d1117] font-bold text-sm transition-all hover:scale-105"
                      >
                        <Pause className="w-4 h-4" />
                        Pause
                      </button>
                      <button
                        onClick={handleStopSession}
                        className="flex items-center gap-2 px-6 py-3 rounded-xl bg-[#ef4444] text-white font-bold text-sm transition-all hover:scale-105"
                      >
                        <Square className="w-4 h-4" />
                        End Session
                      </button>
                    </>
                  )}
                </div>

                {/* Mood selector */}
                <div className="mt-6 flex items-center gap-2 justify-center">
                  <span className="text-xs text-[#484f58] mr-2">Mood:</span>
                  {MOODS.map((m) => (
                    <button
                      key={m.value}
                      onClick={() => setSelectedMood(m.value)}
                      className={`p-2 rounded-lg text-lg transition-all ${
                        selectedMood === m.value ? "bg-white/[0.08] scale-110" : "opacity-50 hover:opacity-80"
                      }`}
                      title={m.label}
                    >
                      {m.emoji}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right sidebar - weekly heatmap + achievements */}
            <div className="col-span-2 space-y-4">
              {/* Weekly heatmap */}
              <div className="p-4 rounded-xl bg-[#161b22] border border-white/[0.06]">
                <h3 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[#00d4ff]" />
                  This Week
                </h3>
                <div className="space-y-2">
                  {weekDays.map((day, i) => (
                    <div key={day} className="flex items-center gap-3">
                      <span className="text-[10px] text-[#484f58] w-6 font-mono">{day}</span>
                      <div className="flex-1 h-5 rounded bg-[#0d1117] overflow-hidden">
                        <div
                          className="h-full rounded transition-all duration-700"
                          style={{
                            width: `${Math.min((heatmapData[i] / 240) * 100, 100)}%`,
                            backgroundColor: heatmapData[i] > 120 ? "#39ff14" : heatmapData[i] > 60 ? "#00d4ff" : "#484f58",
                            opacity: 0.7,
                          }}
                        />
                      </div>
                      <span className="text-[10px] text-[#8b949e] font-mono w-10 text-right">
                        {formatDuration(heatmapData[i] * 60)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Achievements */}
              <div className="p-4 rounded-xl bg-[#161b22] border border-white/[0.06]">
                <h3 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
                  <Trophy className="w-4 h-4 text-[#fbbf24]" />
                  Achievements
                </h3>
                <div className="grid grid-cols-3 gap-2">
                  {ACHIEVEMENTS.map((ach, i) => (
                    <div
                      key={i}
                      className={`p-3 rounded-lg text-center transition-all ${
                        ach.unlocked
                          ? "bg-[#0d1117] border border-white/[0.06]"
                          : "bg-[#0d1117]/50 border border-white/[0.03] opacity-40"
                      }`}
                    >
                      <ach.icon
                        className="w-5 h-5 mx-auto mb-1"
                        style={{ color: ach.unlocked ? ach.color : "#484f58" }}
                      />
                      <div className="text-[9px] font-medium text-white truncate">{ach.label}</div>
                      <div className="text-[8px] text-[#484f58]">{ach.desc}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Last studied */}
              <div className="p-4 rounded-xl bg-[#161b22] border border-white/[0.06]">
                <h3 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#a78bfa]" />
                  Pick Up Where You Left Off
                </h3>
                <div className="space-y-2">
                  {sessions.slice(0, 3).map((s) => (
                    <button
                      key={s.id}
                      onClick={() => {
                        const sub = SUBJECTS.find((su) => su.name === s.subject);
                        if (sub) setSelectedSubject(sub);
                        setCurrentTopic(s.topic);
                      }}
                      className="w-full flex items-center gap-3 p-2.5 rounded-lg bg-[#0d1117] border border-white/[0.04] hover:border-white/[0.1] transition-all text-left"
                    >
                      <div className="text-lg">
                        {SUBJECTS.find((su) => su.name === s.subject)?.emoji}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-medium text-white truncate">{s.topic}</div>
                        <div className="text-[10px] text-[#484f58]">{s.subject} · {formatDuration(s.duration)}</div>
                      </div>
                      <ChevronRight className="w-3 h-3 text-[#484f58]" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* History Tab */}
        {activeTab === "history" && (
          <div className="space-y-3">
            {sessions.map((s) => {
              const sub = SUBJECTS.find((su) => su.name === s.subject);
              const mood = MOODS.find((m) => m.value === s.mood);
              return (
                <div
                  key={s.id}
                  className="flex items-center gap-4 p-4 rounded-xl bg-[#161b22] border border-white/[0.06] hover:border-white/[0.1] transition-all"
                >
                  <div className="text-2xl">{sub?.emoji}</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-white">{s.topic}</span>
                      <span className="text-lg">{mood?.emoji}</span>
                    </div>
                    <div className="text-xs text-[#8b949e] mt-0.5">
                      {s.subject} · {new Date(s.date).toLocaleDateString("en-US", {
                        weekday: "short",
                        month: "short",
                        day: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </div>
                    {s.notes && <div className="text-xs text-[#484f58] mt-1">{s.notes}</div>}
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-bold font-mono" style={{ color: sub?.color }}>{formatDuration(s.duration)}</div>
                    <div className="text-[10px] text-[#484f58]">+{Math.round(s.duration / 60)} XP</div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Stats Tab */}
        {activeTab === "stats" && (
          <div className="grid grid-cols-2 gap-6">
            {/* Subject breakdown */}
            <div className="p-5 rounded-xl bg-[#161b22] border border-white/[0.06]">
              <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-[#00d4ff]" />
                Subject Breakdown
              </h3>
              <div className="space-y-3">
                {subjectStats.sort((a, b) => b.totalMinutes - a.totalMinutes).map((stat) => {
                  const maxMin = Math.max(...subjectStats.map((s) => s.totalMinutes));
                  return (
                    <div key={stat.subject} className="space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-[#e6edf3]">
                          {SUBJECTS.find((s) => s.name === stat.subject)?.emoji} {stat.subject}
                        </span>
                        <span className="text-xs font-mono" style={{ color: stat.color }}>
                          {formatDuration(stat.totalMinutes * 60)}
                        </span>
                      </div>
                      <div className="h-2 rounded-full bg-[#0d1117] overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-700"
                          style={{
                            width: `${(stat.totalMinutes / maxMin) * 100}%`,
                            backgroundColor: stat.color,
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Study goals */}
            <div className="p-5 rounded-xl bg-[#161b22] border border-white/[0.06]">
              <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
                <Target className="w-4 h-4 text-[#39ff14]" />
                Daily Goals
              </h3>
              <div className="space-y-4">
                {[
                  { label: "Study 2 hours", current: todayTime / 60, target: 120, color: "#00d4ff" },
                  { label: "3 subjects", current: new Set(todaySessions.map((s) => s.subject)).size, target: 3, color: "#39ff14" },
                  { label: "Complete 1 chapter", current: 1, target: 1, color: "#fbbf24" },
                ].map((goal, i) => {
                  const progress = Math.min(goal.current / goal.target, 1);
                  return (
                    <div key={i} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-[#e6edf3]">{goal.label}</span>
                        <span className="text-xs font-mono" style={{ color: progress >= 1 ? "#39ff14" : "#8b949e" }}>
                          {progress >= 1 ? "Done!" : `${Math.round(progress * 100)}%`}
                        </span>
                      </div>
                      <div className="h-2.5 rounded-full bg-[#0d1117] overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-700"
                          style={{ width: `${progress * 100}%`, backgroundColor: goal.color }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Study tip */}
              <div className="mt-6 p-3 rounded-lg bg-[#00d4ff]/5 border border-[#00d4ff]/10">
                <div className="text-xs font-medium text-[#00d4ff] mb-1">💡 Study Tip</div>
                <div className="text-[11px] text-[#8b949e]">
                  You study best between 2-4 PM based on your session data. Try scheduling harder topics during that window!
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
