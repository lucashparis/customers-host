---
id: NNNN
spec: ./spec.md
status: draft            # draft | approved | in-progress | done
data: AAAA-MM-DD
---

# NNNN — Plano técnico

> Gerado a partir de [`spec.md`](./spec.md). Segue a disciplina da skill `planejamento-sdd`:
> ancore o "estado atual" no código real (`arquivo:linha`) e **não invente requisito**.

## 1. Estado atual
<Como o código relevante funciona hoje. Cada afirmação ancorada em `arquivo:linha`.>
- `caminho/arquivo.ts:NN` — <o que faz>

## 2. Abordagem escolhida
<A abordagem recomendada, em 3–6 linhas.>

_Alternativas descartadas:_ <uma linha cada, com o porquê.>

## 3. Mudanças por arquivo
- **`caminho/arquivo.ts`** — <o que muda>. Reusa <função/util existente em `arquivo:linha`>.
- **`caminho/novo.ts`** *(novo)* — <responsabilidade>.

## 4. Verificação
<Como provar que funciona, ponta a ponta.>
- [ ] `npm run lint` (e `npm run build`, se fizer sentido)
- [ ] <passo manual: subir o app, ação, resultado esperado>
