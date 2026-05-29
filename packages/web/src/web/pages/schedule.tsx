import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "../lib/api";
import { Plus, X, Clock } from "lucide-react";

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const HOURS = Array.from({ length: 14 }, (_, i) => `${(i + 7).toString().padStart(2, "0")}:00`);
const COLORS = ["#00d4ff", "#39ff14", "#fbbf24", "#a78bfa", "#f472b6", "#fb923c", "#34d399"];

export default function SchedulePage() {
  const queryClient = useQueryClient();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: "", day: "Monday", startTime: "09:00", endTime: "10:00", location: "", color: "#00d4ff" });

  const schedules = useQuery({
    queryKey: ["schedules"],
    queryFn: async () => (await api.schedules.$get()).json(),
  });

  const create = useMutation({
    mutationFn: async (data: any) => (await api.schedules.$post({ json: data })).json(),
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ["schedules"] }); setShowForm(false); setForm({ title: "", day: "Monday", startTime: "09:00", endTime: "10:00", location: "", color: "#00d4ff" }); },
  });

  const remove = useMutation({
    mutationFn: async (id: number) => (await api.schedules[":id"].$delete({ param: { id: String(id) } })).json(),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["schedules"] }),
  });

  const getScheduleForSlot = (day: string, hour: string) => {
    return schedules.data?.schedules?.filter(
      (s: any) => s.day === day && s.startTime <= hour && s.endTime > hour
    ) ?? [];
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-white">Class Schedule</h1>
          <p className="text-sm text-[#8b949e]">Plan your weekly classes</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#00d4ff] text-[#0d1117] text-sm font-medium hover:bg-[#22d3ee] transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add Class
        </button>
      </div>

      {/* Add form */}
      {showForm && (
        <div className="rounded-xl bg-[#1c2333] border border-white/[0.06] p-5 animate-fade-in">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            <input placeholder="Class name" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="bg-[#0d1117] border border-white/[0.08] rounded-lg px-3 py-2 text-sm text-white placeholder:text-[#484f58] focus:border-[#00d4ff] focus:outline-none" />
            <select value={form.day} onChange={(e) => setForm({ ...form, day: e.target.value })} className="bg-[#0d1117] border border-white/[0.08] rounded-lg px-3 py-2 text-sm text-white focus:border-[#00d4ff] focus:outline-none">
              {DAYS.map((d) => <option key={d} value={d}>{d}</option>)}
            </select>
            <input placeholder="Location" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} className="bg-[#0d1117] border border-white/[0.08] rounded-lg px-3 py-2 text-sm text-white placeholder:text-[#484f58] focus:border-[#00d4ff] focus:outline-none" />
            <div className="flex gap-2">
              <input type="time" value={form.startTime} onChange={(e) => setForm({ ...form, startTime: e.target.value })} className="flex-1 bg-[#0d1117] border border-white/[0.08] rounded-lg px-3 py-2 text-sm text-white focus:border-[#00d4ff] focus:outline-none" />
              <input type="time" value={form.endTime} onChange={(e) => setForm({ ...form, endTime: e.target.value })} className="flex-1 bg-[#0d1117] border border-white/[0.08] rounded-lg px-3 py-2 text-sm text-white focus:border-[#00d4ff] focus:outline-none" />
            </div>
            <div className="flex items-center gap-2">
              {COLORS.map((c) => (
                <button key={c} onClick={() => setForm({ ...form, color: c })} className={`w-6 h-6 rounded-full transition-transform ${form.color === c ? "scale-125 ring-2 ring-white/30" : ""}`} style={{ backgroundColor: c }} />
              ))}
            </div>
            <button onClick={() => create.mutate(form)} disabled={!form.title || create.isPending} className="px-4 py-2 rounded-lg bg-[#00d4ff] text-[#0d1117] text-sm font-medium hover:bg-[#22d3ee] disabled:opacity-50 transition-colors">
              {create.isPending ? "Adding..." : "Add"}
            </button>
          </div>
        </div>
      )}

      {/* Schedule grid */}
      <div className="rounded-xl bg-[#1c2333] border border-white/[0.06] overflow-x-auto">
        {schedules.isLoading ? (
          <div className="flex items-center justify-center py-16">
            <div className="w-6 h-6 border-2 border-[#00d4ff] border-t-transparent rounded-full animate-spin" />
          </div>
        ) : (
          <div className="min-w-[800px]">
            {/* Header */}
            <div className="grid grid-cols-7 border-b border-white/[0.06]">
              <div className="p-3 text-xs text-[#484f58] font-mono flex items-center gap-1">
                <Clock className="w-3 h-3" />
                Time
              </div>
              {DAYS.map((d) => (
                <div key={d} className="p-3 text-xs font-medium text-[#8b949e] text-center">{d}</div>
              ))}
            </div>
            {/* Time slots */}
            {HOURS.map((hour) => (
              <div key={hour} className="grid grid-cols-7 border-b border-white/[0.04]">
                <div className="p-2 text-[11px] text-[#484f58] font-mono">{hour}</div>
                {DAYS.map((day) => {
                  const items = getScheduleForSlot(day, hour);
                  return (
                    <div key={`${day}-${hour}`} className="p-1 min-h-[40px] border-l border-white/[0.04]">
                      {items.map((item: any) =>
                        item.startTime === hour ? (
                          <div
                            key={item.id}
                            className="p-1.5 rounded-md text-[11px] font-medium relative group cursor-default"
                            style={{ backgroundColor: `${item.color}20`, color: item.color, borderLeft: `2px solid ${item.color}` }}
                          >
                            <div className="truncate">{item.title}</div>
                            {item.location && <div className="text-[10px] opacity-70 truncate">{item.location}</div>}
                            <button
                              onClick={() => remove.mutate(item.id)}
                              className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#1c2333] border border-white/10 items-center justify-center hidden group-hover:flex"
                            >
                              <X className="w-2.5 h-2.5 text-[#8b949e]" />
                            </button>
                          </div>
                        ) : null
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
