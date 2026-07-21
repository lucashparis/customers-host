---
id: NNNN
titulo: <título curto da feature>
status: draft            # draft | approved | in-progress | done
autor: <nome / e-mail>
data: AAAA-MM-DD
repo: <address-remote | customers-host>
repo_par: —              # caminho da spec par no outro repo, se cross-cutting
---

# NNNN — <Título>

## 1. Contexto / Problema
<Por que essa feature existe? Qual dor ou oportunidade. 2–4 frases. Não descreva a solução aqui.>

## 2. Objetivo & Não-objetivos
**Objetivo:** <o resultado esperado, em 1 frase.>

**Não-objetivos:**
- <o que fica explicitamente de fora>

## 3. Requisitos funcionais
- **RF-1** — <requisito testável, uma frase>
- **RF-2** — <...>

## 4. Critérios de aceite
- [ ] <condição verificável 1>
- [ ] <condição verificável 2>

## 5. Contrato / Interface  *(só se cross-cutting — senão, remova a seção)*
<Props, tipos, eventos, endpoints, URL de manifest MF. Este é o acordo entre os repos.>

```ts
// exemplo de tipo / assinatura
```

## 6. Riscos & dependências
- <risco ou dependência — inclua dependência do outro repo, se houver>
