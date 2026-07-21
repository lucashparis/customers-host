---
id: 0000
titulo: Cadastro de cliente com CEP remoto (Module Federation)
status: done
autor: reufy
data: 2026-07-20
repo: customers-host
repo_par: ../../../address-remote/specs/0000-cep-remote-field/spec.md
---

# 0000 — Cadastro de cliente com CEP remoto

> **Exemplo vivo.** Esta spec documenta, em formato SDD, a feature que **já existe** no repositório.
> Serve de referência de como preencher `spec.md`. Cross-cutting com o remote — ver `repo_par`.

## 1. Contexto / Problema
Precisamos de uma tela de cadastro de cliente (dados pessoais + endereço) em Next.js 15. O campo de
CEP é responsabilidade de outro time/repo (`address-remote`) e deve ser **baixado em runtime** via
Module Federation — sem existir no código deste host — para permitir evolução e deploy independentes.

## 2. Objetivo & Não-objetivos
**Objetivo:** formulário de cadastro que consome o campo de CEP remoto e preenche o endereço a partir
do resultado, degradando com elegância se o remote estiver fora do ar.

**Não-objetivos:**
- Persistir o cadastro (POC: o payload é só exibido em memória).
- Implementar o campo de CEP aqui (é do remote).

## 3. Requisitos funcionais
- **RF-1** — Formulário com dados pessoais (nome, e-mail, telefone) e endereço.
- **RF-2** — O campo de CEP é carregado do remote em runtime (`address/mountCepField`), sem SSR.
- **RF-3** — Ao receber `onAddressFound`, preenche logradouro/bairro/cidade/estado e foca "Número".
- **RF-4** — Se o remote estiver indisponível, exibe aviso isolado e o resto do formulário continua funcional.
- **RF-5** — O ambiente do remote é configurável por env (`NEXT_PUBLIC_ADDRESS_REMOTE_ENTRY`).

## 4. Critérios de aceite
- [x] Digitar `01001-000` preenche os campos de endereço e move o foco para "Número".
- [x] Com o remote fora do ar, o formulário abre e mostra aviso no lugar do campo de CEP.
- [x] Trocar de ambiente (dev/staging/prod) = trocar 1 variável de ambiente.

## 5. Contrato / Interface
Consome o contrato **dono do `address-remote`** (ver `repo_par`). Cópia local que **segue** o contrato: [`types/address-remote.ts`](../../types/address-remote.ts). Não redefinir aqui — mudanças começam na spec do remote.

## 6. Riscos & dependências
- **Depende do `address-remote`** no ar (por padrão `:5001`) para o campo carregar.
- React canary do Next não pode ser compartilhado com o remote → resolvido pela bridge de montagem do remote (host só fornece um `<div>` e os props).
