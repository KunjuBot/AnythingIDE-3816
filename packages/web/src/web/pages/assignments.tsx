import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "../lib/api";
import { Plus, X, GripVertical, AlertCircle } from "lucide-react";

const COLUMNS = [
  { id: "todo", label: "To Do", color: "#8b949e" },
  { id: "in_progress", label: "In Progress", color: "#fbbf24" },
  { id: "done", label: "Done", color: "#39ff14" },
];

export default function AssignmentsPage() {
  const queryClient = useQueryClient();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: "", description: "", dueDate: "", priority: "medium", subject: "" });

  const assignments = useQuery({
    queryKey: ["assignments"],
    queryFn: async () => (await api.assignments.$get()).json(),
  });

  const create = useMutation({
    mutationFn: async (data: any) => (await api.assignments.$post({ json: data })).json(),
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ["assignments"] }); setShowForm(false); setForm({ title: "", description: "", dueDate: "", priority: "medium", subject: "" }); },
  });

  const update = useMutation({
    mutationFn: async ({ id, ...data }: any) => (await api.assignments[":id"].$patch({ param: { id: String(id) }, json: data })).json(),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["assignments"] }),
  });

  const remove = useMutation({
    mutationFn: async (id: number) => (await api.assignments[":id"].$delete({ param: { id: String(id) } })).json(),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["assignments"] }),
  });

  const getByStatus = (status: string) =>
    assignments.data?.assignments?.filter((a: any) => a.status === status) ?? [];

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-white">Assignments</h1>
          <p className="text-sm text-[#8b949e]">Track your coursework</p>
        </div>
        <button onClick={() => setShowForm(!showForm)} className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#00d4ff] text-[#0d1117] text-sm font-medium hover:bg-[#22d3ee] transition-colors">
          <Plus className="w-4 h-4" />
          Add Assignment
        </button>
      </div>

      {showForm && (
        <div className="rounded-xl bg-[#1c2333] border border-white/[0.06] p-5 animate-fade-in">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <input placeholder="Assignment title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="bg-[#0d1117] border border-white/[0.08] rounded-lg px-3 py-2 text-sm text-white placeholder:text-[#484f58] focus:border-[#00d4ff] focus:outline-none" />
            <input placeholder="Subject" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} className="bg-[#0d1117] border border-white/[0.08] rounded-lg px-3 py-2 text-sm text-white placeholder:text-[#484f58] focus:border-[#00d4ff] focus:outline-none" />
            <input type="date" value={form.dueDate} onChange={(e) => setForm({ ...form, dueDate: e.target.value })} className="bg-[#0d1117] border border-white/[0.08] rounded-lg px-3 py-2 text-sm text-white focus:border-[#00d4ff] focus:outline-none" />
            <textarea placeholder="Description (optional)" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={2} className="md:col-span-2 bg-[#0d1117] border border-white/[0.08] rounded-lg px-3 py-2 text-sm text-white placeholder:text-[#484f58] focus:border-[#00d4ff] focus:outline-none resize-none" />
            <div className="flex items-center gap-3">
              <select value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value })} className="flex-1 bg-[#0d1117] border border-white/[0.08] rounded-lg px-3 py-2 text-sm text-white focus:border-[#00d4ff] focus:outline-none">
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
              <button onClick={() => create.mutate(form)} disabled={!form.title || create.isPending} className="px-4 py-2 rounded-lg bg-[#00d4ff] text-[#0d1117] text-sm font-medium hover:bg-[#22d3ee] disabled:opacity-50 transition-colors whitespace-nowrap">
                {create.isPending ? "Adding..." : "Add"}
              </button>
            </div>
          </div>
        </div>
      )}

      {assignments.isLoading ? (
        <div className="flex items-center justify-center py-16">
          <div className="w-6 h-6 border-2 border-[#00d4ff] border-t-transparent rounded-full animate-spin" />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {COLUMNS.map((col) => (
            <div key={col.id} className="rounded-xl bg-[#161b22] border border-white/[0.06] p-4">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: col.color }} />
                <h3 className="text-sm font-medium text-[#e6edf3]">{col.label}</h3>
                <span className="text-xs text-[#484f58] ml-auto font-mono">{getByStatus(col.id).length}</span>
              </div>
              <div className="space-y-2">
                {getByStatus(col.id).map((a: any) => (
                  <div key={a.id} className="p-3 rounded-lg bg-[#1c2333] border border-white/[0.06] group hover:border-white/[0.12] transition-colors">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <GripVertical className="w-3 h-3 text-[#484f58] opacity-0 group-hover:opacity-100 transition-opacity" />
                        <span className="text-sm text-[#e6edf3]">{a.title}</span>
                      </div>
                      <button onClick={() => remove.mutate(a.id)} className="opacity-0 group-hover:opacity-100 transition-opacity">
                        <X className="w-3.5 h-3.5 text-[#484f58] hover:text-red-400" />
                      </button>
                    </div>
                    {a.description && <p className="text-xs text-[#484f58] mb-2 ml-5">{a.description}</p>}
                    <div className="flex items-center gap-2 ml-5 flex-wrap">
                      {a.subject && <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#00d4ff]/10 text-[#00d4ff]">{a.subject}</span>}
                      {a.priority === "high" && (
                        <span className="flex items-center gap-0.5 text-[10px] px-1.5 py-0.5 rounded bg-red-500/10 text-red-400">
                          <AlertCircle className="w-2.5 h-2.5" /> High
                        </span>
                      )}
                      {a.dueDate && <span className="text-[10px] text-[#484f58]">{a.dueDate}</span>}
                    </div>
                    {/* Status change */}
                    <div className="flex gap-1 mt-2 ml-5">
                      {COLUMNS.filter((c) => c.id !== a.status).map((c) => (
                        <button
                          key={c.id}
                          onClick={() => update.mutate({ id: a.id, status: c.id })}
                          className="text-[10px] px-2 py-0.5 rounded bg-white/[0.04] text-[#8b949e] hover:bg-white/[0.08] transition-colors"
                        >
                          {c.label}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
                {getByStatus(col.id).length === 0 && (
                  <p className="text-xs text-[#484f58] text-center py-6">No items</p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
