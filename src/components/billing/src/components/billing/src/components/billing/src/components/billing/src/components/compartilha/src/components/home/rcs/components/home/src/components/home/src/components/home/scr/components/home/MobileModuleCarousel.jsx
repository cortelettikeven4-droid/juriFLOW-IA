import { Link } from "@tanstack/react-router";
import { TOP_MODULES } from "@/data/modules";

export default function MobileModuleCarousel() {
  return (
    <section className="lg:hidden">
      <div className="mb-2 flex items-center justify-between px-0.5">
        <h2 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
          Mais usados
        </h2>
        <Link to="/modulos" className="text-[11px] font-medium text-glow">
          Ver todos
        </Link>
      </div>
      <div className="jp-scroll-x -mx-4 flex snap-x snap-mandatory gap-2 overflow-x-auto px-4 pb-1">
        {TOP_MODULES.map((module) => (
          <Link
            key={module.slug}
            to={module.to}
            className="w-[152px] shrink-0 snap-start rounded-md border border-border bg-surface/50 p-3"
          >
            <span className="grid h-8 w-8 place-items-center rounded-sm border border-border bg-[#0A0F19] text-glow">
              <module.icon className="h-4 w-4" />
            </span>
            <p className="mt-2 text-[12.5px] font-medium leading-tight text-foreground">{module.name}</p>
            <p className="mt-1 line-clamp-2 text-[10.5px] leading-snug text-muted-foreground">{module.desc}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
