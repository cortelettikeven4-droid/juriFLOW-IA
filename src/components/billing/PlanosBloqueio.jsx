import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { base44 } from "@/api/base44Client";

const PADRAO = [
  { nome: "Estudante", preco: 19.9, dispositivos: 1 },
  { nome: "PRO", preco: 49.9, dispositivos: 2 },
  { nome: "Empresa", preco: 199.9, dispositivos: 0 },
];

const precoBR = (valor) => `R$ ${Number(valor || 0).toFixed(2).replace(".", ",")}`;
const aparelhos = (valor) =>
  valor === 0 ? "dispositivos ilimitados" : `${valor} ${valor === 1 ? "dispositivo" : "dispositivos"}`;

export default function PlanosBloqueio() {
  const [planos, setPlanos] = useState(PADRAO);

  useEffect(() => {
    base44.entities.Plano.filter({ ativo: true }, { sort: "ordem", limit: 20 })
      .then((page) => {
        const itens = page.items || [];
        if (itens.length) setPlanos(itens);
      })
      .catch(() => {});
  }, []);

  return (
    <div className="mt-4 space-y-2 text-left">
      {planos.map((plano) => (
        <Link
          key={plano.nome}
          to="/planos"
          className="flex items-center justify-between gap-2 rounded-sm border border-border bg-[#080C14] px-3 py-2.5 transition hover:border-glow/40"
        >
          <span className="min-w-0">
            <span className="block text-[12.5px] font-medium text-foreground">{plano.nome}</span>
            <span className="block text-[10.5px] text-muted-foreground">
              {aparelhos(plano.dispositivos ?? 0)} · IA, processos e módulos
            </span>
          </span>
          <span className="flex shrink-0 items-center gap-1 text-[12.5px] font-semibold text-glow">
            {precoBR(plano.preco)}
            <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </Link>
      ))}
    </div>
  );
}
