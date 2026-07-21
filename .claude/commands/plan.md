---
description: Gera o plano técnico (plan.md) de uma spec, ancorado no código real.
argument-hint: <NNNN ou slug da spec>
---

Gere o **plano técnico** da spec: **$ARGUMENTS**

Passos:
1. Localize a pasta `specs/$1-*` (ou pelo slug) e leia `spec.md`.
2. **Use a skill `planejamento-sdd`** para conduzir o planejamento. Se ela não estiver disponível nesta sessão, siga a mesma disciplina descrita no template `specs/_templates/plan.md`.
3. Ancore o **estado atual** no código real, sempre com `arquivo:linha`. Não invente estado.
4. Produza `plan.md` na mesma pasta, a partir de `specs/_templates/plan.md`: estado atual → abordagem escolhida (só a recomendada) → mudanças por arquivo (citando reuso de utils existentes) → verificação.
5. Se algum requisito da spec estiver ambíguo demais para planejar, pare e faça **perguntas bloqueantes** — não prossiga no escuro.

Você pode explorar em plan mode, mas o resultado durável é o arquivo `plan.md` versionado. Ao final, mostre o caminho e um resumo da abordagem.
