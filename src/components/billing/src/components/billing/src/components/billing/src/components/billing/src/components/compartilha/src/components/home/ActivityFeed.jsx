import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Clock } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Drawer, DrawerContent, DrawerDescription, DrawerHeader, DrawerTitle } from "@/components/ui/drawer";
import { DEMO_CONSULTAS } from "@/data/demo";
import { useIsMobile } from "@/hooks/use-mobile";

function ConsultaBody({ item }) {
  return (
    <div className="space-y-4">
      <div>
        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground/70">Pergunta</p>
        <p className="mt-1 text-[13.5px] font-medium leading-relaxed text-foreground">{item.pergunta}</p>
      </div>
      <div>
        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground/70">Resposta</p>
        <p className="mt-1 text-[13px] leading-relaxed text-muted-foreground">{item.resposta}</p>
      </div>
      <p className="rounded-sm border border-border bg-surface/60 px-3 py-2 text-[11px] leading-relaxed text-muted-foreground">
        Registro de demonstração. Nenhuma consulta jurídica real é armazenada nesta versão.
      </p>
    </div>
  );
}

export default function ActivityFeed({ isAuthenticated }) {
  const isMobile = useIsMobile();
  const [active, setActive] = useState(null);

  return (
    <section className="flex flex-col rounded-md border border-border bg-surface/40 p-4 sm:p-5">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h2 className="font-display text-[15px] font-bold tracking-wide text-foreground">Histórico de consultas</h2>
          <p className="mt-1 text-[12px] text-muted-foreground">Últimas movimentações do assistente</p>
        </div>
        <span className="flex items-center gap-1.5 rounded-sm border border-glow/30 bg-glow/10 px-2 py-1 text-[10px] font-medium uppercase tracking-[0.1em] text-glow">
          <span className="h-1 w-1 rounded-full bg-glow" />
          Demonstração
        </span>
      </div>

      <div className="mt-4 flex-1 space-y-2">
        {DEMO_CONSULTAS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActive(item)}
            className="w-full rounded-sm border border-border bg-[#0A0F19] p-3 text-left transition hover:border-glow/40 hover:bg-[#0C1220]"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="rounded-sm bg-primary/12 px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.08em] text-glow">
                {item.area}
              </span>
              <span className="flex items-center gap-1 text-[10.5px] text-muted-foreground/70">
                <Clock className="h-3 w-3" />
                {item.quando}
              </span>
            </div>
            <p className="mt-2 line-clamp-2 text-[12.5px] leading-snug text-foreground">{item.pergunta}</p>
            <p className="mt-1 line-clamp-1 text-[11px] text-muted-foreground">{item.resumo}</p>
          </button>
        ))}
      </div>

      <div className="mt-4 border-t border-border pt-3">
        {isAuthenticated ? (
          <Link
            to="/historico"
            className="flex items-center justify-between text-[12px] font-medium text-glow transition hover:text-foreground"
          >
            Ver histórico completo
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        ) : (
          <Link
            to="/login"
            className="flex items-center justify-between text-[12px] font-medium text-glow transition hover:text-foreground"
          >
            Entrar para salvar suas consultas
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        )}
      </div>

      {isMobile ? (
        <Drawer open={!!active} onOpenChange={(open) => !open && setActive(null)}>
          <DrawerContent className="border-border bg-[#080C14]">
            <DrawerHeader className="text-left">
              <DrawerTitle className="text-[15px]">Consulta demonstrativa</DrawerTitle>
              <DrawerDescription>{active?.area} · {active?.quando}</DrawerDescription>
            </DrawerHeader>
            <div className="max-h-[60vh] overflow-y-auto px-4 pb-8">{active && <ConsultaBody item={active} />}</div>
          </DrawerContent>
        </Drawer>
      ) : (
        <Dialog open={!!active} onOpenChange={(open) => !open && setActive(null)}>
          <DialogContent className="border-border bg-[#080C14] sm:max-w-lg">
            <DialogHeader>
              <DialogTitle className="text-[15px]">Consulta demonstrativa</DialogTitle>
              <DialogDescription>{active?.area} · {active?.quando}</DialogDescription>
            </DialogHeader>
            {active && <ConsultaBody item={active} />}
          </DialogContent>
        </Dialog>
      )}
    </section>
  );
}
