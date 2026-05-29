import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "../lib/api";
import { Plus, Users, X, Clock, BookOpen } from "lucide-react";

export default function StudyGroupsPage() {
  const queryClient = useQueryClient();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: "", subject: "", description: "", maxMembers: 10, meetingDay: "", meetingTime: "" });

  const groups = useQuery({
    queryKey: ["study-groups"],
    queryFn: async () => (await api["study-groups"].$get()).json(),
  });

  const create = useMutation({
    mutationFn: async (data: any) => (await api["study-groups"].$post({ json: data })).json(),
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ["study-groups"] }); setShowForm(false); setForm({ name: "", subject: "", description: "", maxMembers: 10, meetingDay: "", meetingTime: "" }); },
  });

  const remove = useMutation({
    mutationFn: async (id: number) => (await api["study-groups"][":id"].$delete({ param: { id: String(id) } })).json(),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["study-groups"] }),
  });

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-white">Study Groups</h1>
          <p className="text-sm text-[#8b949e]">Learn together, grow together</p>
        </div>
        <button onClick={() => setShowForm(!showForm)} className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#00d4ff] text-[#0d1117] text-sm font-medium hover:bg-[#22d3ee] transition-colors">
          <Plus className="w-4 h-4" />
          Create Group
        </button>
      </div>

      {showForm && (
        <div className="rounded-xl bg-[#1c2333] border border-white/[0.06] p-5 animate-fade-in">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <input placeholder="Group name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="bg-[#0d1117] border border-white/[0.08] rounded-lg px-3 py-2 text-sm text-white placeholder:text-[#484f58] focus:border-[#00d4ff] focus:outline-none" />
            <input placeholder="Subject" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} className="bg-[#0d1117] border border-white/[0.08] rounded-lg px-3 py-2 text-sm text-white placeholder:text-[#484f58] focus:border-[#00d4ff] focus:outline-none" />
            <input type="number" placeholder="Max members" value={form.maxMembers} onChange={(e) => setForm({ ...form, maxMembers: Number(e.target.value) })} className="bg-[#0d1117] border border-white/[0.08] rounded-lg px-3 py-2 text-sm text-white focus:border-[#00d4ff] focus:outline-none" />
            <textarea placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={2} className="md:col-span-2 bg-[#0d1117] border border-white/[0.08] rounded-lg px-3 py-2 text-sm text-white placeholder:text-[#484f58] focus:border-[#00d4ff] focus:outline-none resize-none" />
            <button onClick={() => create.mutate(form)} disabled={!form.name || !form.subject || create.isPending} className="px-4 py-2 rounded-lg bg-[#00d4ff] text-[#0d1117] text-sm font-medium hover:bg-[#22d3ee] disabled:opacity-50 transition-colors">
              {create.isPending ? "Creating..." : "Create"}
            </button>
          </div>
        </div>
      )}

      {groups.isLoading ? (
        <div className="flex items-center justify-center py-16">
          <div className="w-6 h-6 border-2 border-[#00d4ff] border-t-transparent rounded-full animate-spin" />
        </div>
      ) : groups.data?.groups?.length === 0 ? (
        <div className="text-center py-16">
          <Users className="w-12 h-12 text-[#484f58] mx-auto mb-3" />
          <p className="text-[#8b949e]">No study groups yet. Create one to get started!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {groups.data?.groups?.map((g: any) => (
            <div key={g.id} className="rounded-xl bg-[#1c2333] border border-white/[0.06] p-5 hover:border-white/[0.12] transition-all group">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-[#a78bfa]/10 flex items-center justify-center">
                    <BookOpen className="w-4 h-4 text-[#a78bfa]" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-white">{g.name}</h3>
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#00d4ff]/10 text-[#00d4ff]">{g.subject}</span>
                  </div>
                </div>
                <button onClick={() => remove.mutate(g.id)} className="opacity-0 group-hover:opacity-100 transition-opacity">
                  <X className="w-3.5 h-3.5 text-[#484f58] hover:text-red-400" />
                </button>
              </div>
              {g.description && <p className="text-xs text-[#8b949e] mb-3">{g.description}</p>}
              <div className="flex items-center gap-3 text-[11px] text-[#484f58]">
                <span className="flex items-center gap-1">
                  <Users className="w-3 h-3" />
                  {g.memberCount}/{g.maxMembers}
                </span>
                {g.meetingDay && (
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {g.meetingDay} {g.meetingTime}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
