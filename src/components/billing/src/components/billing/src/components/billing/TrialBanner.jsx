import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { fimDoDia, formatarRestante, useAcessoStatus } from "@/lib/useAcessoStatus";

const dataBR = (isoData) => {
  if (!isoData) return "";
  const [ano, mes, dia] = isoData.split("-");
  return `${dia}/${mes}/${ano}`;
};

export default function TrialBanner() {
  const status = useAcessoStatus();
  const [agora, setAgora] = useState(null);

  useEffect(() => {
    setAgora(Date.now());
    const id = setInterval(() => setAgora(Date.now()), 60000);
    return () => clearInterval(id);
  }, []);

  if (status.loading || !status.trial?.ativo) return null;

  const limite = fimDoDia(status.trial.fim);
  const restante = limite && agora ? Math.max(0, limite.getTime() - agora) : status.trial.restanteMs;
  const urgente = restante < 2 * 86400000;

  return (
    <div
      className={cn(
        "mb-3 flex flex-wrap items-center gap-x-3 gap-y-1.5 rounded-sm border px-3 py-2",
        urgente ? "border-amber-500/40 bg-amber-500/10" : "border-glow/30 bg-glow/10",
      )}
    >
      <span className="flex items-center gap-1.5 text-[11.5px] font-semibold text-foreground">
        <Sparkles className={cn("h-3.5 w-3.5", urgente ? "text-amber-300" : "text-glow")} />
        Teste Grátis: restam {formatarRestante(restante)}
      </span>
      <span className="text-[10.5px] text-muted-foreground">
        Acesso total até {dataBR(status.trial.fim)} · sem cobrança
      </span>
      <Link
        to="/planos"
        className="ml-auto shrink-0 rounded-sm border border-glow/40 bg-glow/10 px-2.5 py-1 text-[10.5px] font-semibold uppercase tracking-[0.08em] text-glow transition hover:bg-glow/20"
      >
        Assinar
      </Link>
    </div>
  );
}
