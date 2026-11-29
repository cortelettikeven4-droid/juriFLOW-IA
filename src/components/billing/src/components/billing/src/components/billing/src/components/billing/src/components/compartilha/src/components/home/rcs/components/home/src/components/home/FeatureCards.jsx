import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

const DOC_ROWS = [
  { name: "contrato-prestacao.pdf", status: "Analisado" },
  { name: "notificacao-extrajudicial.pdf", status: "Analisado" },
  { name: "procuracao.pdf", status: "Em revisão" },
];

const TIMELINE = [
  { label: "Distribuição", when: "12/03" },
  { label: "Audiência inicial", when: "28/04" },
  { label: "Prazo de manifestação", when: "15/05" },
];

export default function FeatureCards() {
  return (
    <div className="grid gap-3 md:grid-cols-3">
      <section className="rounded-md border border-border bg-surface/40 p-4">
        <div className="flex items-center justify-between">
          <h3 className="text-[13px] font-semibold text-foreground">Análise de documentos</h3>
          <Link to="/documentos" aria-label="Abrir análise de documentos" className="text-muted-foreground transition hover:text-glow">
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <p className="mt-1 text-[11.5px] leading-relaxed text-muted-foreground">
          Leitura assistida de contratos e peças, com pontos de atenção destacados.
        </p>
        <ul className="mt-3 space-y-1.5">
          {DOC_ROWS.map((row) => (
            <li key={row.name} className="flex items-center justify-between gap-2 rounded-sm border border-border bg-[#0A0F19] px-2.5 py-2">
              <span className="truncate text-[11px] text-muted-foreground">{row.name}</span>
              <span className="shrink-0 text-[10px] text-glow/80">{row.status}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-md border border-border bg-surface/40 p-4">
        <div className="flex items-center justify-between">
          <h3 className="text-[13px] font-semibold text-foreground">Gestão de processos</h3>
          <Link to="/processos" aria-label="Abrir gestão de processos" className="text-muted-foreground transition hover:text-glow">
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <p className="mt-1 text-[11.5px] leading-relaxed text-muted-foreground">
          Acompanhe prazos, andamentos e responsáveis de cada caso.
        </p>
        <ol className="mt-3 space-y-2.5 border-l border-border pl-3">
          {TIMELINE.map((step, index) => (
            <li key={step.label} className="relative">
              <span
                className={`absolute -left-[17px] top-1 h-2 w-2 rounded-full ${
                  index === 0 ? "bg-glow" : "bg-border"
                }`}
              />
              <p className="text-[11.5px] font-medium text-foreground">{step.label}</p>
              <p className="text-[10.5px] text-muted-foreground/80">{step.when}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="rounded-md border border-border bg-surface/40 p-4">
        <div className="flex items-center justify-between">
          <h3 className="text-[13px] font-semibold text-foreground">Planos e assinaturas</h3>
          <Link to="/planos" aria-label="Abrir planos" className="text-muted-foreground transition hover:text-glow">
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <p className="mt-1 text-[11.5px] leading-relaxed text-muted-foreground">
          Compare limites de uso e recursos por perfil.
        </p>
        <div className="mt-3 rounded-sm border border-dashed border-border bg-[#0A0F19] px-3 py-4 text-center">
          <p className="text-[11px] leading-relaxed text-muted-foreground">
            Planos e valores definidos pela administração da plataforma.
          </p>
        </div>
        <Link to="/planos" className="mt-3 inline-flex text-[11.5px] font-medium text-glow transition hover:text-foreground">
          Ver planos disponíveis
        </Link>
      </section>
    </div>
  );
}
