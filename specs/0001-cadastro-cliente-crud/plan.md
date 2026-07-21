---
id: 0001
spec: ./spec.md
status: done         # draft | approved | in-progress | done
data: 2026-07-21
---

# 0001 — Plano técnico

> Gerado a partir de [`spec.md`](./spec.md). Segue a disciplina da skill `planejamento-sdd`:
> estado atual ancorado em `arquivo:linha` e **sem inventar requisito**.

## 1. Estado atual

- **`app/page.tsx:12`** — a home (Server Component) renderiza `<CustomerForm />` direto, com header em `app/page.tsx:6-11`.
- **`components/customer-form.tsx`** — form **standalone** `'use client'`: é dono do próprio estado (`useState<CustomerData>` em `customer-form.tsx:58`), submete só exibindo o payload (`customer-form.tsx:78-81`, `194-205`). Sem zod/RHF. `CustomerData` em `customer-form.tsx:23-34`. `maskPhone` puro inline em `customer-form.tsx:49-55`. Estado hoje é `<input maxLength={2}>` (`customer-form.tsx:169-175`), **não** um select de UF.
- **`components/remote-cep-field.tsx:13`** — `CepField` consome o remote via `getFederation().loadRemote('address/mountCepField')` (`:23-24`); contrato `value/onChange/onAddressFound/onError` em `types/address-remote.ts:9-17`. **É o contrato do `address-remote` — não alterar.**
- **`components/ui/`** — só `button` `card` `field` `input` `label`, **hand-rolled** no padrão shadcn (forwardRef + `cva` + `cn` + tokens — ver `button.tsx:6-46`, `field.tsx:21-69`). **Não há `components.json`** → shadcn CLI nunca inicializado.
- **`package.json:14-23`** — instalados: Radix `label`+`slot`, `cva`, `clsx`, `tailwind-merge`, MF, next/react. **Ausentes:** `zod`, `react-hook-form`, `@hookform/resolvers`, `sonner`, `@radix-ui/react-dialog`, `@radix-ui/react-alert-dialog`, `@radix-ui/react-select`. Sem `lucide-react` (repo não usa ícones). Gate: `npm run lint` (`package.json:12`).
- **`app/layout.tsx:14`** — `<body>` sem provider/portal montado (nenhum `<Toaster/>`).
- **`lib/utils.ts`** — `cn()`. **`lib/federation.ts`** — `getFederation()`. Não há `lib/` de domínio nem `hooks/`.

## 2. Abordagem escolhida

Transformar a home num **CRUD client-side** sobre um store em memória, reusando o `CustomerForm` (refatorado para controlado) dentro de `<Dialog>`, e o `CepField` remoto **sem tocar no contrato**.

Decisões fechadas:
- **Primitivos shadcn escritos à mão** no padrão de `button.tsx`/`field.tsx`; instalar só as deps via npm. Ícones (chevron/check/x) por **SVG inline** — não introduzir `lucide-react` (o repo não usa ícones).
- **Store**: array module-level + pub/sub, exposto por `useSyncExternalStore`. Sobrevive à navegação client-side (módulo é singleton na sessão) e zera no reload — atende RF-6. `id = crypto.randomUUID()`.
- **Validação**: `zod` + `react-hook-form` via shadcn `<Form>` (`@hookform/resolvers/zod`). **Unicidade de e-mail dentro do schema** (factory `makeCustomerSchema(existingEmails)` + `.superRefine`) → erro aparece no `<FormMessage/>` sem `setError` manual. O host valida CEP só por 8 dígitos (máscara/ViaCEP são do remote).
- **Boundary**: a home (`page.tsx`) continua Server Component e passa a renderizar `<CustomersView/>` (`'use client'`), que detém Table/Dialog/AlertDialog/toasts. `CustomerForm` segue `'use client'`.
- **`maskPhone` e o schema saem do componente** para `lib/` (helper puro isolado da UI, conforme CLAUDE.md).

_Alternativas descartadas:_ `npx shadcn init` (reescreve globals/tailwind e pode sobrescrever `button`/`label` — risco de regressão); Context/Redux para o store (overkill p/ POC sem persistência); `setValue` manual da unicidade fora do schema (menos declarativo que o `superRefine`).

## 3. Mudanças por arquivo

**Deps** — `package.json`: adicionar `zod`, `react-hook-form`, `@hookform/resolvers`, `sonner`, `@radix-ui/react-dialog`, `@radix-ui/react-alert-dialog`, `@radix-ui/react-select` e rodar `npm install`.

