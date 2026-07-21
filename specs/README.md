# Spec-Driven Development — `customers-host`

Este repositório evolui por **specs**. Toda feature ou mudança relevante nasce de uma spec versionada,
não direto no código. O fluxo é leve e roda 100% dentro do Claude Code — sem ferramental externo.

## Fluxo

```
/spec  →  /plan  →  /tasks  →  /implement
 o quê    o como    checklist   execução
```

| Comando | Cria / atualiza | O que faz |
|---|---|---|
| `/spec <descrição>` | `specs/NNNN-slug/spec.md` | O **quê** e o **porquê**: contexto, requisitos (RF-n), critérios de aceite. Faz perguntas bloqueantes; não inventa requisito. |
| `/plan <NNNN\|slug>` | `.../plan.md` | O **como**: estado atual ancorado em `arquivo:linha` (via skill `planejamento-sdd`), abordagem, mudanças por arquivo, verificação. |
| `/tasks <NNNN\|slug>` | `.../tasks.md` | Checklist executável derivado da spec + plano. |
| `/implement <NNNN\|slug>` | código + marca progresso | Executa as tarefas em ordem, roda lint/build, fecha a spec como `done`. |

Etapas podem ser puladas em mudanças triviais, mas o **`spec.md` é o mínimo** — é o contrato do que foi combinado.

## Layout

```
specs/
├─ README.md              # este guia
├─ _templates/            # spec.md · plan.md · tasks.md (base dos comandos)
└─ NNNN-slug/             # uma pasta por feature
   ├─ spec.md
   ├─ plan.md
   └─ tasks.md
```

## Convenções

- **Numeração:** `NNNN` de 4 dígitos, sequencial e independente por repo (`0001`, `0002`…). O `0000-*` é o exemplo vivo.
- **Slug:** kebab-case curto (`validar-email`, `mascara-telefone`).
- **Status** (no frontmatter): `draft` → `approved` → `in-progress` → `done`.

## Features que atravessam os dois repos (cross-cutting)

`customers-host` (host) e `address-remote` (remote) são repos separados. Quando uma feature atravessa os dois:

1. Crie a spec nos **dois** repos com o **mesmo slug**.
2. Preencha `repo_par` no frontmatter apontando para a spec do outro repo.
3. **Dono do contrato = o remote (`address-remote`).** Os tipos `Address` / `CepFieldProps` e o formato do que é consumido via Module Federation são definidos lá; a cópia local em `types/address-remote.ts` **segue** esse contrato. Ao mudar o contrato, a spec dona é a do `address-remote`; a spec deste host referencia.

## Sobre dados pessoais (LGPD)

A POC **não persiste dados** (o `CustomerForm` mantém tudo em memória e descarta ao limpar). Por isso as specs **não têm** seção obrigatória de privacidade. Ao introduzir backend/persistência do cadastro, reative esse gate na spec (base legal, retenção) e submeta a decisão a revisão humana.
