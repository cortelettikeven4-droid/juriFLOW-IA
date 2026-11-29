import { useEffect, useRef, useState } from "react";
import { ArrowUp, Loader2, Plus, X } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { AREA_OPTIONS } from "@/data/modules";
import { cn } from "@/lib/utils";

export default function AiCommandBar({
  onSubmit,
  placeholder = "Descreva sua dúvida jurídica ou o caso que quer organizar...",
  allowAttachments = false,
  busy = false,
  defaultValue = "",
  defaultArea = "geral",
}) {
  const [text, setText] = useState(defaultValue);
  const [area, setArea] = useState(defaultArea);
  const [files, setFiles] = useState([]);
  const textareaRef = useRef(null);
  const fileInputRef = useRef(null);

  const hasContent = text.trim().length > 0 || files.length > 0;

  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 168)}px`;
  }, [text]);

  function submit() {
    if (!hasContent || busy) return;
    onSubmit?.({ text: text.trim(), area, files });
    setText("");
    setFiles([]);
  }

  function handleKeyDown(event) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      submit();
    }
  }

  function handleFiles(event) {
    const picked = Array.from(event.target.files || []);
    if (picked.length) setFiles((current) => current.concat(picked));
    event.target.value = "";
  }

  return (
    <div className="jp-command-shell">
      <div className="relative z-10 rounded-[5px] bg-[#080C14]">
        {files.length > 0 && (
          <div className="flex flex-wrap gap-1.5 px-3 pt-3">
            {files.map((file, index) => (
              <span
                key={`${file.name}-${index}`}
                className="inline-flex items-center gap-1.5 rounded-sm border border-border bg-secondary px-2 py-1 text-[11px] text-foreground"
              >
                <span className="max-w-[160px] truncate">{file.name}</span>
                <button
                  type="button"
                  aria-label={`Remover ${file.name}`}
                  onClick={() => setFiles((current) => current.filter((_, i) => i !== index))}
                  className="grid h-4 w-4 place-items-center rounded-sm text-muted-foreground hover:text-foreground"
                >
                  <X className="h-3 w-3" />
                </button>
              </span>
            ))}
          </div>
        )}

        <textarea
          ref={textareaRef}
          rows={1}
          value={text}
          onChange={(event) => setText(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          aria-label="Mensagem para a IA Jurídica"
          className="w-full resize-none border-0 bg-transparent px-4 pb-1 pt-4 text-base leading-relaxed text-foreground outline-none placeholder:text-muted-foreground/70 sm:text-[15px]"
        />

        <div className="flex items-end justify-between gap-2 px-3 pb-2.5 pt-1">
          <div className="flex items-center gap-1.5">
            {allowAttachments && (
              <>
                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  className="hidden"
                  onChange={handleFiles}
                  tabIndex={-1}
                  aria-hidden="true"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  aria-label="Anexar arquivo"
                  className="grid h-8 w-8 place-items-center rounded-sm text-muted-foreground transition hover:bg-secondary hover:text-foreground"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </>
            )}

            <Select value={area} onValueChange={setArea}>
              <SelectTrigger className="h-8 w-[142px] rounded-sm border-border/80 bg-surface/70 px-2 text-[11.5px] text-muted-foreground">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {AREA_OPTIONS.map((option) => (
                  <SelectItem key={option.value} value={option.value} className="text-[12.5px]">
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center gap-2">
            <span className="hidden text-[10.5px] text-muted-foreground/70 sm:block">Enter para enviar</span>
            <button
              type="button"
              onClick={submit}
              aria-label="Enviar consulta"
              className={cn(
                "grid h-9 w-9 place-items-center rounded-sm transition",
                hasContent
                  ? "bg-primary text-primary-foreground shadow-[0_0_26px_-6px] shadow-glow hover:bg-primary/90"
                  : "bg-secondary text-muted-foreground hover:text-foreground",
              )}
            >
              {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <ArrowUp className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
