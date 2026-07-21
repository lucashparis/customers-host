---
id: 0000
spec: ./spec.md
plan: ./plan.md
status: done
---

# 0000 — Tarefas (retroativo)

> Exemplo de checklist já concluído.

- [x] **T1** (RF-1) — Formulário de cadastro (dados pessoais + endereço) · `components/customer-form.tsx` · pronto quando: campos renderizam e submit exibe payload.
- [x] **T2** (RF-5) — Init do runtime MF por env · `lib/federation.ts` · pronto quando: remote resolve por `NEXT_PUBLIC_ADDRESS_REMOTE_ENTRY`.
- [x] **T3** (RF-2/RF-3) — Loader do campo remoto via bridge · `components/remote-cep-field.tsx` · pronto quando: campo monta e `onAddressFound` preenche endereço.
- [x] **T4** (RF-4) — Degradação isolada · `components/remote-cep-field.tsx` · pronto quando: remote fora do ar → aviso sem quebrar o form.
- [x] **T5** — Verificação: `npm run lint` verde + fluxo manual com e sem o remote no ar.

---
**Status:** 5/5 concluídas.
