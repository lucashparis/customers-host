---
description: Executa as tarefas de uma spec (tasks.md), marcando progresso e verificando ao final.
argument-hint: <NNNN ou slug da spec>
---

Implemente a spec: **$ARGUMENTS**

Passos:
1. Localize `specs/$1-*` e leia `spec.md`, `plan.md` e `tasks.md`.
2. Mude o `status` da spec para `in-progress`.
3. Execute as tarefas de `tasks.md` **em ordem**. Ao concluir cada uma, marque `- [x]` e atualize o contador de status.
4. Siga fielmente o `plan.md`. Se a realidade divergir do plano, **pare**, explique a divergência e atualize spec/plan antes de continuar — não improvise silenciosamente.
5. Ao terminar todas as tarefas, rode `npm run lint` (e `npm run build`, se fizer sentido) e execute a verificação descrita na spec.
6. Se tudo passar, mude o `status` da spec, do plan e do tasks para `done`.

Reporte com honestidade: se algo falhou ou ficou pendente, diga claramente. **Nunca** marque `done` sem a verificação passar.
