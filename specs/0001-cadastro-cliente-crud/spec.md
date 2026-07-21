---
id: 0001
titulo: CRUD de clientes (listar, criar, editar, excluir) com store em memória
status: approved
autor: —
data: 2026-07-20
repo: customers-host
repo_par: —
---

# 0001 — CRUD de clientes com store em memória

## 1. Contexto / Problema
Hoje o host só tem um formulário standalone que cadastra **um** cliente e descarta o payload
([customer-form.tsx:57-81](../../components/customer-form.tsx#L57-L81)) — não há como ver, editar ou remover
a base. Antes de investir em backend, queremos validar a UX de gestão de clientes (CRUD completo) como POC
front-end, reaproveitando o formulário e o campo de CEP remoto que já existem.

## 2. Objetivo & Não-objetivos
**Objetivo:** tela de gestão de clientes com CRUD completo (listar, criar, editar, excluir), 100% front-end,
persistindo em memória durante a sessão.

**Não-objetivos:**
- Backend / persistência real — a base some no reload; **não** aciona gate de LGPD por ora (ver `specs/README.md`).
- Alterar o contrato do `address-remote` — o `CepField` é consumido **como está**.
- Busca, ordenação, filtro e paginação na lista.
- Autenticação, multiusuário ou controle de acesso.

## 3. Requisitos funcionais
- **RF-1 (Listar)** — A `/` exibe os clientes numa `<Table>` com colunas **Nome, E-mail, Telefone, Cidade/UF** e uma coluna de **ações** (editar/excluir). A lista **substitui** o formulário standalone de hoje.
- **RF-2 (Estado vazio)** — Com a base vazia, a lista mostra um estado vazio com CTA para cadastrar o primeiro cliente.
- **RF-3 (Criar)** — Botão "Novo cliente" abre um `<Dialog>` com o `CustomerForm` em branco; ao salvar válido, o cliente é adicionado à lista e o Dialog fecha.
- **RF-4 (Editar)** — A ação de editar abre o **mesmo** `CustomerForm` dentro do `<Dialog>`, pré-preenchido com os dados do cliente; ao salvar válido, o registro é atualizado na lista.
- **RF-5 (Excluir)** — A ação de excluir pede confirmação num `<AlertDialog>`; confirmar remove o cliente da lista, cancelar não altera nada.
- **RF-6 (Persistência em memória)** — Store mockado (array em módulo + hook) que sobrevive à navegação dentro da sessão e é descartado no reload. Não é persistência real.
- **RF-7 (Validação — zod + react-hook-form via shadcn `<Form>`)**:
  - **Nome*** — obrigatório, mínimo 2 caracteres.
  - **E-mail*** — obrigatório, formato de e-mail válido e **único** no store (na edição, ignora o próprio registro).
  - **Telefone*** — obrigatório, máscara `(99) 99999-9999`; inválido quando fora de 10–11 dígitos.
  - **CEP*** — obrigatório, exigido preenchido / 8 dígitos **na camada zod do host** (máscara e ViaCEP são responsabilidade do remote).
  - **Número*, Bairro*, Cidade*** — obrigatórios, não-vazio.
  - **Estado*** — obrigatório, `<Select>` com as **27 UFs**.
  - **Logradouro, Complemento** — opcionais.
- **RF-8 (CEP remoto)** — O `CepField` remoto é consumido via Module Federation **sem alterar o contrato**; o preenchimento automático de logradouro/bairro/cidade/estado a partir do CEP continua funcionando dentro do Dialog.
- **RF-9 (Feedback)** — Criar, editar e excluir dão feedback ao usuário via toast (sonner).

## 4. Critérios de aceite
- [ ] Com a base vazia, a `/` mostra o estado vazio e o botão de cadastrar.
- [ ] "Novo cliente" → preencher dados válidos → salvar → o cliente aparece na `<Table>` e o Dialog fecha.
- [ ] Editar um cliente → o Dialog abre pré-preenchido → alterar um campo → salvar → a linha reflete a mudança.
- [ ] Excluir → o `<AlertDialog>` pede confirmação → confirmar remove a linha; cancelar mantém tudo.
- [ ] Cadastrar ou editar com e-mail já usado por **outro** cliente → erro de validação, não salva.
- [ ] Submeter com campo inválido (nome < 2, e-mail inválido, telefone < 10 díg, CEP ≠ 8 díg, Número/Bairro/Cidade vazios, Estado não selecionado) → erros inline, não salva.
- [ ] Digitar um CEP válido no Dialog preenche logradouro/bairro/cidade/estado (remote continua funcionando).
- [ ] Navegar para fora e voltar mantém os clientes; dar reload zera a lista.
- [ ] `npm run lint` passa.

## 5. Riscos & dependências
- **Refactor do `CustomerForm` é a maior mudança:** hoje é standalone, dono do próprio estado e sem zod/RHF (usa `Field` puro, submete exibindo payload — [customer-form.tsx:57-81](../../components/customer-form.tsx#L57-L81)). Passa a ser controlado por props (valores iniciais + `onSubmit` externo + modos criar/editar) sobre shadcn `<Form>`. Risco de regressão no consumo do `CepField` remoto.
- **Onde vivem `maskPhone` e a validação:** `maskPhone` hoje está inline em [customer-form.tsx:49](../../components/customer-form.tsx#L49). Ao mover a validação para zod, decidir no `/plan` onde a máscara e o schema passam a residir (helper puro isolado da UI, conforme CLAUDE.md).
- **Dependência do `address-remote`** no ar para o campo de CEP carregar (mesma dependência da spec 0000).
- **Store em memória:** nada persiste — a decisão de UX precisa ser validada antes de investir em backend. Ao introduzir persistência, reativar o gate de LGPD na spec (base legal, retenção) e submeter a revisão humana.
