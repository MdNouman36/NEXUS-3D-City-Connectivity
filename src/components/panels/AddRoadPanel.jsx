import { useState } from "react";
import { Route as RouteIcon, Trash2, Waypoints } from "lucide-react";
import PanelShell from "./PanelShell";
import CitySelect from "./CitySelect";
import { useSimulator } from "@/context/SimulatorContext";

export default function AddRoadPanel() {
  const { cities, roads, addRoad, removeRoad, nameOf } = useSimulator();
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");

  const submit = (event) => {
    event.preventDefault();
    if (addRoad(from, to)) {
      setFrom("");
      setTo("");
    }
  };

  return (
    <PanelShell
      icon={RouteIcon}
      title="Add Road"
      subtitle="Roads are undirected and unweighted. Linking two cities updates the matrix instantly."
    >
      <form onSubmit={submit} className="space-y-3">
        <div className="space-y-1.5">
          <label htmlFor="road-from" className="hud-label">
            City A
          </label>
          <CitySelect id="road-from" value={from} onChange={setFrom} cities={cities} />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="road-to" className="hud-label">
            City B
          </label>
          <CitySelect id="road-to" value={to} onChange={setTo} cities={cities} />
        </div>
        <button
          type="submit"
          className="btn-neon w-full"
          disabled={!from || !to || from === to || cities.length < 2}
        >
          <Waypoints size={13} /> Create road
        </button>
      </form>

      <div>
        <span className="hud-label">Existing roads ({roads.length})</span>
        <div className="mt-2 space-y-1.5">
          {roads.length === 0 && (
            <p className="rounded-lg border border-dashed border-white/10 p-3 text-center font-mono text-[10.5px] text-slate-600">
              No roads yet. Connect two cities above.
            </p>
          )}
          {roads.map((road) => (
            <div
              key={road.id}
              className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-2"
            >
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400 shadow-[0_0_8px_#22c55e]" />
              <span className="min-w-0 flex-1 truncate font-mono text-[11px] text-slate-300">
                {nameOf(road.a)} <span className="text-slate-600">—</span> {nameOf(road.b)}
              </span>
              <button
                type="button"
                onClick={() => removeRoad(road.id)}
                className="text-slate-600 transition hover:text-red-400"
                aria-label={`Remove road between ${nameOf(road.a)} and ${nameOf(road.b)}`}
                title="Remove road"
              >
                <Trash2 size={13} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </PanelShell>
  );
}