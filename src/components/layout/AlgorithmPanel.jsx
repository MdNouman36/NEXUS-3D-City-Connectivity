import {
  ArrowRight,
  Cpu,
  ListOrdered,
  Pause,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
  X,
} from "lucide-react";
import { useSimulator } from "@/context/SimulatorContext";

function ChipRow({ items, empty, tone = "text-slate-300" }) {
  if (!items.length) {
    return <p className="font-mono text-[10.5px] text-slate-600">{empty}</p>;
  }
  return (
    <div className="flex flex-wrap gap-1.5">
      {items.map((label, index) => (
        <span key={`${label}-${index}`} className={`chip ${tone}`}>
          {label}
        </span>
      ))}
    </div>
  );
}

export default function AlgorithmPanel({ open, onClose }) {
  const {
    traversal,
    currentStep,
    stepIndex,
    playing,
    play,
    pause,
    nextStep,
    prevStep,
    resetPlayback,
    speed,
    setSpeed,
    nameOf,
  } = useSimulator();

  const total = traversal?.steps.length ?? 0;
  const progress = total ? ((stepIndex + 1) / total) * 100 : 0;
  const queue = (currentStep?.queue ?? []).map(nameOf);
  const visited = (currentStep?.visited ?? []).map(nameOf);
  const order = (currentStep?.order ?? []).map(nameOf);

  const algorithmLabel =
    traversal?.kind === "connection" ? "BFS Path Search" : "Breadth First Search";

  return (
    <aside
      className={`pointer-events-auto absolute bottom-3 right-3 top-[92px] z-30 w-[280px] flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#050b18]/92 backdrop-blur-xl xl:static xl:z-0 xl:w-[292px] xl:shrink-0 xl:flex ${
        open ? "flex" : "hidden"
      }`}
    >
      <div className="flex items-center justify-between gap-2 border-b border-white/10 px-4 py-3">
        <div className="flex items-center gap-2.5">
          <span className="grid h-8 w-8 place-items-center rounded-lg border border-violet-400/30 bg-violet-400/10 text-violet-300">
            <Cpu size={14} />
          </span>
          <div>
            <h2 className="font-display text-[11px] uppercase tracking-[0.2em] text-slate-100">
              Algorithm Inspector
            </h2>
            <p className="hud-label mt-0.5">Live BFS telemetry</p>
          </div>
        </div>
        <button
          type="button"
          className="icon-btn !h-7 !w-7 xl:hidden"
          onClick={onClose}
          aria-label="Close inspector"
        >
          <X size={13} />
        </button>
      </div>

      <div className="hud-scroll flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto px-4 py-4">
        {!traversal ? (
          <div className="rounded-xl border border-dashed border-white/10 bg-white/[0.02] p-4 text-center">
            <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-slate-400">
              No traversal yet
            </p>
            <p className="mt-2 text-[11.5px] leading-relaxed text-slate-500">
              Run a reachability analysis or a connection check to stream the BFS queue,
              visited set and traversal order here.
            </p>
          </div>
        ) : (
          <>
            <div>
              <div className="flex items-center justify-between">
                <span className="hud-label">Algorithm</span>
                <span className="chip !border-violet-400/30 !bg-violet-400/10 text-violet-200">
                  {algorithmLabel}
                </span>
              </div>
              <div className="mt-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-slate-500">
                <span>
                  Step {String(stepIndex + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
                </span>
                <span>{Math.round(progress)}%</span>
              </div>
              <div className="mt-1.5 h-[3px] w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-400 transition-[width] duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            <div className="rounded-xl border border-violet-400/25 bg-violet-400/[0.07] px-3 py-2.5">
              <span className="hud-label">Current city</span>
              <p className="mt-1 font-mono text-[15px] text-violet-200">
                {currentStep?.current ? nameOf(currentStep.current) : "—"}
              </p>
            </div>

            <div className="space-y-1.5">
              <span className="hud-label">Queue (FIFO)</span>
              <ChipRow items={queue} empty="Queue is empty" tone="text-cyan-200" />
            </div>

            <div className="space-y-1.5">
              <span className="hud-label">Visited ({visited.length})</span>
              <ChipRow items={visited} empty="No city visited yet" tone="text-emerald-200" />
            </div>

            <div className="space-y-1.5">
              <span className="hud-label flex items-center gap-1.5">
                <ListOrdered size={11} /> Traversal order
              </span>
              <ChipRow items={order} empty="Dequeue order appears here" />
            </div>

            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
              <span className="hud-label">Execution note</span>
              <p className="mt-1.5 text-[11.5px] leading-relaxed text-slate-300">
                {currentStep?.text ?? "—"}
              </p>
            </div>

            {traversal.kind === "reachability" && (
              <div className="rounded-xl border border-emerald-400/25 bg-emerald-400/[0.06] p-3">
                <span className="hud-label">Reachable cities</span>
                <p className="mt-1 font-mono text-[12px] text-emerald-200">
                  {visited.length} of {traversal.steps[traversal.steps.length - 1].visited.length} found
                </p>
                <p className="mt-1 text-[11px] leading-relaxed text-slate-400">
                  Starting city: {nameOf(traversal.startId)}
                </p>
              </div>
            )}

            {traversal.kind === "connection" && (
              <div
                className={`rounded-xl border p-3 ${
                  traversal.connected
                    ? "border-emerald-400/25 bg-emerald-400/[0.06]"
                    : "border-red-400/25 bg-red-400/[0.06]"
                }`}
              >
                <span className="hud-label">Connection result</span>
                <p
                  className={`mt-1 font-mono text-[12px] ${
                    traversal.connected ? "text-emerald-200" : "text-red-300"
                  }`}
                >
                  {traversal.connected ? "Connected" : "Not connected"}
                </p>
                {traversal.connected ? (
                  <p className="mt-1.5 flex flex-wrap items-center gap-1 text-[11px] text-slate-300">
                    {traversal.path.map((id, index) => (
                      <span key={id} className="flex items-center gap-1">
                        {index > 0 && <ArrowRight size={9} className="text-slate-600" />}
                        {nameOf(id)}
                      </span>
                    ))}
                  </p>
                ) : (
                  <p className="mt-1.5 text-[11px] leading-relaxed text-slate-400">
                    No sequence of roads links {nameOf(traversal.startId)} to{" "}
                    {nameOf(traversal.targetId)}.
                  </p>
                )}
              </div>
            )}
          </>
        )}
      </div>

      <div className="border-t border-white/10 px-4 py-3">
        <div className="flex items-center justify-between gap-1.5">
          <button
            type="button"
            className="icon-btn"
            onClick={prevStep}
            disabled={!traversal || stepIndex === 0}
            aria-label="Previous step"
          >
            <SkipBack size={14} />
          </button>
          <button
            type="button"
            className="btn-neon flex-1"
            onClick={playing ? pause : play}
            disabled={!traversal}
          >
            {playing ? <Pause size={13} /> : <Play size={13} />}
            {playing ? "Pause" : "Play"}
          </button>
          <button
            type="button"
            className="icon-btn"
            onClick={nextStep}
            disabled={!traversal || stepIndex >= total - 1}
            aria-label="Next step"
          >
            <SkipForward size={14} />
          </button>
          <button
            type="button"
            className="icon-btn"
            onClick={resetPlayback}
            disabled={!traversal}
            aria-label="Reset playback"
          >
            <RotateCcw size={14} />
          </button>
        </div>
        <div className="mt-2 flex items-center justify-between">
          <span className="hud-label">Speed</span>
          <div className="flex gap-1">
            {[0.5, 1, 2].map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setSpeed(option)}
                className={`rounded-md border px-2 py-0.5 font-mono text-[9.5px] transition ${
                  speed === option
                    ? "border-cyan-400/50 bg-cyan-400/15 text-cyan-200"
                    : "border-white/10 text-slate-500 hover:text-slate-300"
                }`}
              >
                {option}x
              </button>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
}