import { Activity, PanelRight, Pause, Play, RotateCcw, SkipBack, SkipForward } from "lucide-react";
import { useSimulator } from "@/context/SimulatorContext";

export default function TopBar({ onToggleInspector, inspectorOpen }) {
  const {
    stats,
    selectedCity,
    traversal,
    stepIndex,
    playing,
    play,
    pause,
    nextStep,
    prevStep,
    speed,
    setSpeed,
    resetSample,
  } = useSimulator();

  const statusTone =
    stats.status === "Connected"
      ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-300"
      : stats.status === "Empty"
        ? "border-slate-500/30 bg-slate-500/10 text-slate-400"
        : "border-amber-400/30 bg-amber-400/10 text-amber-300";

  const metrics = [
    { label: "Cities", value: stats.cityCount, tone: "text-cyan-300" },
    { label: "Roads", value: stats.roadCount, tone: "text-emerald-300" },
    { label: "Components", value: stats.componentCount, tone: "text-violet-300" },
    { label: "Selected", value: selectedCity ? selectedCity.name : "None", tone: "text-amber-300" },
  ];

  const cycleSpeed = () => {
    const options = [0.5, 1, 2];
    const next = options[(options.indexOf(speed) + 1) % options.length];
    setSpeed(next);
  };

  return (
    <header className="pointer-events-auto relative z-30 mx-3 mt-3 flex flex-wrap items-center gap-x-5 gap-y-3 rounded-2xl border border-white/10 bg-[#050b18]/85 px-4 py-2.5 backdrop-blur-xl">
      <div className="flex items-center gap-3">
        <div className="relative grid h-10 w-10 place-items-center rounded-xl border border-cyan-400/40 bg-cyan-400/10">
          <Activity size={17} className="text-cyan-300" />
          <span className="absolute inset-0 rounded-xl border border-cyan-400/20" />
        </div>
        <div className="leading-tight">
          <h1 className="font-display text-[13px] font-semibold uppercase tracking-[0.22em] text-slate-50">
            NEXUS<span className="text-cyan-300">-3D</span>
          </h1>
          <p className="hud-label mt-1">City Connectivity Simulator</p>
        </div>
      </div>

      <div className="hidden h-9 w-px bg-white/10 lg:block" />

      <div className="flex flex-1 flex-wrap items-center gap-x-6 gap-y-2">
        {metrics.map((metric) => (
          <div key={metric.label} className="flex min-w-[64px] flex-col">
            <span className="hud-label">{metric.label}</span>
            <span className={`data-value mt-0.5 truncate ${metric.tone}`}>{metric.value}</span>
          </div>
        ))}
        <div className={`flex items-center gap-2 rounded-full border px-3 py-1.5 ${statusTone}`}>
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-current opacity-60" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-current" />
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.16em]">{stats.status}</span>
        </div>
      </div>

      <div className="flex items-center gap-1.5">
        <button
          type="button"
          className="icon-btn"
          onClick={prevStep}
          disabled={!traversal || stepIndex === 0}
          aria-label="Previous BFS step"
          title="Previous step"
        >
          <SkipBack size={14} />
        </button>
        <button
          type="button"
          className="icon-btn !border-cyan-400/40 !bg-cyan-400/10 !text-cyan-200"
          onClick={playing ? pause : play}
          aria-label={playing ? "Pause BFS" : "Play BFS"}
          title={playing ? "Pause" : "Play"}
        >
          {playing ? <Pause size={14} /> : <Play size={14} />}
        </button>
        <button
          type="button"
          className="icon-btn"
          onClick={nextStep}
          disabled={!traversal || stepIndex >= (traversal?.steps.length ?? 1) - 1}
          aria-label="Next BFS step"
          title="Next step"
        >
          <SkipForward size={14} />
        </button>
        <button
          type="button"
          className="btn-muted !px-2.5 !py-2 !text-[10px]"
          onClick={cycleSpeed}
          title="Playback speed"
        >
          {speed}x
        </button>
        <button
          type="button"
          className="icon-btn"
          onClick={resetSample}
          aria-label="Reset to sample network"
          title="Reset simulation"
        >
          <RotateCcw size={14} />
        </button>
        <button
          type="button"
          className="icon-btn xl:hidden"
          onClick={onToggleInspector}
          aria-label="Toggle BFS inspector"
          title="BFS inspector"
          data-active={inspectorOpen}
        >
          <PanelRight size={14} />
        </button>
      </div>
    </header>
  );
}