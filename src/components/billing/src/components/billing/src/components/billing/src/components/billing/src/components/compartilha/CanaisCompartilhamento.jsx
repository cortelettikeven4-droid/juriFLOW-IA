import { Check, Copy, Mail, MessageCircle, Send, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const CANAIS = [
  {
    label: "WhatsApp",
    classe: "border-emerald-500/40 bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/15",
    icon: MessageCircle,
  },
  {
    label: "Telegram",
    classe: "border-sky-500/40 bg-sky-500/10 text-sky-500 hover:bg-sky-500/15",
    icon: Send,
  },
  {
    label: "E-mail",
    classe: "border-violet-500/40 bg-violet-500/10 text-violet-500 hover:bg-violet-500/15",
    icon: Mail,
  },
];

function montarLinks(link) {
  const texto = "Conheça o juriFLOW IA, plataforma de apoio à pesquisa jurídica:";
  const mensagem = `${texto} ${link}`;

  return {
    WhatsApp: `https://wa.me/?text=${encodeURIComponent(mensagem)}`,
    Telegram: `https://t.me/share/url?url=${encodeURIComponent(link)}&text=${encodeURIComponent(texto)}`,
    "E-mail": `mailto:?subject=${encodeURIComponent("Conheça o juriFLOW IA")}&body=${encodeURIComponent(mensagem)}`,
  };
}

export default function CanaisCompartilhamento({ link, copiado, podeNativo, onCopiar, onCompartilharNativo }) {
  const links = montarLinks(link);

  return (
    <div className="space-y-3">
      <div className="flex flex-col gap-2 sm:flex-row">
        <Input
          readOnly
          value={link}
          aria-label="Link do app"
          onFocus={(event) => event.target.select()}
          className="h-11 text-[12px]"
        />
        <Button type="button" onClick={onCopiar} className="h-11 shrink-0">
          {copiado ? <Check className="mr-2 h-4 w-4" /> : <Copy className="mr-2 h-4 w-4" />}
          {copiado ? "Link copiado" : "Copiar link"}
        </Button>
      </div>

      {podeNativo && (
        <Button type="button" variant="outline" onClick={onCompartilharNativo} className="h-11 w-full">
          <Share2 className="mr-2 h-4 w-4" />
          Compartilhar pelo celular
        </Button>
      )}

      <div className="grid gap-2 sm:grid-cols-3">
        {CANAIS.map((canal) => {
          const Icon = canal.icon;
          return (
            <a
              key={canal.label}
              href={links[canal.label]}
              target="_blank"
              rel="noopener noreferrer"
              className={`no-select flex min-h-11 items-center justify-center gap-2 rounded-sm border px-3 py-2.5 text-[12px] font-medium transition ${canal.classe}`}
            >
              <Icon className="h-4 w-4" />
              {canal.label}
            </a>
          );
        })}
      </div>
    </div>
  );
}