**Novos — domínio (`lib/`)**
- **`lib/masks.ts`** *(novo)* — move `maskPhone` de `customer-form.tsx:49-55` (pura). Opcional `onlyDigits`.
- **`lib/ufs.ts`** *(novo)* — as 27 UFs `{ value, label }` para o `<Select>` (RF-7 Estado).
- **`lib/customer-schema.ts`** *(novo)* — `makeCustomerSchema(existingEmails: string[])` (nome min 2; e-mail válido + `superRefine` unicidade; telefone `refine` 10–11 dígitos sobre `maskPhone`; cep `refine` 8 dígitos; numero/bairro/cidade não-vazio; estado enum das UFs; logradouro/complemento opcionais) + `type CustomerFormValues = z.infer<...>`.
- **`lib/customers-store.ts`** *(novo)* — `type Customer = CustomerFormValues & { id }`; array module-level + `Set` de listeners; `subscribe/getSnapshot`; `addCustomer/updateCustomer/removeCustomer/isEmailTaken`; hook `useCustomers()` via `React.useSyncExternalStore`. `id` via `crypto.randomUUID()`.

**Novos — primitivos (`components/ui/`, padrão forwardRef+`cn`+tokens)**
- **`table.tsx`** *(novo)* — Table/Header/Body/Row/Head/Cell.
- **`dialog.tsx`** *(novo)* — sobre `@radix-ui/react-dialog` (Root/Trigger/Portal/Overlay/Content/Header/Footer/Title/Description; botão de fechar com X inline).
- **`alert-dialog.tsx`** *(novo)* — sobre `@radix-ui/react-alert-dialog` (Action/Cancel reusando `buttonVariants` de `button.tsx:48`).
- **`select.tsx`** *(novo)* — sobre `@radix-ui/react-select` (chevron/check inline).
- **`form.tsx`** *(novo)* — wrappers RHF (`Form`=`FormProvider`, `FormField`=`Controller`, `FormItem/FormLabel/FormControl/FormMessage`, `useFormField`); reusa `Label` existente.
- **`sonner.tsx`** *(novo)* — `Toaster` do `sonner` com classes de token; **sem `next-themes`** (repo não tem dark-mode toggle).

**Modificados**
- **`components/customer-form.tsx`** — de standalone para **controlado**: props `{ defaultValues?, onSubmit(values), submitLabel? }`; `useForm({ resolver: zodResolver(useMemo(() => makeCustomerSchema(existingEmails), ...)) })`; renderiza via `<Form>`/`<FormField>`; telefone `onChange={(e)=>field.onChange(maskPhone(e.target.value))}` (importando de `lib/masks`); `estado` vira `<Select>` (UFs); CEP via `<FormField name="cep">` → `<CepField value onChange onAddressFound={a=>{setValue('logradouro'…'estado'); focus Número}}>` **sem alterar o contrato**. Remove `useState`/`handleSubmit`/bloco de payload (`:58-81`, `:180-205`).
- **`components/customers-view.tsx`** *(novo, `'use client'`)* — `useCustomers()`; header + botão "Novo cliente"; `<Table>` (Nome/E-mail/Telefone/Cidade-UF + ações); **estado vazio** (RF-2); `<Dialog>` criar/editar (monta `CustomerForm` com `defaultValues`/`existingEmails = customers.filter(c=>c.id!==editing?.id)`); no submit → `add`/`update` + `toast` + fecha; `<AlertDialog>` excluir → `remove` + `toast`.
- **`app/page.tsx:12`** — trocar `<CustomerForm/>` por `<CustomersView/>`; ajustar copy do header (`:7-10`) para "Clientes".
- **`app/layout.tsx:14`** — montar `<Toaster/>` (de `@/components/ui/sonner`) no `<body>`.

## 4. Verificação

- [ ] `npm install` ok; `npm run lint` **e** `npm run build` verdes (novas deps + primitivos + React Compiler).
- [ ] Subir `address-remote` (:5001) e o host (:3000). Lista vazia → estado vazio + CTA (RF-2).
- [ ] "Novo cliente" → dados válidos → salva → linha na Table + toast; Dialog fecha (RF-3).
- [ ] Editar → Dialog pré-preenchido → altera → salva → linha reflete (RF-4).
- [ ] Excluir → AlertDialog → confirmar remove / cancelar mantém (RF-5).
- [ ] E-mail já usado por outro → erro inline, não salva (RF-7 unicidade).
- [ ] Inválidos (nome<2, e-mail, telefone<10 díg, CEP≠8 díg, numero/bairro/cidade vazios, estado não selecionado) → erros no `<FormMessage/>` (RF-7).
- [ ] CEP válido no Dialog preenche logradouro/bairro/cidade/estado (RF-8, remote intacto).
- [ ] Navegar e voltar mantém a lista; reload zera (RF-6).
