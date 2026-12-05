import { useEffect, useState } from "react";

export default function LoadingScreen() {
  const [progress, setProgress] = useState(6);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((value) => (value >= 100 ? 100 : Math.min(100, value + 7 + Math.random() * 9)));
    }, 110);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (progress < 100) return undefined;
    const timer = setTimeout(() => setHidden(true), 420);
    return () => clearTimeout(timer);
  }, [progress]);

  return (
    <div
      className={`pointer-events-none fixed inset-0 z-[60] grid place-items-center bg-[#030712] transition-opacity duration-500 ${
        progress >= 100 ? "opacity-0" : "opacity-100"
      } ${hidden ? "hidden" : ""}`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(34,211,238,0.12),transparent_55%)]" />
      <div className="relative flex w-[280px] flex-col items-center gap-5">
        <div className="relative grid h-16 w-16 place-items-center">
          <span className="absolute inset-0 animate-spin rounded-full border border-cyan-400/20 border-t-cyan-300" style={{ animationDuration: "2.4s" }} />
          <span className="absolute inset-2 rounded-full border border-violet-400/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-cyan-300 shadow-[0_0_18px_#22d3ee]" />
        </div>
        <div className="text-center">
          <p className="font-display text-[13px] uppercase tracking-[0.34em] text-slate-100">
            NEXUS<span className="text-cyan-300">-3D</span>
          </p>
          <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.24em] text-slate-500">
            Initialising city grid
          </p>
        </div>
        <div className="w-full">
          <div className="h-[3px] w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-violet-400 transition-[width] duration-200"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="mt-2 flex justify-between font-mono text-[9px] uppercase tracking-[0.18em] text-slate-600">
            <span>Booting renderer</span>
            <span>{Math.round(progress)}%</span>
          </div>
        </div>
      </div>
    </div>
  );
}