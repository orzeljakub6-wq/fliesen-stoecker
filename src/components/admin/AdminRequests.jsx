import React, { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Loader2, Search } from "lucide-react";
import { base44 } from "@/api/base44Client";
import StatusBadge, { STATUS } from "./StatusBadge";
import RequestDetail from "./RequestDetail";

const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export default function AdminRequests() {
  const [status, setStatus] = useState("");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);
  const qc = useQueryClient();

  const query = {};
  if (status) query.status = status;
  if (search.trim()) {
    const re = { $regex: escapeRe(search.trim()), $options: "i" };
    query.$or = [{ first_name: re }, { last_name: re }];
  }
  const { data: rows = [], isLoading } = useQuery({
    queryKey: ["admin-requests", status, search.trim()],
    queryFn: () => base44.entities.ProjectRequest.filter(query, "-created_date", 200),
  });

  if (selected) {
    return <RequestDetail request={selected} onBack={() => setSelected(null)} onSaved={() => { qc.invalidateQueries({ queryKey: ["admin-requests"] }); qc.invalidateQueries({ queryKey: ["admin-new-count"] }); setSelected(null); }} />;
  }

  return (
    <div>
      <h1 className="text-2xl md:text-3xl mb-6">Anfragen</h1>
      <div className="flex flex-col sm:flex-row gap-3 mb-5">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-stone" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Nach Name suchen" aria-label="Nach Name suchen" className="w-full rounded-[4px] border border-anthracite/20 bg-white pl-9 pr-3 py-2 text-[15px] outline-none focus:border-bordeaux" />
        </div>
        <select value={status} onChange={(e) => setStatus(e.target.value)} aria-label="Status filtern" className="rounded-[4px] border border-anthracite/20 bg-white px-3 py-2 text-[15px]">
          <option value="">Alle Status</option>
          {Object.entries(STATUS).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
        </select>
      </div>
      {isLoading ? <Loader2 className="h-5 w-5 animate-spin text-stone" /> : rows.length === 0 ? (
        <p className="rounded-[4px] border border-anthracite/10 bg-white p-8 text-center text-stone">Keine Anfragen gefunden.</p>
      ) : (
        <div className="overflow-x-auto rounded-[4px] border border-anthracite/10 bg-white">
          <table className="w-full text-[15px]">
            <thead className="text-left text-xs uppercase tracking-[0.1em] text-stone border-b border-anthracite/10">
              <tr>{["Datum", "Name", "Kategorie", "Zeitraum", "Ort", "Status"].map((h) => <th key={h} className="px-4 py-3 font-semibold">{h}</th>)}</tr>
            </thead>
            <tbody className="divide-y divide-anthracite/10">
              {rows.map((r) => (
                <tr key={r.id} onClick={() => setSelected(r)} className="cursor-pointer hover:bg-sand/60">
                  <td className="px-4 py-3 whitespace-nowrap text-stone">{new Date(r.created_date).toLocaleDateString("de-DE")}</td>
                  <td className="px-4 py-3 font-medium"><button type="button" className="text-left hover:text-bordeaux" onClick={() => setSelected(r)}>{r.first_name} {r.last_name}</button></td>
                  <td className="px-4 py-3">{r.category}</td>
                  <td className="px-4 py-3 whitespace-nowrap">{r.timeframe || "–"}</td>
                  <td className="px-4 py-3">{r.city || r.zip || "–"}</td>
                  <td className="px-4 py-3"><StatusBadge status={r.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}