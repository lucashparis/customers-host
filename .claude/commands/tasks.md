---
description: Deriva o checklist executável (tasks.md) a partir de spec.md + plan.md.
argument-hint: <NNNN ou slug da spec>
---

Gere o **checklist de tarefas** da spec: **$ARGUMENTS**

Passos:
1. Localize `specs/$1-*` e leia `spec.md` e `plan.md`. Se `plan.md` não existir, peça para rodar `/plan` antes.
2. Crie `tasks.md` a partir de `specs/_templates/tasks.md`: lista ordenada de tarefas pequenas e verificáveis.
3. Cada tarefa referencia um RF/critério da spec, nomeia o arquivo alvo e tem um "pronto quando".
4. A última tarefa é sempre a verificação da spec (`npm run lint`/`build` + passo manual).

Ao final, mostre o caminho e o total de tarefas.
