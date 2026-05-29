import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "../lib/api";
import { Plus, X, Heart, Check, Flame } from "lucide-react";

const MOODS = [
  { emoji: "😊", label: "Great" },
  { emoji: "🙂", label: "Good" },
  { emoji: "😐", label: "Okay" },
  { emoji: "😔", label: "Low" },
  { emoji: "😫", label: "Stressed" },
];

const HABIT_COLORS = ["#00d4ff", "#39ff14", "#fbbf24", "#a78bfa", "#f472b6", "#fb923c"];

export default function WellbeingPage() {
  const queryClient = useQueryClient();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: "", color: "#00d4ff" });
  const [mood, setMood] = useState<string | null>(null);
  const today = new Date().toISOString().split("T")[0];

  const habits = useQuery({
    queryKey: ["habits"],
    queryFn: async () => (await api.habits.$get()).json(),
  });

  const logs = useQuery({
    queryKey: ["habit-logs", today],
    queryFn: async () => (await api.habits.logs.$get({ query: { date: today } })).json(),
  });

  const create = useMutation({
    mutationFn: async (data: any) => (await api.habits.$post({ json: data })).json(),
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ["habits"] }); setShowForm(false); setForm({ name: "", color: "#00d4ff" }); },
  });

  const toggleLog = useMutation({
    mutationFn: async (data: any) => (await api.habits.logs.$post({ json: data })).json(),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["habit-logs"] }),
  });

  const remove = useMutation({
    mutationFn: async (id: number) => (await api.habits[":id"].$delete({ param: { id: String(id) } })).json(),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["habits"] }),
  });

  const isCompleted = (habitId: number) =>
    logs.data?.logs?.some((l: any) => l.habitId === habitId && l.completed);

  const completedCount = habits.data?.habits?.filter((h: any) => isCompleted(h.id)).length ?? 0;
  const totalHabits = habits.data?.habits?.length ?? 0;

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-white">Wellbeing</h1>
        <p className="text-sm text-[#8b949e]">Track habits & take care of yourself</p>
      </div>

      {/* Mood check-in */}
      <div className="rounded-xl bg-[#1c2333] border border-white/[0.06] p-5">
        <h2 className="text-sm font-semibold text-white mb-3">How are you feeling today?</h2>
        <div className="flex gap-3">
          {MOODS.map((m) => (
            <button
              key={m.label}
              onClick={() => setMood(m.label)}
              className={`flex flex-col items-center gap-1 p-3 rounded-xl transition-all ${
                mood === m.label
                  ? "bg-[#00d4ff]/10 border border-[#00d4ff]/30 scale-105"
                  : "bg-white/[0.02] border border-white/[0.06] hover:bg-white/[0.04]"
              }`}
            >
              <span className="text-2xl">{m.emoji}</span>
              <span className="text-[10px] text-[#8b949e]">{m.label}</span>
            </button>
          ))}
        </div>
        {mood && (
          <p className="text-xs text-[#39ff14] mt-3 animate-fade-in">
            Feeling {mood.toLowerCase()} today. Remember: you're doing great!
          </p>
        )}
      </div>

      {/* Habits */}
      <div className="rounded-xl bg-[#1c2333] border border-white/[0.06] p-5">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <h2 className="text-sm font-semibold text-white">Daily Habits</h2>
            {totalHabits > 0 && (
              <div className="flex items-center gap-1.5">
                <Flame className="w-3.5 h-3.5 text-[#fbbf24]" />
                <span className="text-xs text-[#8b949e]">
                  {completedCount}/{totalHabits} done
                </span>
              </div>
            )}
          </div>
          <button onClick={() => setShowForm(!showForm)} className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/[0.04] text-xs text-[#8b949e] hover:bg-white/[0.08] transition-colors">
            <Plus className="w-3.5 h-3.5" />
            Add
          </button>
        </div>

        {showForm && (
          <div className="flex items-center gap-2 mb-4 p-3 rounded-lg bg-[#0d1117] border border-white/[0.08] animate-fade-in">
            <input
              placeholder="Habit name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              onKeyDown={(e) => { if (e.key === "Enter" && form.name) create.mutate(form); }}
              className="flex-1 bg-transparent text-sm text-white placeholder:text-[#484f58] focus:outline-none"
            />
            <div className="flex gap-1">
              {HABIT_COLORS.map((c) => (
                <button
                  key={c}
                  onClick={() => setForm({ ...form, color: c })}
                  className={`w-5 h-5 rounded-full transition-transform ${form.color === c ? "scale-125 ring-2 ring-white/20" : ""}`}
                  style={{ backgroundColor: c }}
                />
              ))}
            </div>
            <button
              onClick={() => create.mutate(form)}
              disabled={!form.name || create.isPending}
              className="px-3 py-1 rounded-lg bg-[#00d4ff] text-[#0d1117] text-xs font-medium hover:bg-[#22d3ee] disabled:opacity-50 transition-colors"
            >
              Add
            </button>
          </div>
        )}

        {/* Progress bar */}
        {totalHabits > 0 && (
          <div className="mb-4">
            <div className="h-2 rounded-full bg-white/[0.06] overflow-hidden">
              <div
                className="h-full rounded-full bg-[#39ff14] transition-all duration-500"
                style={{ width: `${totalHabits > 0 ? (completedCount / totalHabits) * 100 : 0}%` }}
              />
            </div>
          </div>
        )}

        {habits.isLoading ? (
          <div className="flex items-center justify-center py-8">
            <div className="w-5 h-5 border-2 border-[#00d4ff] border-t-transparent rounded-full animate-spin" />
          </div>
        ) : totalHabits === 0 ? (
          <div className="text-center py-8">
            <Heart className="w-10 h-10 text-[#484f58] mx-auto mb-2" />
            <p className="text-[#8b949e] text-sm">Add habits to start tracking</p>
          </div>
        ) : (
          <div className="space-y-2">
            {habits.data?.habits?.map((h: any) => {
              const done = isCompleted(h.id);
              return (
                <div
                  key={h.id}
                  className="flex items-center gap-3 p-3 rounded-lg bg-[#0d1117] border border-white/[0.04] group"
                >
                  <button
                    onClick={() =>
                      toggleLog.mutate({ habitId: h.id, date: today, completed: !done })
                    }
                    className={`w-6 h-6 rounded-md flex items-center justify-center transition-all ${
                      done
                        ? "border-0"
                        : "border-2 border-white/10 hover:border-white/20"
                    }`}
                    style={done ? { backgroundColor: h.color || "#00d4ff" } : {}}
                  >
                    {done && <Check className="w-3.5 h-3.5 text-[#0d1117]" />}
                  </button>
                  <span
                    className={`text-sm flex-1 transition-colors ${
                      done ? "text-[#484f58] line-through" : "text-[#e6edf3]"
                    }`}
                  >
                    {h.name}
                  </span>
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: h.color || "#00d4ff" }}
                  />
                  <button
                    onClick={() => remove.mutate(h.id)}
                    className="opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <X className="w-3.5 h-3.5 text-[#484f58] hover:text-red-400" />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Wellbeing tips */}
      <div className="rounded-xl bg-[#1c2333] border border-white/[0.06] p-5">
        <h2 className="text-sm font-semibold text-white mb-3">Quick Wellbeing Tips</h2>
        <div className="grid grid-cols-2 gap-2">
          {[
            { emoji: "💧", tip: "Drink 8 glasses of water" },
            { emoji: "😴", tip: "Get 7-8 hours of sleep" },
            { emoji: "🚶", tip: "Take a 10-min walk" },
            { emoji: "🧘", tip: "5 minutes of deep breathing" },
          ].map((t) => (
            <div key={t.tip} className="flex items-center gap-2 p-2 rounded-lg bg-[#0d1117] border border-white/[0.04]">
              <span>{t.emoji}</span>
              <span className="text-xs text-[#8b949e]">{t.tip}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
