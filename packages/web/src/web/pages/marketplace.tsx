import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "../lib/api";
import { Plus, X, Filter, ShoppingBag, Tag } from "lucide-react";

const CATEGORIES = [
  { id: "all", label: "All" },
  { id: "textbooks", label: "Textbooks" },
  { id: "electronics", label: "Electronics" },
  { id: "furniture", label: "Furniture" },
  { id: "clothing", label: "Clothing" },
  { id: "other", label: "Other" },
];

const CONDITIONS = [
  { id: "new", label: "New", color: "#39ff14" },
  { id: "like_new", label: "Like New", color: "#00d4ff" },
  { id: "good", label: "Good", color: "#fbbf24" },
  { id: "fair", label: "Fair", color: "#fb923c" },
];

export default function MarketplacePage() {
  const queryClient = useQueryClient();
  const [showForm, setShowForm] = useState(false);
  const [filter, setFilter] = useState("all");
  const [form, setForm] = useState({ title: "", description: "", price: "", category: "textbooks", condition: "good", contact: "" });

  const items = useQuery({
    queryKey: ["marketplace"],
    queryFn: async () => (await api.marketplace.$get()).json(),
  });

  const create = useMutation({
    mutationFn: async (data: any) => (await api.marketplace.$post({ json: { ...data, price: Number(data.price) } })).json(),
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ["marketplace"] }); setShowForm(false); setForm({ title: "", description: "", price: "", category: "textbooks", condition: "good", contact: "" }); },
  });

  const markSold = useMutation({
    mutationFn: async (id: number) => (await api.marketplace[":id"].$patch({ param: { id: String(id) }, json: { sold: true } })).json(),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["marketplace"] }),
  });

  const remove = useMutation({
    mutationFn: async (id: number) => (await api.marketplace[":id"].$delete({ param: { id: String(id) } })).json(),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["marketplace"] }),
  });

  const filtered = filter === "all"
    ? items.data?.items
    : items.data?.items?.filter((i: any) => i.category === filter);

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-white">Marketplace</h1>
          <p className="text-sm text-[#8b949e]">Buy & sell with fellow students</p>
        </div>
        <button onClick={() => setShowForm(!showForm)} className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#00d4ff] text-[#0d1117] text-sm font-medium hover:bg-[#22d3ee] transition-colors">
          <Plus className="w-4 h-4" />
          List Item
        </button>
      </div>

      {showForm && (
        <div className="rounded-xl bg-[#1c2333] border border-white/[0.06] p-5 animate-fade-in">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <input placeholder="Item title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="bg-[#0d1117] border border-white/[0.08] rounded-lg px-3 py-2 text-sm text-white placeholder:text-[#484f58] focus:border-[#00d4ff] focus:outline-none" />
            <input type="number" placeholder="Price ($)" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} className="bg-[#0d1117] border border-white/[0.08] rounded-lg px-3 py-2 text-sm text-white placeholder:text-[#484f58] focus:border-[#00d4ff] focus:outline-none" />
            <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="bg-[#0d1117] border border-white/[0.08] rounded-lg px-3 py-2 text-sm text-white focus:border-[#00d4ff] focus:outline-none">
              {CATEGORIES.filter((c) => c.id !== "all").map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
            </select>
            <select value={form.condition} onChange={(e) => setForm({ ...form, condition: e.target.value })} className="bg-[#0d1117] border border-white/[0.08] rounded-lg px-3 py-2 text-sm text-white focus:border-[#00d4ff] focus:outline-none">
              {CONDITIONS.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
            </select>
            <input placeholder="Contact (email/phone)" value={form.contact} onChange={(e) => setForm({ ...form, contact: e.target.value })} className="bg-[#0d1117] border border-white/[0.08] rounded-lg px-3 py-2 text-sm text-white placeholder:text-[#484f58] focus:border-[#00d4ff] focus:outline-none" />
            <button onClick={() => create.mutate(form)} disabled={!form.title || !form.price || create.isPending} className="px-4 py-2 rounded-lg bg-[#00d4ff] text-[#0d1117] text-sm font-medium hover:bg-[#22d3ee] disabled:opacity-50 transition-colors">
              {create.isPending ? "Listing..." : "List"}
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
                ? "bg-[#00d4ff] text-[#0d1117] font-medium"
                : "bg-white/[0.04] text-[#8b949e] hover:bg-white/[0.08]"
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      {items.isLoading ? (
        <div className="flex items-center justify-center py-16">
          <div className="w-6 h-6 border-2 border-[#00d4ff] border-t-transparent rounded-full animate-spin" />
        </div>
      ) : filtered?.length === 0 ? (
        <div className="text-center py-16">
          <ShoppingBag className="w-12 h-12 text-[#484f58] mx-auto mb-3" />
          <p className="text-[#8b949e]">No items listed yet</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered?.map((item: any) => {
            const cond = CONDITIONS.find((c) => c.id === item.condition) ?? CONDITIONS[2];
            return (
              <div
                key={item.id}
                className={`rounded-xl bg-[#1c2333] border border-white/[0.06] p-5 hover:border-white/[0.12] transition-all group ${
                  item.sold ? "opacity-60" : ""
                }`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-sm font-semibold text-white">{item.title}</h3>
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-white/[0.04] text-[#8b949e]">{item.category}</span>
                  </div>
                  <button onClick={() => remove.mutate(item.id)} className="opacity-0 group-hover:opacity-100 transition-opacity">
                    <X className="w-3.5 h-3.5 text-[#484f58] hover:text-red-400" />
                  </button>
                </div>
                {item.description && <p className="text-xs text-[#8b949e] mb-3">{item.description}</p>}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Tag className="w-3.5 h-3.5 text-[#39ff14]" />
                    <span className="text-lg font-mono font-semibold text-white">${Number(item.price).toFixed(2)}</span>
                  </div>
                  <span className="text-[10px] px-1.5 py-0.5 rounded" style={{ backgroundColor: `${cond.color}15`, color: cond.color }}>
                    {cond.label}
                  </span>
                </div>
                {item.contact && (
                  <p className="text-[11px] text-[#484f58] mt-2">Contact: {item.contact}</p>
                )}
                {!item.sold && (
                  <button
                    onClick={() => markSold.mutate(item.id)}
                    className="w-full mt-3 text-xs py-1.5 rounded-lg bg-white/[0.04] text-[#8b949e] hover:bg-[#39ff14]/10 hover:text-[#39ff14] transition-colors"
                  >
                    Mark as Sold
                  </button>
                )}
                {item.sold && (
                  <div className="mt-3 text-center text-xs text-[#39ff14] font-medium">SOLD</div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
