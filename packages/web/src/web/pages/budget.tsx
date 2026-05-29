import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "../lib/api";
import { Plus, X, TrendingDown, DollarSign, PieChart } from "lucide-react";

const EXPENSE_CATEGORIES = [
  { id: "food", label: "Food", color: "#fb923c", icon: "🍕" },
  { id: "transport", label: "Transport", color: "#22d3ee", icon: "🚌" },
  { id: "books", label: "Books", color: "#a78bfa", icon: "📚" },
  { id: "rent", label: "Rent", color: "#ef4444", icon: "🏠" },
  { id: "entertainment", label: "Fun", color: "#f472b6", icon: "🎮" },
  { id: "other", label: "Other", color: "#8b949e", icon: "📦" },
];

export default function BudgetPage() {
  const queryClient = useQueryClient();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: "", amount: "", category: "food", date: new Date().toISOString().split("T")[0], splitWith: 1 });

  const expenses = useQuery({
    queryKey: ["expenses"],
    queryFn: async () => (await api.expenses.$get()).json(),
  });

  const create = useMutation({
    mutationFn: async (data: any) => (await api.expenses.$post({ json: { ...data, amount: Number(data.amount), splitWith: Number(data.splitWith) } })).json(),
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ["expenses"] }); setShowForm(false); setForm({ title: "", amount: "", category: "food", date: new Date().toISOString().split("T")[0], splitWith: 1 }); },
  });

  const remove = useMutation({
    mutationFn: async (id: number) => (await api.expenses[":id"].$delete({ param: { id: String(id) } })).json(),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["expenses"] }),
  });

  const totalSpent = expenses.data?.expenses?.reduce((s: number, e: any) => s + (e.amount || 0), 0) ?? 0;
  const byCategory = EXPENSE_CATEGORIES.map((cat) => ({
    ...cat,
    total: expenses.data?.expenses?.filter((e: any) => e.category === cat.id).reduce((s: number, e: any) => s + (e.amount || 0), 0) ?? 0,
  }));

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-white">Budget</h1>
          <p className="text-sm text-[#8b949e]">Track expenses & split bills</p>
        </div>
        <button onClick={() => setShowForm(!showForm)} className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#00d4ff] text-[#0d1117] text-sm font-medium hover:bg-[#22d3ee] transition-colors">
          <Plus className="w-4 h-4" />
          Add Expense
        </button>
      </div>

      {showForm && (
        <div className="rounded-xl bg-[#1c2333] border border-white/[0.06] p-5 animate-fade-in">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <input placeholder="What did you spend on?" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="bg-[#0d1117] border border-white/[0.08] rounded-lg px-3 py-2 text-sm text-white placeholder:text-[#484f58] focus:border-[#00d4ff] focus:outline-none" />
            <input type="number" placeholder="Amount" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} className="bg-[#0d1117] border border-white/[0.08] rounded-lg px-3 py-2 text-sm text-white placeholder:text-[#484f58] focus:border-[#00d4ff] focus:outline-none" />
            <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="bg-[#0d1117] border border-white/[0.08] rounded-lg px-3 py-2 text-sm text-white focus:border-[#00d4ff] focus:outline-none">
              {EXPENSE_CATEGORIES.map((c) => <option key={c.id} value={c.id}>{c.icon} {c.label}</option>)}
            </select>
            <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className="bg-[#0d1117] border border-white/[0.08] rounded-lg px-3 py-2 text-sm text-white focus:border-[#00d4ff] focus:outline-none" />
            <div className="flex items-center gap-2">
              <span className="text-xs text-[#8b949e] whitespace-nowrap">Split with</span>
              <input type="number" min="1" value={form.splitWith} onChange={(e) => setForm({ ...form, splitWith: e.target.value })} className="w-16 bg-[#0d1117] border border-white/[0.08] rounded-lg px-3 py-2 text-sm text-white focus:border-[#00d4ff] focus:outline-none" />
              <span className="text-xs text-[#484f58]">people</span>
            </div>
            <button onClick={() => create.mutate(form)} disabled={!form.title || !form.amount || create.isPending} className="px-4 py-2 rounded-lg bg-[#00d4ff] text-[#0d1117] text-sm font-medium hover:bg-[#22d3ee] disabled:opacity-50 transition-colors">
              {create.isPending ? "Adding..." : "Add"}
            </button>
          </div>
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-xl bg-[#1c2333] border border-white/[0.06] p-5">
          <div className="flex items-center gap-2 mb-2">
            <DollarSign className="w-4 h-4 text-[#fbbf24]" />
            <span className="text-xs text-[#8b949e]">Total Spent</span>
          </div>
          <p className="text-2xl font-mono font-semibold text-white">${totalSpent.toFixed(2)}</p>
        </div>
        <div className="rounded-xl bg-[#1c2333] border border-white/[0.06] p-5">
          <div className="flex items-center gap-2 mb-2">
            <TrendingDown className="w-4 h-4 text-[#ef4444]" />
            <span className="text-xs text-[#8b949e]">Expenses</span>
          </div>
          <p className="text-2xl font-mono font-semibold text-white">{expenses.data?.expenses?.length ?? 0}</p>
        </div>
        <div className="rounded-xl bg-[#1c2333] border border-white/[0.06] p-5">
          <div className="flex items-center gap-2 mb-3">
            <PieChart className="w-4 h-4 text-[#a78bfa]" />
            <span className="text-xs text-[#8b949e]">By Category</span>
          </div>
          <div className="space-y-1.5">
            {byCategory.filter((c) => c.total > 0).map((c) => (
              <div key={c.id} className="flex items-center justify-between">
                <span className="text-xs text-[#8b949e]">{c.icon} {c.label}</span>
                <span className="text-xs font-mono text-white">${c.total.toFixed(2)}</span>
              </div>
            ))}
            {byCategory.every((c) => c.total === 0) && <p className="text-xs text-[#484f58]">No expenses yet</p>}
          </div>
        </div>
      </div>

      {/* Expense list */}
      {expenses.isLoading ? (
        <div className="flex items-center justify-center py-16">
          <div className="w-6 h-6 border-2 border-[#00d4ff] border-t-transparent rounded-full animate-spin" />
        </div>
      ) : (
        <div className="rounded-xl bg-[#1c2333] border border-white/[0.06] overflow-hidden">
          {expenses.data?.expenses?.length === 0 ? (
            <p className="text-[#484f58] text-sm text-center py-12">No expenses yet. Start tracking!</p>
          ) : (
            <div className="divide-y divide-white/[0.04]">
              {expenses.data?.expenses?.map((e: any) => {
                const cat = EXPENSE_CATEGORIES.find((c) => c.id === e.category) ?? EXPENSE_CATEGORIES[5];
                const perPerson = e.splitWith > 1 ? e.amount / e.splitWith : null;
                return (
                  <div key={e.id} className="flex items-center gap-4 px-5 py-3 hover:bg-white/[0.02] group">
                    <span className="text-lg">{cat.icon}</span>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-[#e6edf3] truncate">{e.title}</p>
                      <p className="text-[11px] text-[#484f58]">{e.date}</p>
                    </div>
                    {perPerson && (
                      <span className="text-[10px] px-2 py-0.5 rounded bg-[#39ff14]/10 text-[#39ff14]">
                        ${perPerson.toFixed(2)}/person
                      </span>
                    )}
                    <span className="text-sm font-mono font-medium text-white">${Number(e.amount).toFixed(2)}</span>
                    <button onClick={() => remove.mutate(e.id)} className="opacity-0 group-hover:opacity-100 transition-opacity">
                      <X className="w-3.5 h-3.5 text-[#484f58] hover:text-red-400" />
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
