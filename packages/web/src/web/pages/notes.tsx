import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "../lib/api";
import { Plus, X, FileText, Save, Search } from "lucide-react";

export default function NotesPage() {
  const queryClient = useQueryClient();
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [search, setSearch] = useState("");
  const [editTitle, setEditTitle] = useState("");
  const [editContent, setEditContent] = useState("");
  const [showNew, setShowNew] = useState(false);
  const [newTitle, setNewTitle] = useState("");

  const notes = useQuery({
    queryKey: ["notes"],
    queryFn: async () => (await api.notes.$get()).json(),
  });

  const create = useMutation({
    mutationFn: async (data: any) => (await api.notes.$post({ json: data })).json(),
    onSuccess: (data: any) => {
      queryClient.invalidateQueries({ queryKey: ["notes"] });
      setShowNew(false);
      setNewTitle("");
      if (data?.note?.id) {
        setSelectedId(data.note.id);
        setEditTitle(data.note.title);
        setEditContent(data.note.content || "");
      }
    },
  });

  const update = useMutation({
    mutationFn: async ({ id, ...data }: any) => (await api.notes[":id"].$patch({ param: { id: String(id) }, json: data })).json(),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["notes"] }),
  });

  const remove = useMutation({
    mutationFn: async (id: number) => (await api.notes[":id"].$delete({ param: { id: String(id) } })).json(),
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ["notes"] }); if (selectedId) setSelectedId(null); },
  });

  const filteredNotes = notes.data?.notes?.filter((n: any) =>
    n.title.toLowerCase().includes(search.toLowerCase())
  ) ?? [];

  const selectNote = (note: any) => {
    setSelectedId(note.id);
    setEditTitle(note.title);
    setEditContent(note.content || "");
  };

  const handleSave = () => {
    if (selectedId) {
      update.mutate({ id: selectedId, title: editTitle, content: editContent });
    }
  };

  return (
    <div className="flex h-full">
      {/* Sidebar */}
      <div className="w-64 border-r border-white/[0.06] bg-[#161b22] flex flex-col">
        <div className="p-3 border-b border-white/[0.06]">
          <div className="flex items-center gap-2 mb-2">
            <h2 className="text-sm font-semibold text-white flex-1">Notes</h2>
            <button onClick={() => setShowNew(true)} className="p-1 rounded-md hover:bg-white/[0.04] text-[#8b949e] hover:text-white transition-colors">
              <Plus className="w-4 h-4" />
            </button>
          </div>
          <div className="relative">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#484f58]" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search..."
              className="w-full bg-[#0d1117] border border-white/[0.08] rounded-lg pl-8 pr-3 py-1.5 text-xs text-white placeholder:text-[#484f58] focus:border-[#00d4ff] focus:outline-none"
            />
          </div>
        </div>

        {showNew && (
          <div className="p-2 border-b border-white/[0.06]">
            <input
              autoFocus
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && newTitle) create.mutate({ title: newTitle });
                if (e.key === "Escape") setShowNew(false);
              }}
              placeholder="Note title..."
              className="w-full bg-[#0d1117] border border-[#00d4ff]/30 rounded-lg px-3 py-1.5 text-xs text-white placeholder:text-[#484f58] focus:outline-none"
            />
          </div>
        )}

        <div className="flex-1 overflow-y-auto p-2 space-y-0.5">
          {notes.isLoading ? (
            <div className="flex items-center justify-center py-8">
              <div className="w-4 h-4 border-2 border-[#00d4ff] border-t-transparent rounded-full animate-spin" />
            </div>
          ) : filteredNotes.length === 0 ? (
            <p className="text-xs text-[#484f58] text-center py-6">No notes</p>
          ) : (
            filteredNotes.map((n: any) => (
              <div
                key={n.id}
                onClick={() => selectNote(n)}
                className={`flex items-center justify-between px-3 py-2 rounded-lg cursor-pointer group transition-colors ${
                  selectedId === n.id ? "bg-[#00d4ff]/10 text-[#00d4ff]" : "text-[#8b949e] hover:bg-white/[0.04]"
                }`}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <FileText className="w-3.5 h-3.5 flex-shrink-0" />
                  <span className="text-xs truncate">{n.title}</span>
                </div>
                <button
                  onClick={(e) => { e.stopPropagation(); remove.mutate(n.id); }}
                  className="opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <X className="w-3 h-3 hover:text-red-400" />
                </button>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Editor */}
      <div className="flex-1 flex flex-col bg-[#0d1117]">
        {selectedId ? (
          <>
            <div className="flex items-center justify-between px-4 h-12 border-b border-white/[0.06] bg-[#161b22]">
              <input
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                className="bg-transparent text-sm font-medium text-white focus:outline-none flex-1"
              />
              <button
                onClick={handleSave}
                disabled={update.isPending}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#00d4ff] text-[#0d1117] text-xs font-medium hover:bg-[#22d3ee] disabled:opacity-50 transition-colors"
              >
                <Save className="w-3.5 h-3.5" />
                {update.isPending ? "Saving..." : "Save"}
              </button>
            </div>
            <textarea
              value={editContent}
              onChange={(e) => setEditContent(e.target.value)}
              placeholder="Start writing..."
              className="flex-1 p-6 bg-transparent text-sm text-[#e6edf3] font-mono leading-7 resize-none focus:outline-none placeholder:text-[#484f58]"
            />
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <FileText className="w-12 h-12 text-[#484f58] mx-auto mb-3" />
              <p className="text-[#8b949e] text-sm">Select a note or create a new one</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
