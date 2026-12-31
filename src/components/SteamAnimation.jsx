export default function SteamAnimation({ className = '' }) {
  return (
    <div className={`pointer-events-none relative flex items-end justify-center gap-3 ${className}`} aria-hidden="true">
      <span className="h-10 w-1.5 rounded-full bg-white/40 blur-[2px] animate-steam" />
      <span className="h-14 w-2 rounded-full bg-white/35 blur-[3px] animate-steam-delayed" />
      <span className="h-9 w-1.5 rounded-full bg-white/40 blur-[2px] animate-steam" />
    </div>
  );
}
