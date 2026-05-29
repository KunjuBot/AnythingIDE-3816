import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "../lib/api";
import { Plus, X, MapPin, Calendar, Filter } from "lucide-react";

const CATEGORIES = [
  { id: "all", label: "All", color: "#8b949e" },
  { id: "academic", label: "Academic", color: "#00d4ff" },
  { id: "social", label: "Social", color: "#f472b6" },
  { id: "sports", label: "Sports", color: "#39ff14" },
  { id: "cultural", label: "Cultural", color: "#a78bfa" },
  { id: "career", label: "Career", color: "#fbbf24" },
  { id: "general", label: "General", color: "#8b949e" },
];

export default function EventsPage() {
  const queryClient = useQueryClient();
  const [showForm, setShowForm] = useState(false);
  const [filter, setFilter] = useState("all");
  const [form, setForm] = useState({ title: "", description: "", date: "", time: "", location: "", category: "general" });

  const events = useQuery({
    queryKey: ["events"],
    queryFn: async () => (await api.events.$get()).json(),
  });

  const create = useMutation({
    mutationFn: async (data: any) => (await api.events.$post({ json: data })).json(),
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ["events"] }); setShowForm(false); setForm({ title: "", description: "", date: "", time: "", location: "", category: "general" }); },
  });

  const remove = useMutation({
    mutationFn: async (id: number) => (await api.events[":id"].$delete({ param: { id: String(id) } })).json(),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["events"] }),
  });

  const filtered = filter === "all"
    ? events.data?.events
    : events.data?.events?.filter((e: any) => e.category === filter);

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-white">Campus Events</h1>
          <p className="text-sm text-[#8b949e]">What's happening on campus</p>
        </div>
        <button onClick={() => setShowForm(!showForm)} className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#00d4ff] text-[#0d1117] text-sm font-medium hover:bg-[#22d3ee] transition-colors">
          <Plus className="w-4 h-4" />
          Add Event
        </button>
      </div>

      {showForm && (
        <div className="rounded-xl bg-[#1c2333] border border-white/[0.06] p-5 animate-fade-in">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <input placeholder="Event title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="bg-[#0d1117] border border-white/[0.08] rounded-lg px-3 py-2 text-sm text-white placeholder:text-[#484f58] focus:border-[#00d4ff] focus:outline-none" />
            <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className="bg-[#0d1117] border border-white/[0.08] rounded-lg px-3 py-2 text-sm text-white focus:border-[#00d4ff] focus:outline-none" />
            <input type="time" value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} className="bg-[#0d1117] border border-white/[0.08] rounded-lg px-3 py-2 text-sm text-white focus:border-[#00d4ff] focus:outline-none" />
            <input placeholder="Location" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} className="bg-[#0d1117] border border-white/[0.08] rounded-lg px-3 py-2 text-sm text-white placeholder:text-[#484f58] focus:border-[#00d4ff] focus:outline-none" />
            <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="bg-[#0d1117] border border-white/[0.08] rounded-lg px-3 py-2 text-sm text-white focus:border-[#00d4ff] focus:outline-none">
              {CATEGORIES.filter((c) => c.id !== "all").map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
            </select>
            <button onClick={() => create.mutate(form)} disabled={!form.title || !form.date || create.isPending} className="px-4 py-2 rounded-lg bg-[#00d4ff] text-[#0d1117] text-sm font-medium hover:bg-[#22d3ee] disabled:opacity-50 transition-colors">
              {create.isPending ? "Adding..." : "Add"}
            </button>
            <textarea placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={2} className="md:col-span-3 bg-[#0d1117] border border-white/[0.08] rounded-lg px-3 py-2 text-sm text-white placeholder:text-[#484f58] focus:border-[#00d4ff] focus:outline-none resize-none" />
          </div>
        </div>
      )}

      {/* Filter */}
      <div className="flex items-center gap-2 flex-wrap">
        <Filter className="w-4 h-4 text-[#484f58]" />
        {CATEGORIES.map((c) => (
          <button
            key={c.id}
            onClick={() => setFilter(c.id)}
            className={`text-xs px-3 py-1.5 rounded-full transition-colors ${
              filter === c.id
                ? "text-[#0d1117] font-medium"
                : "bg-white/[0.04] text-[#8b949e] hover:bg-white/[0.08]"
            }`}
            style={filter === c.id ? { backgroundColor: c.color } : {}}
          >
            {c.label}
          </button>
        ))}
      </div>

      {events.isLoading ? (
        <div className="flex items-center justify-center py-16">
          <div className="w-6 h-6 border-2 border-[#00d4ff] border-t-transparent rounded-full animate-spin" />
        </div>
      ) : filtered?.length === 0 ? (
        <div className="text-center py-16">
          <Calendar className="w-12 h-12 text-[#484f58] mx-auto mb-3" />
          <p className="text-[#8b949e]">No events found</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered?.map((e: any) => {
            const cat = CATEGORIES.find((c) => c.id === e.category) ?? CATEGORIES[6];
            return (
              <div key={e.id} className="flex items-start gap-4 p-4 rounded-xl bg-[#1c2333] border border-white/[0.06] hover:border-white/[0.12] transition-all group">
                <div className="flex flex-col items-center min-w-[48px] py-1">
                  <span className="text-[10px] text-[#8b949e] uppercase">
                    {e.date ? new Date(e.date).toLocaleDateString("en", { month: "short" }) : "TBD"}
                  </span>
                  <span className="text-lg font-mono font-semibold text-white">
                    {e.date ? new Date(e.date).getDate() : "--"}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-sm font-medium text-white truncate">{e.title}</h3>
                    <span className="text-[10px] px-1.5 py-0.5 rounded-full shrink-0" style={{ backgroundColor: `${cat.color}20`, color: cat.color }}>
                      {cat.label}
                    </span>
                  </div>
                  {e.description && <p className="text-xs text-[#8b949e] mb-1">{e.description}</p>}
                  <div className="flex items-center gap-3 text-[11px] text-[#484f58]">
                    {e.time && <span>{e.time}</span>}
                    {e.location && (
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {e.location}
                      </span>
                    )}
                  </div>
                </div>
                <button onClick={() => remove.mutate(e.id)} className="opacity-0 group-hover:opacity-100 transition-opacity mt-1">
                  <X className="w-4 h-4 text-[#484f58] hover:text-red-400" />
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
