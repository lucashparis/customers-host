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

## Convenções de código

Padrões **já praticados** no código — siga-os em toda nova implementação. Onde citado, o arquivo é o exemplo canônico: copie o padrão de lá em vez de reinventar.

**Comentários** — só quando o *porquê* não é óbvio; identificador bem nomeado dispensa comentário, não narre o *o quê*. Bons exemplos de comentário legítimo (explicam uma decisão não-óbvia): [css.d.ts](css.d.ts), [components/remote-cep-field.tsx:41-47](components/remote-cep-field.tsx#L41-L47), [eslint.config.mjs](eslint.config.mjs).

**Guard clauses, não `else`** — trate erro/edge case cedo com `return`/`throw`; nunca aninhe o happy path dentro de `else`. Mantém o código raso e à esquerda. Ver [lib/federation.ts:14](lib/federation.ts#L14), [components/customer-form.tsx:49-55](components/customer-form.tsx#L49-L55).

**Estilo TS** — sem ponto-e-vírgula, aspas simples, 2 espaços, trailing comma em objeto/args multi-linha. `import type { … }` para tipos (ou inline: `import { cva, type VariantProps }`). `import * as React from 'react'`. Alias `@/*` a partir da raiz ([tsconfig.json](tsconfig.json)) — nunca `../../..`. `strict` ligado; não use `any` para fugir de tipo.

**Componentes** — function component com **named export** (`export function CustomerForm()`). Primitivos de UI usam `React.forwardRef` + `displayName` ([components/ui/button.tsx](components/ui/button.tsx)). Props estendem os nativos: `React.ComponentProps<'input'>`, `… & Omit<React.ComponentProps<typeof Input>, 'value' | 'onChange'>`; interface nomeada `XxxProps`. **Contrato de campo controlado:** `onChange: (value: string) => void` — o componente entrega o *valor*, não o evento ([components/ui/field.tsx](components/ui/field.tsx)); reuse `Field` em vez de remontar Label+Input.

**React Compiler é obrigatório** — ligado em [next.config.ts](next.config.ts) (`reactCompiler: true`). Render tem que ser puro: sem mutar props/estado no render, sem efeito colateral no corpo do componente; ponte imperativa vai em `useEffect`/ref ([components/remote-cep-field.tsx](components/remote-cep-field.tsx)). O preset `eslint-plugin-react-hooks` v7 ([eslint.config.mjs](eslint.config.mjs)) é o gate — não desabilite regra sem justificar no código.

**`'use client'`** — só em componente com estado/efeito/interatividade ou que consome o remote ([components/customer-form.tsx](components/customer-form.tsx)). Server Component é o default; `app/layout.tsx` e `app/page.tsx` ficam no servidor. Não espalhe `'use client'` em primitivo que não precisa.

**Estilização** — Tailwind + `cn()` ([lib/utils.ts](lib/utils.ts)) para compor classes. Use **sempre** os tokens semânticos do tema (`bg-background`, `text-muted-foreground`, `border-destructive`, `bg-card`…) de [tailwind.config.ts](tailwind.config.ts) — nunca cor crua (`#fff`, `text-red-500`). Variantes com `cva`. Novo componente shadcn entra em `components/ui/` no mesmo formato (forwardRef + `cn` + tokens).

**Nomenclatura** — Componentes e tipos em PascalCase; funções/variáveis/hooks em camelCase. Arquivo: primitivos em `components/ui/` são lowercase (`input.tsx`); componentes de app em kebab-case (`customer-form.tsx`, `remote-cep-field.tsx`). **Domínio em PT-BR** (`nome`, `email`, `telefone`, `logradouro`, `bairro`, `cidade`, `estado`); **infra/técnico em inglês** (`handleSubmit`, `lookup`, `maskPhone`).

**Helpers puros** — máscara/formatação/validação como função pura, isolada da UI (`maskPhone` em [components/customer-form.tsx:49](components/customer-form.tsx#L49); no remote, `viacep.ts`): normalize dígitos → fatie → formate.

**Erros & async** — `async/await` com `try/catch/finally` e estado de `loading`; no `catch`, estreite `unknown` com `e instanceof Error ? e.message : String(e)` ([components/remote-cep-field.tsx:30-32](components/remote-cep-field.tsx#L30-L32)). Não engula erro — exponha em `error` no campo/tela.

**Antes de fechar** — `npm run lint` tem que passar (é o gate do `/implement`). Não há suíte de testes no projeto hoje; não invente convenção de teste — se for adicionar cobertura, isso nasce de uma spec.
