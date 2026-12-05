import { useMemo, useState } from "react";
import { Network } from "lucide-react";
import PanelShell from "./PanelShell";
import { useSimulator } from "@/context/SimulatorContext";
import { adjacencyList, buildMatrix } from "@/lib/graph";

export default function GraphPanel() {
  const { cities, roads, adjacency, stats } = useSimulator();
  const [view, setView] = useState("list");

  const rows = useMemo(() => adjacencyList(cities, adjacency), [cities, adjacency]);
  const matrix = useMemo(() => buildMatrix(cities, adjacency), [cities, adjacency]);

  return (
    <PanelShell
      icon={Network}
      title="Graph Representation"
      subtitle="Adjacency list and adjacency matrix, always in sync with the 3D city grid."
    >
      <div className="grid grid-cols-3 gap-2">
        {[
          { label: "Vertices", value: stats.cityCount },
          { label: "Edges", value: stats.roadCount },
          { label: "Density", value: cities.length > 1
            ? `${Math.round((roads.length / ((cities.length * (cities.length - 1)) / 2)) * 100)}%`
            : "0%" },
        ].map((item) => (
          <div key={item.label} className="rounded-lg border border-white/5 bg-[#040a16]/70 px-2 py-2">
            <p className="hud-label">{item.label}</p>
            <p className="data-value mt-1 text-slate-100">{item.value}</p>
          </div>
        ))}
      </div>

      <div className="flex gap-1 rounded-lg border border-white/10 bg-white/[0.03] p-1">
        {[
          { id: "list", label: "Adjacency list" },
          { id: "matrix", label: "Adjacency matrix" },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setView(tab.id)}
            className={`flex-1 rounded-md px-2 py-1.5 font-mono text-[9.5px] uppercase tracking-[0.12em] transition ${
              view === tab.id
                ? "bg-cyan-400/15 text-cyan-200 shadow-[inset_0_0_0_1px_rgba(34,211,238,0.35)]"
                : "text-slate-500 hover:text-slate-300"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {cities.length === 0 ? (
        <p className="rounded-lg border border-dashed border-white/10 p-4 text-center font-mono text-[10.5px] text-slate-600">
          Create cities to populate the graph.
        </p>
      ) : view === "list" ? (
        <div className="space-y-1.5">
          {rows.map((row) => (
            <div
              key={row.city.id}
              className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-2"
            >
              <span className="font-mono text-[11.5px] text-cyan-300">{row.city.name}</span>
              <span className="mx-1.5 font-mono text-[11px] text-slate-600">→</span>
              {row.neighbours.length === 0 ? (
                <span className="font-mono text-[11px] text-slate-600">∅ (isolated)</span>
              ) : (
                <span className="font-mono text-[11px] text-slate-300">
                  {row.neighbours.map((neighbour) => neighbour.name).join(", ")}
                </span>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="hud-scroll overflow-x-auto rounded-lg border border-white/10">
          <table className="w-full border-collapse">
            <thead>
              <tr>
                <th className="sticky left-0 z-10 bg-[#050b18] px-2 py-1.5 text-left font-mono text-[9px] uppercase tracking-[0.1em] text-slate-500">
                  City
                </th>
                {cities.map((city) => (
                  <th
                    key={city.id}
                    title={city.name}
                    className="px-1.5 py-1.5 text-center font-mono text-[9px] uppercase tracking-[0.06em] text-slate-500"
                  >
                    {city.name.slice(0, 3)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {cities.map((city, rowIndex) => (
                <tr key={city.id} className="border-t border-white/5">
                  <th
                    scope="row"
                    title={city.name}
                    className="sticky left-0 z-10 whitespace-nowrap bg-[#050b18] px-2 py-1 text-left font-mono text-[10px] font-normal text-cyan-300"
                  >
                    {city.name}
                  </th>
                  {cities.map((column, columnIndex) => {
                    const value = matrix[rowIndex][columnIndex];
                    return (
                      <td
                        key={column.id}
                        className={`px-1.5 py-1 text-center font-mono text-[10.5px] ${
                          value ? "bg-cyan-400/15 text-cyan-200" : "text-slate-700"
                        }`}
                      >
                        {value}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <p className="text-[11px] leading-relaxed text-slate-500">
        1 means a direct road exists between the row city and the column city. The matrix is
        symmetric because roads are undirected, and the diagonal is always 0.
      </p>
    </PanelShell>
  );
}