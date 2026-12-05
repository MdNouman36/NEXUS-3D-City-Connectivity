import { useState } from "react";
import { Play, Radar } from "lucide-react";
import PanelShell from "./PanelShell";
import CitySelect from "./CitySelect";
import { useSimulator } from "@/context/SimulatorContext";

const BFS_STEPS = [
  "Mark the starting city visited and push it into the queue.",
  "Dequeue the front city — this is the city being explored.",
  "Walk every road from it: each unvisited neighbour is marked and enqueued.",
  "Repeat until the queue is empty.",
  "Every city marked visited is reachable from the start.",
];

export default function ReachabilityPanel() {
  const { cities, traversal, runReachability, nameOf } = useSimulator();
  const [start, setStart] = useState("");

  const result = traversal?.kind === "reachability" ? traversal : null;
  const finalStep = result ? result.steps[result.steps.length - 1] : null;
  const reachable = finalStep?.visited ?? [];
  const order = result?.order ?? [];

  return (
    <PanelShell
      icon={Radar}
      title="Reachability Analysis"
      subtitle="Breadth First Search from one city across the whole road network."
    >
      <div className="space-y-1.5">
        <label htmlFor="reach-start" className="hud-label">
          Starting city
        </label>
        <CitySelect id="reach-start" value={start} onChange={setStart} cities={cities} />
      </div>

      <button
        type="button"
        className="btn-neon w-full"
        onClick={() => runReachability(start)}
        disabled={!start || cities.length === 0}
      >
        <Play size={13} /> Find reachable cities
      </button>

      {result ? (
        <>
          <div className="rounded-xl border border-emerald-400/25 bg-emerald-400/[0.06] p-3">
            <div className="flex items-center justify-between">
              <span className="hud-label">Reachable from {nameOf(result.startId)}</span>
              <span className="font-mono text-[10px] text-emerald-300">
                {reachable.length} / {cities.length}
              </span>
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {reachable.map((id) => (
                <span key={id} className="chip !border-emerald-400/30 !bg-emerald-400/10 text-emerald-200">
                  {nameOf(id)}
                </span>
              ))}
            </div>
          </div>

          <div>
            <span className="hud-label">Traversal order</span>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {order.length === 0 && (
                <span className="font-mono text-[10.5px] text-slate-600">No city dequeued yet.</span>
              )}
              {order.map((id, index) => (
                <span key={id} className="chip">
                  <span className="text-slate-600">{index + 1}.</span> {nameOf(id)}
                </span>
              ))}
            </div>
          </div>

          {reachable.length < cities.length && (
            <div className="rounded-lg border border-amber-400/25 bg-amber-400/[0.06] px-3 py-2">
              <p className="text-[11px] leading-relaxed text-amber-200/90">
                {cities.length - reachable.length} city(s) sit in other components and cannot be
                reached from {nameOf(result.startId)}.
              </p>
            </div>
          )}
        </>
      ) : (
        <p className="rounded-lg border border-dashed border-white/10 p-3 text-center font-mono text-[10.5px] text-slate-600">
          Pick a city and run the search. Steps stream into the algorithm inspector.
        </p>
      )}

      <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3">
        <span className="hud-label">How BFS works</span>
        <ol className="mt-2 space-y-1.5">
          {BFS_STEPS.map((step, index) => (
            <li key={step} className="flex gap-2 text-[11px] leading-relaxed text-slate-400">
              <span className="font-mono text-[10px] text-violet-300">{index + 1}</span>
              {step}
            </li>
          ))}
        </ol>
      </div>
    </PanelShell>
  );
}