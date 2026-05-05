import { Link } from "@tanstack/react-router";
import logoImg from "@/assets/smileys-waterworks-logo.png";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link to="/" className="flex items-center gap-2 group">
      <img
        src={logoImg}
        alt="Smiley's Waterworks"
        className="h-10 w-auto"
      />
      <div className={`flex flex-col leading-tight border-l pl-2 ${light ? "border-white/20" : "border-border"}`}>
        <span className={`text-[0.6rem] font-semibold uppercase tracking-[0.15em] ${light ? "text-white/80" : "text-foreground"}`}>
          NYC · Est.
        </span>
        <span className={`text-[0.6rem] font-semibold uppercase tracking-[0.15em] ${light ? "text-white/60" : "text-muted-foreground"}`}>
          Trusted Service
        </span>
      </div>
    </Link>
  );
}
