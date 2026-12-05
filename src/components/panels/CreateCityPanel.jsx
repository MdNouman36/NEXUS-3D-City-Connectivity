import { useState } from "react";
import { Building2, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import PanelShell from "./PanelShell";
import { useSimulator } from "@/context/SimulatorContext";

export default function CreateCityPanel() {
  const { cities, degreeMap, addCity, removeCity, resetSample } = useSimulator();
  const [name, setName] = useState("");

  const submit = (event) => {
    event.preventDefault();
    if (addCity(name)) setName("");
  };

  return (
    <PanelShell
      icon={Building2}
      title="Create City"
      subtitle="Add a city node to the 3D grid. Each city is placed on the network map automatically."
    >
      <form onSubmit={submit} className="space-y-2">
        <label htmlFor="city-name" className="hud-label">
          City name
        </label>
        <div className="flex gap-2">
          <input
            id="city-name"
            className="field"
            placeholder="e.g. Coimbatore"
            value={name}
            onChange={(event) => setName(event.target.value)}
            maxLength={28}
          />
          <button type="submit" className="btn-neon shrink-0" disabled={!name.trim()}>
            <Plus size={13} /> Add
          </button>
        </div>
      </form>

      <div>
        <div className="flex items-center justify-between">
          <span className="hud-label">Cities ({cities.length})</span>
          <span className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-slate-600">
            remove a city to delete its roads
          </span>
        </div>
        <div className="mt-2 space-y-1.5">
          {cities.length === 0 && (
            <p className="rounded-lg border border-dashed border-white/10 p-3 text-center font-mono text-[10.5px] text-slate-600">
              No cities yet.
            </p>
          )}
          {cities.map((city) => {
            const degree = degreeMap.get(city.id) ?? 0;
            return (
              <div
                key={city.id}
                className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-2"
              >
                <span
                  className="h-1.5 w-1.5 shrink-0 rounded-full"
                  style={{
                    background: degree === 0 ? "#ef4444" : "#22d3ee",
                    boxShadow: `0 0 8px ${degree === 0 ? "#ef4444" : "#22d3ee"}`,
                  }}
                />
                <span className="min-w-0 flex-1 truncate text-[12.5px] text-slate-200">
                  {city.name}
                </span>
                <span className="chip !py-0.5 !text-[9px]">{degree} roads</span>
                <button
                  type="button"
                  onClick={() => removeCity(city.id)}
                  className="text-slate-600 transition hover:text-red-400"
                  aria-label={`Remove ${city.name}`}
                  title={`Remove ${city.name}`}
                >
                  <Trash2 size={13} />
                </button>
              </div>
            );
          })}
        </div>
      </div>

      <button
        type="button"
        className="btn-muted w-full"
        onClick={() => {
          resetSample();
          toast.info("Sample network loaded.");
        }}
      >
        Generate sample network
      </button>
    </PanelShell>
  );
}