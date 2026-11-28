import { useEffect, useState } from "react";
import { Loader2, Monitor, ShieldAlert, Smartphone, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { liberarDispositivo, registrarDispositivo } from "@/lib/device-fns";
import { useAuth } from "@/lib/AuthContext";

const CHAVE = "jurispro_device_id";

function descreverDispositivo() {
  const ua = typeof navigator === "undefined" ? "" : navigator.userAgent;
  const movel = /Android|iPhone|iPad|iPod|Mobile/i.test(ua);
  const tablet = /iPad|Tablet/i.test(ua);
  const sistema = /Android/i.test(ua)
    ? "Android"
    : /iPhone|iPad|iPod/i.test(ua)
      ? "iOS"
      : /Windows/i.test(ua)
        ? "Windows"
        : /Mac/i.test(ua)
          ? "macOS"
          : "Navegador";
  const navegador = /Edg/i.test(ua)
    ? "Edge"
    : /Chrome/i.test(ua)
      ? "Chrome"
      : /Safari/i.test(ua)
        ? "Safari"
        : /Firefox/i.test(ua)
          ? "Firefox"
          : "Navegador";
  return {
    nome: `${navegador} · ${sistema}`,
    plataforma: tablet ? "tablet" : movel ? "celular" : "computador",
  };
}

export default function DeviceGate({ children }) {
  const { user } = useAuth();
  const [state, setState] = useState({ loading: true, permitido: true, limite: 0, dispositivos: [] });

  async function registrar() {
    let identificador = localStorage.getItem(CHAVE);
    if (!identificador) {
      identificador = globalThis.crypto?.randomUUID?.() || `dev-${Date.now()}-${Math.random().toString(16).slice(2)}`;
      localStorage.setItem(CHAVE, identificador);
    }
    const info = descreverDispositivo();
    const resultado = await registrarDispositivo({ data: { identificador, ...info } });
    setState({
      loading: false,
      permitido: resultado.permitido,
      limite: resultado.limite,
      dispositivos: resultado.dispositivos || [],
    });
  }

  useEffect(() => {
    if (!user?.id) return;
    registrar().catch(() =>
      setState({ loading: false, permitido: true, limite: 0, dispositivos: [] }),
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id]);

  if (state.loading) {
    return (
      <div className="flex items-center justify-center rounded-md border border-border bg-surface/30 py-24 text-[12.5px] text-muted-foreground">
        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        Verificando dispositivos autorizados...
      </div>
    );
  }

  if (state.permitido) return children;

  async function liberar(id) {
    try {
      await liberarDispositivo({ data: { id } });
      toast.success("Dispositivo liberado.");
      await registrar();
    } catch (err) {
      toast.error("Não foi possível liberar o dispositivo.");
    }
  }

  return (
    <div className="mx-auto max-w-xl">
      <div className="rounded-md border border-amber-500/30 bg-surface/40 p-6 text-center sm:p-8">
        <span className="mx-auto grid h-12 w-12 place-items-center rounded-sm border border-amber-500/40 bg-amber-500/10 text-amber-300">
          <ShieldAlert className="h-5 w-5" />
        </span>
        <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-amber-300">
          Trava de dispositivo
        </p>
        <h1 className="mt-1.5 font-display text-[22px] font-bold leading-tight text-foreground">
          Limite de aparelhos atingido
        </h1>
        <p className="mt-2 text-[12.5px] leading-relaxed text-muted-foreground">
          Seu plano permite {state.limite} {state.limite === 1 ? "dispositivo" : "dispositivos"} e todos já
          estão em uso. Libere um aparelho abaixo para entrar neste, ou faça upgrade do plano.
        </p>

        <div className="mt-4 space-y-2 text-left">
          {state.dispositivos.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between gap-2 rounded-sm border border-border bg-[#080C14] px-3 py-2"
            >
              <span className="flex min-w-0 items-center gap-2 text-[12px] text-foreground">
                {item.plataforma === "celular" || item.plataforma === "tablet" ? (
                  <Smartphone className="h-3.5 w-3.5 shrink-0 text-glow" />
                ) : (
                  <Monitor className="h-3.5 w-3.5 shrink-0 text-glow" />
                )}
                <span className="truncate">{item.nome}</span>
              </span>
              <button
                type="button"
                onClick={() => liberar(item.id)}
                className="flex shrink-0 items-center gap-1 rounded-sm border border-border px-2 py-1 text-[10.5px] text-muted-foreground transition hover:text-foreground"
              >
                <Trash2 className="h-3 w-3" />
                Liberar
              </button>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={() => registrar().catch(() => toast.error("Tente novamente."))}
          className="mt-4 w-full rounded-sm bg-primary px-4 py-2.5 text-[12.5px] font-medium text-primary-foreground transition hover:bg-primary/90"
        >
          Usar este dispositivo
        </button>
      </div>
    </div>
  );
}
