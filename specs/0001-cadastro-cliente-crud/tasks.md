---
id: 0001
spec: ./spec.md
plan: ./plan.md
status: done             # draft | in-progress | done
---

# 0001 — Tarefas

> Ordem de execução (dependência-aware). Cada tarefa referencia um RF/critério da spec e tem um "pronto quando".

- [x] **T1** — Deps: adicionar `zod`, `react-hook-form`, `@hookform/resolvers`, `sonner`, `@radix-ui/react-dialog`, `@radix-ui/react-alert-dialog`, `@radix-ui/react-select` · arquivo: `package.json` · pronto quando: `npm install` sem erro e os imports resolvem.
- [x] **T2** (RF-7) — Mover `maskPhone` para helper puro · arquivo: `lib/masks.ts` (novo) · pronto quando: `maskPhone('11999998888') === '(11) 99999-8888'` e sem import de UI.
- [x] **T3** (RF-7) — Constante das 27 UFs `{ value, label }` · arquivo: `lib/ufs.ts` (novo) · pronto quando: array com exatamente 27 itens.
- [x] **T4** (RF-7) — `makeCustomerSchema(existingEmails)` + `type CustomerFormValues` · arquivo: `lib/customer-schema.ts` (novo) · pronto quando: valida nome≥2, e-mail, telefone 10–11 díg, CEP 8 díg, numero/bairro/cidade não-vazio, estado∈UF, logradouro/complemento opcionais, e rejeita e-mail em `existingEmails` (refine).
- [x] **T5** (RF-6) — Store em memória + hook · arquivo: `lib/customers-store.ts` (novo) · pronto quando: `add/update/remove` funcionam, `useCustomers()` (useSyncExternalStore) reflete mudanças, `id = crypto.randomUUID()`, some no reload.
- [x] **T6** — Primitivo `<Form>` (wrappers RHF, reusa `Label`) · arquivo: `components/ui/form.tsx` (novo) · pronto quando: `FormField`/`FormMessage` renderizam o erro do RHF.
- [x] **T7** — Primitivo `<Select>` (Radix + chevron/check SVG inline) · arquivo: `components/ui/select.tsx` (novo) · pronto quando: seleção controlada por `value`/`onValueChange` com tokens do tema.
- [x] **T8** — Primitivo `<Dialog>` (Radix) · arquivo: `components/ui/dialog.tsx` (novo) · pronto quando: abre/fecha com overlay e botão de fechar (X inline).
- [x] **T9** — Primitivo `<AlertDialog>` (Radix; Action/Cancel via `buttonVariants`) · arquivo: `components/ui/alert-dialog.tsx` (novo) · pronto quando: confirmar/cancelar disparam callbacks distintos.
- [x] **T10** — Primitivo `<Table>` (Header/Body/Row/Head/Cell) · arquivo: `components/ui/table.tsx` (novo) · pronto quando: renderiza tabela com tokens do tema.
- [x] **T11** (RF-9) — Wrapper `Toaster` (sonner, sem `next-themes`) · arquivo: `components/ui/sonner.tsx` (novo) · pronto quando: `toast()` aparece quando o `<Toaster/>` está montado.
- [x] **T12** (RF-3,4,7,8) — Refatorar `CustomerForm` para controlado (RHF+zod via `<Form>`; props `defaultValues`/`onSubmit`/`existingEmails`; `estado` como `<Select>`; telefone com `maskPhone`; CEP via `<FormField>`→`<CepField>` **sem alterar o contrato**) · arquivo: `components/customer-form.tsx` · pronto quando: valida e chama `onSubmit(values)`, CEP preenche endereço e foca "Número", sem estado/payload standalone.
- [x] **T13** (RF-1,2,3,4,5,9) — Tela CRUD client · arquivo: `components/customers-view.tsx` (novo) · pronto quando: `<Table>` (Nome/E-mail/Telefone/Cidade-UF + ações), estado vazio, `<Dialog>` criar/editar montando o `CustomerForm`, `<AlertDialog>` excluir, e toasts em cada ação.
- [x] **T14** (RF-1) — Home passa a renderizar a lista · arquivo: `app/page.tsx` · pronto quando: `/` mostra `<CustomersView/>` (não mais o form standalone) e header ajustado.
- [x] **T15** (RF-9) — Montar `<Toaster/>` global · arquivo: `app/layout.tsx` · pronto quando: toasts aparecem em qualquer ação da tela.
- [x] **T16** — Verificação: `npm run lint` ✓ + `npm run build` ✓ (home `/` pré-renderizada 4/4) + QA manual no navegador (criar/editar/excluir, e-mail único, inválidos, CEP preenche, persiste na navegação e zera no reload) ✓.

---
**Status:** 16/16 concluídas.
