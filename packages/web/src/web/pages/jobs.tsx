import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "../lib/api";
import { Plus, X, ExternalLink, Briefcase } from "lucide-react";

const STATUSES = [
  { id: "bookmarked", label: "Bookmarked", color: "#8b949e" },
  { id: "applied", label: "Applied", color: "#00d4ff" },
  { id: "interview", label: "Interview", color: "#fbbf24" },
  { id: "offer", label: "Offer", color: "#39ff14" },
  { id: "rejected", label: "Rejected", color: "#ef4444" },
];

export default function JobsPage() {
  const queryClient = useQueryClient();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ company: "", role: "", status: "bookmarked", url: "", salary: "", location: "", notes: "", appliedDate: "" });

  const jobs = useQuery({
    queryKey: ["jobs"],
    queryFn: async () => (await api.jobs.$get()).json(),
  });

  const create = useMutation({
    mutationFn: async (data: any) => (await api.jobs.$post({ json: data })).json(),
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ["jobs"] }); setShowForm(false); setForm({ company: "", role: "", status: "bookmarked", url: "", salary: "", location: "", notes: "", appliedDate: "" }); },
  });

  const update = useMutation({
    mutationFn: async ({ id, ...data }: any) => (await api.jobs[":id"].$patch({ param: { id: String(id) }, json: data })).json(),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["jobs"] }),
  });

  const remove = useMutation({
    mutationFn: async (id: number) => (await api.jobs[":id"].$delete({ param: { id: String(id) } })).json(),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["jobs"] }),
  });

  const getByStatus = (status: string) =>
    jobs.data?.jobs?.filter((j: any) => j.status === status) ?? [];

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-white">Job Tracker</h1>
          <p className="text-sm text-[#8b949e]">Track internships & job applications</p>
        </div>
        <button onClick={() => setShowForm(!showForm)} className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#00d4ff] text-[#0d1117] text-sm font-medium hover:bg-[#22d3ee] transition-colors">
          <Plus className="w-4 h-4" />
          Add Job
        </button>
      </div>

      {showForm && (
        <div className="rounded-xl bg-[#1c2333] border border-white/[0.06] p-5 animate-fade-in">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <input placeholder="Company" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} className="bg-[#0d1117] border border-white/[0.08] rounded-lg px-3 py-2 text-sm text-white placeholder:text-[#484f58] focus:border-[#00d4ff] focus:outline-none" />
            <input placeholder="Role / Position" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} className="bg-[#0d1117] border border-white/[0.08] rounded-lg px-3 py-2 text-sm text-white placeholder:text-[#484f58] focus:border-[#00d4ff] focus:outline-none" />
            <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} className="bg-[#0d1117] border border-white/[0.08] rounded-lg px-3 py-2 text-sm text-white focus:border-[#00d4ff] focus:outline-none">
              {STATUSES.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
            </select>
            <input placeholder="Job URL" value={form.url} onChange={(e) => setForm({ ...form, url: e.target.value })} className="bg-[#0d1117] border border-white/[0.08] rounded-lg px-3 py-2 text-sm text-white placeholder:text-[#484f58] focus:border-[#00d4ff] focus:outline-none" />
            <input placeholder="Salary range" value={form.salary} onChange={(e) => setForm({ ...form, salary: e.target.value })} className="bg-[#0d1117] border border-white/[0.08] rounded-lg px-3 py-2 text-sm text-white placeholder:text-[#484f58] focus:border-[#00d4ff] focus:outline-none" />
            <input placeholder="Location" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} className="bg-[#0d1117] border border-white/[0.08] rounded-lg px-3 py-2 text-sm text-white placeholder:text-[#484f58] focus:border-[#00d4ff] focus:outline-none" />
            <textarea placeholder="Notes" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} rows={2} className="md:col-span-2 bg-[#0d1117] border border-white/[0.08] rounded-lg px-3 py-2 text-sm text-white placeholder:text-[#484f58] focus:border-[#00d4ff] focus:outline-none resize-none" />
            <button onClick={() => create.mutate(form)} disabled={!form.company || !form.role || create.isPending} className="px-4 py-2 rounded-lg bg-[#00d4ff] text-[#0d1117] text-sm font-medium hover:bg-[#22d3ee] disabled:opacity-50 transition-colors">
              {create.isPending ? "Adding..." : "Add"}
            </button>
          </div>
        </div>
      )}

      {jobs.isLoading ? (
        <div className="flex items-center justify-center py-16">
          <div className="w-6 h-6 border-2 border-[#00d4ff] border-t-transparent rounded-full animate-spin" />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
          {STATUSES.map((st) => (
            <div key={st.id} className="rounded-xl bg-[#161b22] border border-white/[0.06] p-3">
              <div className="flex items-center gap-2 mb-3 px-1">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: st.color }} />
                <span className="text-xs font-medium text-[#8b949e]">{st.label}</span>
                <span className="text-[10px] text-[#484f58] ml-auto font-mono">{getByStatus(st.id).length}</span>
              </div>
              <div className="space-y-2">
                {getByStatus(st.id).map((j: any) => (
                  <div key={j.id} className="p-3 rounded-lg bg-[#1c2333] border border-white/[0.06] group hover:border-white/[0.12] transition-colors">
                    <div className="flex items-start justify-between mb-1">
                      <div>
                        <p className="text-xs font-semibold text-white">{j.company}</p>
                        <p className="text-[11px] text-[#8b949e]">{j.role}</p>
                      </div>
                      <button onClick={() => remove.mutate(j.id)} className="opacity-0 group-hover:opacity-100 transition-opacity">
                        <X className="w-3 h-3 text-[#484f58] hover:text-red-400" />
                      </button>
                    </div>
                    {j.salary && <p className="text-[10px] text-[#39ff14] mb-1">{j.salary}</p>}
                    {j.location && <p className="text-[10px] text-[#484f58] mb-1">{j.location}</p>}
                    {j.url && (
                      <a href={j.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-[10px] text-[#00d4ff] hover:underline">
                        <ExternalLink className="w-2.5 h-2.5" /> Link
                      </a>
                    )}
                    {/* Status change */}
                    <div className="flex gap-1 mt-2 flex-wrap">
                      {STATUSES.filter((s) => s.id !== j.status).map((s) => (
                        <button
                          key={s.id}
                          onClick={() => update.mutate({ id: j.id, status: s.id })}
                          className="text-[9px] px-1.5 py-0.5 rounded bg-white/[0.04] text-[#8b949e] hover:bg-white/[0.08] transition-colors"
                        >
                          {s.label}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
                {getByStatus(st.id).length === 0 && (
                  <p className="text-[10px] text-[#484f58] text-center py-4">Empty</p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
