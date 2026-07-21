# [#N] — [Título da feature / mudança]

> **Visão geral.** Parágrafo de enquadramento: o que muda, por quê, quem é afetado, e qual o ganho.
> Uma pessoa de produto entende a intenção só lendo isto.

**Objetivos**
- [resultado 1 — mensurável]
- [resultado 2]

---

## Escopo

**Entra:** [o que será feito]

**NÃO entra:** [o que fica de fora — explícito, para não haver expectativa errada]

---

## Estado atual

> Como funciona hoje, ancorado no código real. Cada afirmação com `arquivo:linha`, nome de função,
> tabela ou contrato verificável. Sem acesso ao código, marque cada item como "hipótese a confirmar".

- [fato ancorado — ex.: `src/.../Foo.ts:42` faz X; o caller único é `Bar.ts:20`]
- [o que já existe e será reaproveitado]
- [o que está faltando / é descartado hoje]

---

## ⚠️ Perguntas a responder antes de executar

> Bloqueiam o início — cada uma altera escopo, schema, contrato, custo ou segurança.
> _(Remova esta seção se não houver nenhuma. Se houver, o plano é preliminar até serem respondidas.)_

1. [pergunta bloqueante — e o que ela impacta]
2. [...]

---

## Decisões (fechadas)

| Decisão | Escolha | Por quê |
|---------|---------|---------|
| [ponto] | [escolha] | [razão em 1 linha] |

**O que mudou vs. versão anterior** _(quando iterar sobre um plano anterior)_
- [mudança e motivo]

---

## Regras de negócio

- [regra 1, sem ambiguidade]
- [regra 2]

---

## Arquitetura da solução

[Desenho-alvo e como se encaixa no que existe. Diagrama textual quando ajudar.]

## Fluxo completo

[Passo a passo ponta a ponta: atual → novo. Inclua os caminhos de erro, não só o caminho feliz.]

```
[opcional: diagrama textual do fluxo]
```

---

## Etapas detalhadas de implementação

> Decompostas por camada e por módulo. Cada item é uma tarefa executável isoladamente, com arquivos
> e contratos concretos.

### Backend
- **[Módulo/arquivo]** — [o que fazer]; DTO/tipos: `{ ... }`; método/assinatura concreta.

### Frontend
- **[Componente/tela]** — [o que fazer]; estado, evento, chamada de serviço.

### Banco de dados
- [migration / colunas / índices]; multi-tenancy e soft delete quando aplicável. _(ou "não se aplica")_

### Infraestrutura
- [envs/secrets, deploy, filas, observabilidade]. _(ou "não se aplica")_

---

## Modelo de dados _(quando aplicável)_

| Tabela | Coluna | Tipo | Notas (índice, FK, nullable, tenant, soft delete) |
|--------|--------|------|---------------------------------------------------|
| | | | |

## Endpoints envolvidos _(quando aplicável)_

| Método | Path | Auth | Entrada (DTO) | Resposta | Erros |
|--------|------|------|---------------|----------|-------|
| | | | | | |

---

## Casos de erro & validações

| Situação | Validação / Detecção | Resposta esperada |
|----------|----------------------|-------------------|
| | | |

## Impactos

- [feature/módulo afetado e como — inclusive cross-repo]

---

## Riscos

- **[risco] (severidade: baixa/média/alta):** [descrição]. _Mitigação:_ [como]. _(sinalizar risco regulatório/segurança quando material)_

## Estratégia de rollback

- [como reverter com segurança: feature flag, migration reversível, ordem de deploy, plano B]

---

## Plano de testes

- **Unit:** [casos]
- **Integração:** [casos]
- **E2E / regressão:** [casos felizes e de erro; garantir que o fluxo antigo segue funcionando]

## Critérios de aceite

- [ ] [feito quando … — verificável]
- [ ] [...]

---

## Estimativa de complexidade

| Tarefa | Otimista | Provável | Pessimista |
|--------|:--------:|:--------:|:----------:|
| [tarefa] | | | |
| **Total** | | | |

> Complexidade geral: [baixa/média/alta]. Calendário/alocação: [ex.: N devs → ~M dias]. Não inclui
> aprovações externas (entram como dependência/risco).

## Dependências

- [interna/externa, env/secret, aprovação, ordem entre tarefas]

---

## Checklist final (Definition of Done)

- [ ] [comportamento principal entregue e testado]
- [ ] [testes verdes: unit/integração/E2E]
- [ ] [documentação/contratos (ex.: Swagger) atualizados no mesmo commit]
- [ ] [segurança/dados sensíveis tratados conforme padrão do projeto]
- [ ] [sem regressão nas features impactadas]
- [ ] [lint/build/typecheck verdes]

## Itens futuros (fora do escopo)

- 🔭 [evolução consciente deixada para depois]
