# customers-host — orientações para o Claude Code

**Stack:** Next.js 15 (App Router) + React 19 + shadcn/ui + Module Federation 2.0 (`@module-federation/enhanced/runtime`). Host da tela de **cadastro de cliente** (`:3000`); o campo de CEP é baixado em runtime do remote `address-remote`. Detalhes de arquitetura em [`README.md`](README.md).

## Este repositório usa Spec-Driven Development (SDD)

Toda feature ou mudança relevante nasce de uma **spec** em `specs/`, não direto no código. Fluxo:

```
/spec <descrição>  →  /plan <NNNN>  →  /tasks <NNNN>  →  /implement <NNNN>
```

- Guia e convenções: [`specs/README.md`](specs/README.md).
- Templates: [`specs/_templates/`](specs/_templates/).
- Exemplo vivo (arquitetura atual em formato spec): [`specs/0000-cadastro-cliente-cep/`](specs/0000-cadastro-cliente-cep/).
- Os comandos vivem em [`.claude/commands/`](.claude/commands/).

**Regras do fluxo:** ancore o "estado atual" do plano em `arquivo:linha` reais; não invente requisitos — faça perguntas bloqueantes; não marque uma spec como `done` sem a verificação (lint/build + passo manual) passar.

**Contrato (cross-repo):** o contrato `Address` / `CepFieldProps` é **do `address-remote`**; a cópia local [`types/address-remote.ts`](types/address-remote.ts) apenas o segue. Mudança de contrato começa por uma spec no `address-remote`, e a spec deste host referencia via `repo_par`.

**Nota:** POC sem persistência de dados — o formulário mantém tudo em memória e descarta. Sem gate de LGPD nas specs por ora (ver `specs/README.md`).
