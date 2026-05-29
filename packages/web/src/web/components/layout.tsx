import { Link, useLocation } from "wouter";
import {
  LayoutDashboard,
  Code2,
  Calendar,
  ClipboardList,
  Users,
  PartyPopper,
  Wallet,
  FileText,
  Bot,
  Briefcase,
  Heart,
  ShoppingBag,
  ChevronLeft,
  ChevronRight,
  Terminal,
  BookOpen,
  Puzzle,
  Flame,
} from "lucide-react";
import { useState } from "react";

const navItems = [
  { path: "/", label: "Dashboard", icon: LayoutDashboard },
  { path: "/code", label: "Code", icon: Code2 },
  { path: "/study-tracker", label: "Study Tracker", icon: BookOpen },
  { path: "/extensions", label: "Extensions", icon: Puzzle },
  { path: "/ai-helper", label: "AI Assistant", icon: Bot },
  { divider: true, label: "Student Life" },
  { path: "/schedule", label: "Schedule", icon: Calendar },
  { path: "/assignments", label: "Assignments", icon: ClipboardList },
  { path: "/notes", label: "Notes", icon: FileText },
  { path: "/study-groups", label: "Study Groups", icon: Users },
  { divider: true, label: "More" },
  { path: "/events", label: "Events", icon: PartyPopper },
  { path: "/budget", label: "Budget", icon: Wallet },
  { path: "/jobs", label: "Jobs", icon: Briefcase },
  { path: "/wellbeing", label: "Wellbeing", icon: Heart },
  { path: "/marketplace", label: "Marketplace", icon: ShoppingBag },
];

export function Layout({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const [location] = useLocation();

  return (
    <div className="flex h-screen overflow-hidden bg-[#0d1117]">
      {/* Sidebar */}
      <aside
        className={`flex flex-col border-r border-white/[0.06] bg-[#161b22] transition-all duration-200 ${
          collapsed ? "w-[64px]" : "w-[240px]"
        }`}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 px-4 h-14 border-b border-white/[0.06]">
          <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-[#00d4ff]/10">
            <Terminal className="w-4 h-4 text-[#00d4ff]" />
          </div>
          {!collapsed && (
            <span className="font-mono font-semibold text-sm text-white tracking-tight">
              Anything IDE
            </span>
          )}
        </div>

        {/* Streak badge */}
        {!collapsed && (
          <div className="mx-3 mt-3 p-2.5 rounded-lg bg-gradient-to-r from-[#ef4444]/10 to-[#fbbf24]/10 border border-[#ef4444]/10">
            <div className="flex items-center gap-2">
              <Flame className="w-4 h-4 text-[#ef4444]" />
              <span className="text-xs font-bold text-[#ef4444]">7 day streak!</span>
            </div>
            <div className="flex gap-1 mt-1.5">
              {[1,2,3,4,5,6,7].map((d) => (
                <div key={d} className="w-3 h-3 rounded-sm bg-[#ef4444]/60" />
              ))}
            </div>
          </div>
        )}

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-0.5">
          {navItems.map((item, idx) => {
            if ('divider' in item && item.divider) {
              if (collapsed) return <div key={idx} className="my-2 mx-2 h-px bg-white/[0.06]" />;
              return (
                <div key={idx} className="pt-4 pb-1 px-3">
                  <span className="text-[10px] font-semibold text-[#484f58] uppercase tracking-wider">{item.label}</span>
                </div>
              );
            }
            if (!item.path) return null;
            const isActive = location === item.path;
            const Icon = item.icon!;
            const isHighlight = ["/code", "/study-tracker", "/extensions", "/ai-helper"].includes(item.path);
            return (
              <Link key={item.path} to={item.path}>
                <div
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer transition-all duration-150 group ${
                    isActive
                      ? "bg-[#00d4ff]/10 text-[#00d4ff]"
                      : "text-[#8b949e] hover:bg-white/[0.04] hover:text-[#e6edf3]"
                  }`}
                >
                  <Icon
                    className={`w-[18px] h-[18px] flex-shrink-0 ${
                      isActive ? "text-[#00d4ff]" : "text-[#484f58] group-hover:text-[#8b949e]"
                    }`}
                  />
                  {!collapsed && (
                    <span className={`text-[13px] font-medium truncate ${isHighlight && !isActive ? "text-[#e6edf3]" : ""}`}>
                      {item.label}
                    </span>
                  )}
                  {!collapsed && item.path === "/extensions" && (
                    <span className="ml-auto px-1.5 py-0.5 rounded text-[9px] bg-[#a78bfa]/10 text-[#a78bfa]">New</span>
                  )}
                  {!collapsed && item.path === "/study-tracker" && (
                    <span className="ml-auto px-1.5 py-0.5 rounded text-[9px] bg-[#39ff14]/10 text-[#39ff14]">Live</span>
                  )}
                </div>
              </Link>
            );
          })}
        </nav>

        {/* Collapse button */}
        <div className="border-t border-white/[0.06] p-2">
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="w-full flex items-center justify-center gap-2 py-2 rounded-lg text-[#484f58] hover:bg-white/[0.04] hover:text-[#8b949e] transition-colors"
          >
            {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
            {!collapsed && <span className="text-xs">Collapse</span>}
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 overflow-hidden">{children}</main>
    </div>
  );
}
