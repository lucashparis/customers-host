---
description: Cria uma nova spec (specs/NNNN-slug/spec.md) a partir do template, no fluxo SDD deste repo.
argument-hint: <descrição curta da feature>
---

Você vai criar uma nova **spec** seguindo o fluxo Spec-Driven Development deste repositório (ver `specs/README.md`).

Descrição da feature: **$ARGUMENTS**

Passos:
1. Leia `specs/README.md` (convenções) e `specs/_templates/spec.md` (template).
2. Descubra o próximo número: liste as pastas `specs/NNNN-*`, pegue o maior `NNNN` e some 1 (zero-padded, 4 dígitos). Se só existir `0000-*`, o próximo é `0001`.
3. Derive um `slug` kebab-case curto a partir da descrição.
4. Crie `specs/NNNN-slug/spec.md` copiando o template e preenchendo o que der com base na descrição.
5. **Não invente requisitos.** Onde faltar informação essencial (regra de negócio, critério de aceite, contrato), faça **perguntas bloqueantes** ao usuário antes de finalizar — uma spec boa é executável por outro dev sem precisar perguntar nada.
6. Preencha `data` com a data de hoje, `status: draft`, `autor` com o usuário atual e `repo` com o nome deste repositório.
7. Se a feature atravessa o outro repo (host ⇄ remote), avise e oriente a criar a spec par com o **mesmo slug**, preenchendo `repo_par`.

Ao final, mostre o caminho criado e um resumo dos requisitos. **Não** gere `plan.md`/`tasks.md` aqui — isso é `/plan` e `/tasks`.
