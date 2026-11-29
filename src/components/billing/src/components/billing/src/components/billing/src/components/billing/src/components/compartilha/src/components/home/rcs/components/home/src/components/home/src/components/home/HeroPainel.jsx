import { useNavigate } from "@tanstack/react-router";
import AiCommandBar from "@/components/home/AiCommandBar";
import AiDisclaimer from "@/components/app/AiDisclaimer";
import { MODULES } from "@/data/modules";

const KPIS = [
  { label: "Módulos", value: String(MODULES.length) },
  { label: "Áreas do direito", value: "8" },
  { label: "Bases editáveis", value: "2" },
  { label: "Assistente IA", value: "Ativo" },
];

const SUGGESTIONS = [
  { label: "Rescisão indireta", area: "trabalhista" },
  { label: "Revisão de contrato", area: "civil" },
  { label: "Cobrança indevida", area: "consumidor" },
  { label: "Revisão de benefício", area: "previdenciario" },
];

export default function HeroPanel() {
  const navigate = useNavigate();

  function handleSubmit({ text, area }) {
    navigate({ to: "/assistente-juridico", search: { q: text, area } });
  }

  return (
    <section className="relative overflow-hidden rounded-md border border-border bg-[#06090F]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 jp-radial-glow" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 jp-grid-lines opacity-40" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-0 h-64 w-64 rounded-full bg-glow/10 blur-[90px]"
      />

      <div className="relative px-5 py-8 sm:px-8 sm:py-11 lg:px-12 lg:py-14">
        <div className="flex flex-wrap items-center gap-2 text-[10.5px] font-semibold uppercase tracking-[0.24em] text-glow">
          <span className="jp-live-dot inline-block h-1.5 w-1.5 rounded-full bg-glow shadow-[0_0_10px_2px] shadow-glow/60" />
          Plataforma jurídica inteligente · Brasil
        </div>

        <h1 className="mt-4 max-w-3xl font-display text-[clamp(2.5rem,6vw,5rem)] font-bold leading-[0.98] tracking-tight text-foreground">
          Apoio à
          <span className="block text-glow">Pesquisa Jurídica</span>
        </h1>

        <p className="mt-4 max-w-xl text-[14.5px] leading-relaxed text-muted-foreground">
          Consultas orientadas por IA, módulos por área do direito, legislação, jurisprudência e gestão
          processual em um único ambiente. Ferramenta de apoio para advogados, estudantes e empresas.
        </p>

        <AiDisclaimer className="mt-5 max-w-3xl" />

        <div className="mt-7 max-w-3xl">
          <AiCommandBar onSubmit={handleSubmit} />
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground/70">Experimente</span>
          {SUGGESTIONS.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => navigate({ to: "/assistente-juridico", search: { q: item.label, area: item.area } })}
              className="rounded-sm border border-border bg-surface/60 px-2.5 py-1 text-[11.5px] text-muted-foreground transition hover:border-glow/40 hover:text-foreground"
            >
              {item.label}
            </button>
          ))}
        </div>

        <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-md border border-border bg-border sm:grid-cols-4">
          {KPIS.map((kpi) => (
            <div key={kpi.label} className="bg-[#080C14] px-4 py-3.5">
              <dt className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground/70">
                {kpi.label}
              </dt>
              <dd className="mt-1 font-display text-xl font-bold text-foreground">{kpi.value}</dd>
            </div>
          ))}
        </dl>

        <p className="mt-4 text-[11px] leading-relaxed text-muted-foreground/70">
          Conteúdo informativo. A plataforma não substitui a análise de um advogado.
        </p>
      </div>
    </section>
  );
}
