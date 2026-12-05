import { useState } from "react";
import { ArrowRight, Link2, Search } from "lucide-react";
import PanelShell from "./PanelShell";
import CitySelect from "./CitySelect";
import { useSimulator } from "@/context/SimulatorContext";

export default function ConnectivityPanel() {
  const { cities, traversal, checkConnection, nameOf } = useSimulator();
  const [source, setSource] = useState("");
  const [destination, setDestination] = useState("");

  const result = traversal?.kind === "connection" ? traversal : null;

  return (
    <PanelShell
      icon={Link2}
      title="City Connection Checker"
      subtitle="Run BFS between two cities and trace the exact road path when one exists."
    >
      <div className="grid grid-cols-2 gap-2">
        <div className="space-y-1.5">
          <label htmlFor="conn-source" className="hud-label">
            Source
          </label>
          <CitySelect id="conn-source" value={source} onChange={setSource} cities={cities} placeholder="Source city" />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="conn-destination" className="hud-label">
            Destination
          </label>
          <CitySelect
            id="conn-destination"
            value={destination}
            onChange={setDestination}
            cities={cities}
            placeholder="Destination city"
          />
        </div>
      </div>

      <button
        type="button"
        className="btn-neon w-full"
        onClick={() => checkConnection(source, destination)}
        disabled={!source || !destination || source === destination || cities.length < 2}
      >
        <Search size={13} /> Check connection
      </button>

      {result ? (
        <div
          className={`rounded-xl border p-3 ${
            result.connected
              ? "border-emerald-400/30 bg-emerald-400/[0.07]"
              : "border-red-400/30 bg-red-400/[0.07]"
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="hud-label">Result</span>
            <span
              className={`font-mono text-[10px] uppercase tracking-[0.16em] ${
                result.connected ? "text-emerald-300" : "text-red-300"
              }`}
            >
              {result.connected ? "Connected" : "Not connected"}
            </span>
          </div>
          <p className="mt-2 font-mono text-[11px] text-slate-400">
            {nameOf(result.startId)} <ArrowRight size={9} className="inline text-slate-600" />{" "}
            {nameOf(result.targetId)}
          </p>
          {result.connected ? (
            <>
              <div className="mt-2 flex flex-wrap items-center gap-1.5">
                {result.path.map((id, index) => (
                  <span key={id} className="flex items-center gap-1.5">
                    {index > 0 && <ArrowRight size={10} className="text-slate-600" />}
                    <span className="chip !border-emerald-400/30 !bg-emerald-400/10 text-emerald-200">
                      {nameOf(id)}
                    </span>
                  </span>
                ))}
              </div>
              <p className="mt-2 text-[11px] text-slate-500">
                Path length: {result.path.length - 1} road{result.path.length - 1 === 1 ? "" : "s"}.
                A vehicle is travelling the route in the 3D view.
              </p>
            </>
          ) : (
            <p className="mt-2 text-[11px] leading-relaxed text-slate-400">
              No sequence of roads links {nameOf(result.startId)} to {nameOf(result.targetId)}. They
              belong to different connected components.
            </p>
          )}
        </div>
      ) : (
        <p className="rounded-lg border border-dashed border-white/10 p-3 text-center font-mono text-[10.5px] text-slate-600">
          Choose two cities to test the road path between them.
        </p>
      )}
    </PanelShell>
  );
}