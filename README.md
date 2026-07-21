# customers-host — Host (Next.js 15 + Module Federation)

Aplicação **host** da POC de microfrontends com **Module Federation 2.0**.
É a tela de **cadastro de cliente** em **Next.js 15 (App Router) + shadcn/ui**.

O campo de **CEP** desta tela **não existe no código deste repositório** — ele é baixado
em tempo de execução do remote [`address-remote`](https://github.com/reufy/address-remote)
(Vite 6 + React 19), que expõe o componente via Module Federation.

```
┌──────────────────────────────┐         runtime loadRemote()          ┌──────────────────────────────┐
│  customers-host  (Next 15)    │  ── http://localhost:5001/ ─────────► │  address-remote  (Vite 6)     │
│  :3000                        │        mf-manifest.json               │  :5001                        │
│                               │                                       │                               │
│  <CustomerForm>               │   mount(<div>, props) ─────────────►  │  expose ./mountCepField       │
│    ...campos...               │                                       │    createRoot → <CepField/>   │
│    <div> ← raiz do remote     │  ◄── onAddressFound(Address) ──────   │    máscara + ViaCEP           │
└──────────────────────────────┘                                       └──────────────────────────────┘
   React do Next (canary, isolado)                          React 19 estável do remote (isolado)
```

---

## Decisão de arquitetura (leia antes de evoluir)

> **Por que este host NÃO usa `@module-federation/nextjs-mf`?**

O caminho "clássico" de MF com Next.js (`NextFederationPlugin`) é hoje a **maior fonte de
incompatibilidade** justamente no Next 15:

- App Router é marcado como **"Not Recommended"** na doc oficial do Module Federation.
- Há **bugs conhecidos no Next 15** (ex.: `NextRouter was not mounted` ao declarar o plugin).
- A equipe do MF **anunciou o fim do suporte a Next.js até o final de 2026**.

Para **não** brigar com o build do Next, o host consome o remote **100% em runtime** com
`@module-federation/enhanced/runtime`:

- Nenhum plugin/patch no [`next.config.ts`](next.config.ts) → **Turbopack e Webpack funcionam** sem ajuste.
- O host só precisa da **URL do manifest** do remote (`mf-manifest.json`).
- Trocar de ambiente (dev/staging/prod) = trocar 1 variável de ambiente.

> **React NÃO é compartilhado (bridge de montagem).** O Next 15 vendoriza um React _canary_;
> compartilhar como singleton com o React estável do remote gera `Incompatible React versions`.
> Por isso o remote expõe `./mountCepField` — uma função que renderiza o CepField em uma **raiz
> React própria** (`createRoot`). O host só fornece um `<div>` e os props; host e remote usam
> versões de React independentes, sem acoplamento. É o padrão robusto para MF entre versões/stacks.

---

## Pré-requisitos

- **Node 20.19+ ou 22.12+**.
- npm (ou pnpm/yarn).
- O **`address-remote` precisa estar no ar** (por padrão em `http://localhost:5001`) para o
  campo de CEP carregar. Veja "Configuração" abaixo para apontar para outro ambiente.

## Como rodar

```bash
# 1) Suba o remote primeiro (no repositório address-remote):
#    cd address-remote && npm install && npm run dev   → http://localhost:5001

# 2) Neste repositório (host):
npm install
npm run dev            # http://localhost:3000
```

Abra **http://localhost:3000**, digite um CEP (ex.: `01001-000`) e veja Logradouro / Bairro /
Cidade / Estado serem preenchidos pelo componente remoto.

> A ordem importa: suba o **remote** antes do **host** para o `mf-manifest.json` existir.
> Se o remote estiver fora do ar, o formulário continua funcionando e o campo de CEP exibe um
> aviso de erro isolado — o app não quebra (ver [`components/remote-cep-field.tsx`](components/remote-cep-field.tsx)).

## Scripts

| Script | O que faz |
|---|---|
| `npm run dev` | Next em modo dev na porta 3000 |
| `npm run build` | Build de produção |
| `npm run start` | Sobe o build de produção na porta 3000 |
| `npm run lint` | ESLint |

## Configuração

O host resolve o remote pela variável de ambiente `NEXT_PUBLIC_ADDRESS_REMOTE_ENTRY`
(fallback: `http://localhost:5001/mf-manifest.json`). Para apontar para staging/prod, defina-a
com a URL do `mf-manifest.json` publicado pelo remote:

```bash
# .env.local
NEXT_PUBLIC_ADDRESS_REMOTE_ENTRY=https://cdn.exemplo.com/address-remote/mf-manifest.json
```

Ver [`lib/federation.ts`](lib/federation.ts).

---

## O contrato entre host e remote

O remote expõe `./CepField` com esta interface (duplicada nos dois repositórios nesta POC —
neste host vive em [`types/address-remote.ts`](types/address-remote.ts)):

```ts
interface Address {
  cep: string; logradouro: string; bairro: string; cidade: string; estado: string
}

interface CepFieldProps {
  value: string
  onChange: (cep: string) => void
  onAddressFound?: (address: Address) => void
  onError?: (message: string) => void
  id?: string; label?: string; disabled?: boolean
}
```

O host controla o `value`, recebe o endereço via `onAddressFound` e preenche
Logradouro / Bairro / Cidade / Estado.

---

## Arquivos-chave (host)

| Papel | Arquivo |
|---|---|
| Init do runtime MF (resolve o remote pela env) | [`lib/federation.ts`](lib/federation.ts) |
| Loader do remote (monta o CepField via bridge) | [`components/remote-cep-field.tsx`](components/remote-cep-field.tsx) |
| Formulário de cadastro | [`components/customer-form.tsx`](components/customer-form.tsx) |
| Contrato de tipos (cópia local) | [`types/address-remote.ts`](types/address-remote.ts) |
| Config do Next (sem plugin de MF) | [`next.config.ts`](next.config.ts) |

---
