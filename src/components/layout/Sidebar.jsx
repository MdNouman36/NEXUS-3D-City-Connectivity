import { useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import {
  Building2,
  ChevronLeft,
  ChevronRight,
  Code2,
  LayoutDashboard,
  Link2,
  Network,
  Radar,
  RotateCcw,
  Route as RouteIcon,
} from "lucide-react";
import ResetDialog from "./ResetDialog";

const NAV_ITEMS = [
  { to: "/", label: "Overview", icon: LayoutDashboard },
  { to: "/create-city", label: "Create City", icon: Building2 },
  { to: "/add-road", label: "Add Road", icon: RouteIcon },
  { to: "/graph", label: "Graph Data", icon: Network },
  { to: "/reachability", label: "Reachability", icon: Radar },
  { to: "/connectivity", label: "Connection Check", icon: Link2 },
  { to: "/code", label: "C Implementation", icon: Code2 },
];

export default function Sidebar() {
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);
  const [resetOpen, setResetOpen] = useState(false);

  return (
    <>
      <aside
        className={`pointer-events-auto flex shrink-0 flex-col rounded-2xl border border-white/10 bg-[#050b18]/85 p-2 backdrop-blur-xl transition-[width] duration-300 ${
          collapsed ? "w-[62px]" : "w-[62px] xl:w-[186px]"
        }`}
      >
        <div className="mb-2 hidden px-2 pt-1 xl:block">
          <span className="hud-label">{collapsed ? "" : "Navigation"}</span>
        </div>

        <nav className="flex min-h-0 flex-1 flex-col gap-1 overflow-y-auto hud-scroll">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = location.pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`group relative flex items-center gap-3 rounded-xl border px-2.5 py-2.5 transition ${
                  active
                    ? "border-cyan-400/40 bg-cyan-400/10 text-cyan-200"
                    : "border-transparent text-slate-400 hover:border-white/10 hover:bg-white/[0.04] hover:text-slate-100"
                }`}
                title={item.label}
              >
                {active && (
                  <span className="absolute left-0 top-1/2 h-5 w-[2px] -translate-y-1/2 rounded-full bg-cyan-300 shadow-[0_0_10px_#22d3ee]" />
                )}
                <Icon size={16} className="shrink-0" />
                <span
                  className={`truncate font-mono text-[10.5px] uppercase tracking-[0.12em] ${
                    collapsed ? "hidden xl:hidden" : "hidden xl:block"
                  }`}
                >
                  {item.label}
                </span>
              </Link>
            );
          })}
        </nav>

        <div className="mt-2 space-y-1 border-t border-white/10 pt-2">
          <button
            type="button"
            onClick={() => setResetOpen(true)}
            className="group flex w-full items-center gap-3 rounded-xl border border-transparent px-2.5 py-2.5 text-slate-400 transition hover:border-red-400/30 hover:bg-red-400/10 hover:text-red-300"
            title="Reset Simulation"
          >
            <RotateCcw size={16} className="shrink-0" />
            <span
              className={`truncate font-mono text-[10.5px] uppercase tracking-[0.12em] ${
                collapsed ? "hidden" : "hidden xl:block"
              }`}
            >
              Reset
            </span>
          </button>
          <button
            type="button"
            onClick={() => setCollapsed((value) => !value)}
            className="hidden w-full items-center gap-3 rounded-xl border border-transparent px-2.5 py-2 text-slate-500 transition hover:bg-white/[0.04] hover:text-slate-200 xl:flex"
            title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
            <span className="font-mono text-[10px] uppercase tracking-[0.12em]">
              {collapsed ? "" : "Collapse"}
            </span>
          </button>
        </div>
      </aside>
      <ResetDialog open={resetOpen} onClose={() => setResetOpen(false)} />
    </>
  );
}