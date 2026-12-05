import { Link } from "@tanstack/react-router";
import {
  Activity,
  ArrowRight,
  Building2,
  Code2,
  Link2,
  Network,
  Radar,
  Route as RouteIcon,
  Sparkles,
} from "lucide-react";
import PanelShell from "./PanelShell";
import { useSimulator } from "@/context/SimulatorContext";

const LEGEND = [
  { color: "#22d3ee", label: "City node" },
  { color: "#22c55e", label: "Road / reachable" },
  { color: "#facc15", label: "Selected city" },
  { color: "#a855f7", label: "BFS traversal" },
  { color: "#ef4444", label: "Isolated city" },
];

const SHORTCUTS = [
  { to: "/create-city", label: "Create City", icon: Building2 },
  { to: "/add-road", label: "Add Road", icon: RouteIcon },
  { to: "/graph", label: "Graph Data", icon: Network },
  { to: "/reachability", label: "Reachability", icon: Radar },
  { to: "/connectivity", label: "Connection", icon: Link2 },
  { to: "/code", label: "C Code", icon: Code2 },
];

export default function OverviewPanel() {
  const { stats, cities, components, degreeMap, selectedCity, selectCity } = useSimulator();

  const largest = components.reduce((max, group) => Math.max(max, group.length), 0);
  const isolated = cities.filter((city) => (degreeMap.get(city.id) ?? 0) === 0).length;

  return (
    <PanelShell
      icon={Activity}
      title="Network Overview"
      subtitle="Live state of the city graph and the fastest way into each analysis tool."
    >
      <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
        <div className="flex items-center justify-between">
          <span className="hud-label">Connectivity status</span>
          <span
            className={`font-mono text-[10px] uppercase tracking-[0.16em] ${
              stats.status === "Connected"
                ? "text-emerald-300"
                : stats.status === "Empty"
                  ? "text-slate-400"
                  : "text-amber-300"
            }`}
          >
            {stats.status}
          </span>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {[
            { label: "Cities", value: stats.cityCount },
            { label: "Roads", value: stats.roadCount },
            { label: "Groups", value: stats.componentCount },
          ].map((item) => (
            <div key={item.label} className="rounded-lg border border-white/5 bg-[#040a16]/70 px-2 py-2">
              <p className="hud-label">{item.label}</p>
              <p className="data-value mt-1 text-slate-100">{item.value}</p>
            </div>
          ))}
        </div>
        <p className="mt-3 text-[11px] leading-relaxed text-slate-500">
          Largest component holds <span className="text-slate-300">{largest}</span> city
          {largest === 1 ? "" : "ies"}. {isolated} isolated city{isolated === 1 ? "" : "ies"} with no
          roads.
        </p>
      </div>

      <div>
        <div className="flex items-center justify-between">
          <span className="hud-label">Cities in the graph</span>
          {selectedCity && (
            <span className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-amber-300">
              {selectedCity.name} selected
            </span>
          )}
        </div>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {cities.length === 0 && (
            <p className="font-mono text-[10.5px] text-slate-600">
              No cities yet. Create one to begin.
            </p>
          )}
          {cities.map((city) => {
            const active = selectedCity?.id === city.id;
            const degree = degreeMap.get(city.id) ?? 0;
            return (
              <button
                key={city.id}
                type="button"
                onClick={() => selectCity(city.id)}
                className={`chip transition ${
                  active
                    ? "!border-amber-400/50 !bg-amber-400/10 !text-amber-200"
                    : "hover:!border-cyan-400/40 hover:!text-cyan-200"
                }`}
                title={`${degree} road${degree === 1 ? "" : "s"}`}
              >
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ background: degree === 0 ? "#ef4444" : "#22d3ee" }}
                />
                {city.name}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <span className="hud-label">Colour legend</span>
        <div className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1.5">
          {LEGEND.map((item) => (
            <div key={item.label} className="flex items-center gap-2">
              <span
                className="h-2 w-2 rounded-full"
                style={{ background: item.color, boxShadow: `0 0 8px ${item.color}` }}
              />
              <span className="text-[11px] text-slate-400">{item.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div>
        <span className="hud-label">Jump to a tool</span>
        <div className="mt-2 grid grid-cols-2 gap-2">
          {SHORTCUTS.map((shortcut) => {
            const Icon = shortcut.icon;
            return (
              <Link
                key={shortcut.to}
                to={shortcut.to}
                className="group flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-2 transition hover:border-cyan-400/40 hover:bg-cyan-400/[0.07]"
              >
                <Icon size={13} className="text-cyan-300" />
                <span className="truncate font-mono text-[9.5px] uppercase tracking-[0.12em] text-slate-300">
                  {shortcut.label}
                </span>
                <ArrowRight
                  size={11}
                  className="ml-auto text-slate-600 transition group-hover:text-cyan-300"
                />
              </Link>
            );
          })}
        </div>
      </div>

      <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3">
        <span className="hud-label flex items-center gap-1.5">
          <Sparkles size={11} /> Navigation
        </span>
        <ul className="mt-2 space-y-1 text-[11px] leading-relaxed text-slate-500">
          <li>Drag to orbit the city grid.</li>
          <li>Scroll or pinch to zoom, right-drag to pan.</li>
          <li>Click a city tower to select it.</li>
        </ul>
      </div>
    </PanelShell>
  );
}