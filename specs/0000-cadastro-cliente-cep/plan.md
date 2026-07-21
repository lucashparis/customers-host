---
id: 0000
spec: ./spec.md
status: done
data: 2026-07-20
---

# 0000 — Plano técnico (retroativo)

> Documenta o estado **já implementado**, ancorado no código atual. Serve de referência de `plan.md`.

## 1. Estado atual
- [`lib/federation.ts:13-28`](../../lib/federation.ts) — `getFederation()` cria a instância MF (`@module-federation/enhanced/runtime`) apontando o remote `address` pela env `NEXT_PUBLIC_ADDRESS_REMOTE_ENTRY` (fallback `:5001/mf-manifest.json`).
- [`components/remote-cep-field.tsx:19-39`](../../components/remote-cep-field.tsx) — `useEffect` chama `loadRemote('address/mountCepField')` e monta o campo no `containerRef` via bridge; um segundo effect propaga updates de props (`:44-47`); erro de carga vira aviso isolado (`:49-56`).
- [`components/customer-form.tsx:10-21`](../../components/customer-form.tsx) — `dynamic(() => import('./remote-cep-field'), { ssr: false })` evita SSR do campo remoto; `handleAddressFound` (`:66-76`) preenche endereço e foca "Número".
- [`next.config.ts:4-10`](../../next.config.ts) — **sem** plugin de MF (consumo 100% em runtime); Turbopack/Webpack funcionam sem ajuste.
- [`types/address-remote.ts`](../../types/address-remote.ts) — cópia local do contrato do remote.

## 2. Abordagem escolhida
Consumir o remote **100% em runtime** com `@module-federation/enhanced/runtime`, sem plugin no
`next.config.ts`. O campo é montado por uma bridge (raiz React própria do remote), então o host não
compartilha React — só entrega `<div>` + props.

_Alternativas descartadas:_ `NextFederationPlugin`/`nextjs-mf` (App Router "Not Recommended", bugs no Next 15, suporte a Next em fim de vida).

## 3. Mudanças por arquivo
Feature já implementada. `getFederation()` ([`lib/federation.ts`](../../lib/federation.ts)) é o ponto
único de configuração do remote e o util reutilizável para consumir outros exposes no futuro.

## 4. Verificação
- [x] `npm run lint`
- [x] Subir remote em `:5001`, depois `npm run dev` no host → `http://localhost:3000`, digitar `01001-000`, ver endereço preenchido.
- [x] Derrubar o remote → formulário abre com aviso isolado no campo de CEP.
