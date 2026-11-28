import { useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { toast } from "sonner";
import { base44 } from "@/api/base44Client";
import { notificarNovoCliente } from "@/lib/server-fns";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

const EMPTY = {
  nome: "",
  tipo: "PF",
  email: "",
  telefone: "",
  documento: "",
  observacoes: "",
};

export default function ClienteForm({ open, onOpenChange, cliente, onSaved, onOptimistic, onOptimisticError }) {
  const [form, setForm] = useState(EMPTY);
  const [saving, setSaving] = useState(false);
  const notificar = useServerFn(notificarNovoCliente);

  useEffect(() => {
    if (!open) return;
    setForm(
      cliente
        ? {
            nome: cliente.nome || "",
            tipo: cliente.tipo || "PF",
            email: cliente.email || "",
            telefone: cliente.telefone || "",
            documento: cliente.documento || "",
            observacoes: cliente.observacoes || "",
          }
        : EMPTY,
    );
  }, [open, cliente]);

  function set(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function submit(event) {
    event.preventDefault();
    if (!form.nome.trim()) {
      toast.error("Informe o nome do cliente.");
      return;
    }
    setSaving(true);
    const payload = {
      nome: form.nome.trim(),
      tipo: form.tipo,
      email: form.email.trim(),
      telefone: form.telefone.trim(),
      documento: form.documento.trim(),
      observacoes: form.observacoes.trim(),
    };
    let tempId = null;
    try {
      if (cliente) {
        await base44.entities.Cliente.update(cliente.id, payload);
      } else {
        tempId = onOptimistic?.(payload) ?? null;
        const criado = await base44.entities.Cliente.create(payload);
        await notificar({ data: { id: criado.id } }).catch(() => {});
      }
      toast.success(cliente ? "Cliente atualizado." : "Cliente cadastrado.");
      onOpenChange(false);
      onSaved?.();
    } catch (err) {
      if (tempId) onOptimisticError?.(tempId);
      toast.error("Não foi possível salvar o cliente.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto border-border bg-[#080C14] sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-[15px]">{cliente ? "Editar cliente" : "Novo cliente"}</DialogTitle>
          <DialogDescription>Dados de contato usados apenas dentro da sua conta.</DialogDescription>
        </DialogHeader>

        <form onSubmit={submit} className="space-y-3">
          <div className="grid gap-3 sm:grid-cols-[1fr_120px]">
            <div>
              <Label htmlFor="nome" className="text-[11.5px] text-muted-foreground">Nome</Label>
              <Input
                id="nome"
                value={form.nome}
                onChange={(event) => set("nome", event.target.value)}
                placeholder="Nome completo ou razão social"
                className="mt-1 border-border bg-[#0A0F19]"
              />
            </div>
            <div>
              <Label className="text-[11.5px] text-muted-foreground">Tipo</Label>
              <Select value={form.tipo} onValueChange={(value) => set("tipo", value)}>
                <SelectTrigger className="mt-1 border-border bg-[#0A0F19]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="PF">Pessoa física</SelectItem>
                  <SelectItem value="PJ">Pessoa jurídica</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <Label htmlFor="email" className="text-[11.5px] text-muted-foreground">E-mail</Label>
              <Input
                id="email"
                type="email"
                value={form.email}
                onChange={(event) => set("email", event.target.value)}
                placeholder="cliente@email.com"
                className="mt-1 border-border bg-[#0A0F19]"
              />
            </div>
            <div>
              <Label htmlFor="telefone" className="text-[11.5px] text-muted-foreground">Telefone</Label>
              <Input
                id="telefone"
                value={form.telefone}
                onChange={(event) => set("telefone", event.target.value)}
                placeholder="(00) 00000-0000"
                className="mt-1 border-border bg-[#0A0F19]"
              />
            </div>
          </div>

          <div>
            <Label htmlFor="documento" className="text-[11.5px] text-muted-foreground">CPF ou CNPJ (opcional)</Label>
            <Input
              id="documento"
              value={form.documento}
              onChange={(event) => set("documento", event.target.value)}
              placeholder="Somente se necessário para o atendimento"
              className="mt-1 border-border bg-[#0A0F19]"
            />
          </div>

          <div>
            <Label htmlFor="observacoes" className="text-[11.5px] text-muted-foreground">Observações</Label>
            <Textarea
              id="observacoes"
              value={form.observacoes}
              onChange={(event) => set("observacoes", event.target.value)}
              rows={3}
              placeholder="Histórico e informações relevantes"
              className="mt-1 border-border bg-[#0A0F19]"
            />
          </div>

          <DialogFooter className="gap-2 pt-2">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} className="border-border bg-transparent">
              Cancelar
            </Button>
            <Button type="submit" disabled={saving} className="bg-primary text-primary-foreground hover:bg-primary/90">
              {saving ? "Salvando..." : "Salvar cliente"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
