import { Link } from "@tanstack/react-router";
import { AlertTriangle, Loader2, LogOut, Lock, Sparkles } from "lucide-react";
import { useAuth } from "@/lib/AuthContext";
import { useAcessoStatus } from "@/lib/useAcessoStatus";
import PlanosBloqueio from "@/components/billing/PlanosBloqueio";

const MENSAGENS = {
  sem_plano: "Nenhum plano ativo encontrado nesta conta.",
  pendente: "Sua solicitação de plano está aguardando confirmação do pagamento.",
  cancelada: "Sua assinatura foi cancelada.",
  vencida: "Sua assinatura venceu e o pagamento não foi confirmado.",
};

export default function SubscriptionGate({ children }) {
  const { logout } = useAuth();
  const status = useAcessoStatus();

  if (status.loading) {
    return (
      <div className="flex items-center justify-center rounded-md border border-border bg-surface/30 py-24 text-[12.5px] text-muted-foreground">
        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        Verificando seu acesso...
      </div>
    );
  }

  if (status.ativo) return children;

  const testeEncerrado = status.motivo === "trial_expirado";

  return (
    <div className="mx-auto max-w-xl">
      <div className="relative overflow-hidden rounded-md border border-amber-500/30 bg-surface/40 p-6 text-center sm:p-8">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 jp-radial-glow opacity-60" />
        <div className="relative">
          <span className="mx-auto grid h-12 w-12 place-items-center rounded-sm border border-amber-500/40 bg-amber-500/10 text-amber-300">
            {testeEncerrado ? <Sparkles className="h-5 w-5" /> : <Lock className="h-5 w-5" />}
          </span>

          <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-amber-300">
            {testeEncerrado ? "Teste grátis encerrado" : "Aviso de não pagamento"}
          </p>
          <h1 className="mt-1.5 font-display text-[22px] font-bold leading-tight text-foreground">
            {testeEncerrado
              ? "Seus 7 dias grátis terminaram"
              : "Acesso bloqueado até a confirmação do pagamento"}
          </h1>
          <p className="mt-2 text-[12.5px] leading-relaxed text-muted-foreground">
            {testeEncerrado
              ? `Seu teste grátis com acesso total terminou${
                  status.trial?.fim ? ` em ${status.trial.fim.split("-").reverse().join("/")}` : ""
                }. Escolha um plano para voltar a usar a IA, os processos e os módulos.`
              : `${MENSAGENS[status.motivo] || "Não identificamos um pagamento válido para esta conta."} Assim que o pagamento for confirmado, o acesso é liberado automaticamente.`}
          </p>

          <PlanosBloqueio />

          <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:justify-center">
            <Link
              to="/planos"
              className="rounded-sm bg-primary px-4 py-2.5 text-[12.5px] font-medium text-primary-foreground transition hover:bg-primary/90"
            >
              Regularizar acesso
            </Link>
            <Link
              to="/conta"
              className="rounded-sm border border-border bg-surface px-4 py-2.5 text-[12.5px] text-foreground transition hover:border-glow/40"
            >
              Minha conta
            </Link>
          </div>

          {!testeEncerrado && (
            <p className="mt-4 flex items-start gap-1.5 rounded-sm border border-border bg-[#080C14] px-3 py-2 text-left text-[10.5px] leading-relaxed text-muted-foreground">
              <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-300" />
              Se você já efetuou o pagamento, aguarde alguns minutos e atualize a página. Persistindo o bloqueio,
              entre em contato com o suporte da plataforma.
            </p>
          )}

          <button
            type="button"
            onClick={() => logout()}
            className="mt-3 inline-flex items-center gap-1.5 text-[11.5px] text-muted-foreground transition hover:text-foreground"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sair da conta
          </button>
        </div>
      </div>
    </div>
  );
}
