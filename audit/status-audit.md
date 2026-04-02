# Status Copy Audit — `tableCell.status`

> Auditoria do vocabulário visual dos estados para o DS.
> Análise feita por produto (MPPS → CMS) com comparação final.
> Fonte: branch `7NdTVS5eKGbB7Qc4z3gvcZ` — Design System V16.03.2026

---

## Contexto dos produtos

**MPPS** — Multi-Protocol Payment System. Plataforma de ordens de pagamento para Middleoffice e Backoffice de instituições financeiras. Utilizadores: operadores internos do banco. Tem fluxo de aprovação em cadeia com assinaturas formais e devoluções. Scope: Worldwide.

**CMS** — Card Management System. Plataforma de gestão de cartões bancários para Middleoffice e Backoffice. Utilizadores: operadores internos do banco. Gere o ciclo de vida dos cartões desde emissão até encerramento. Scope: Worldwide. PoC em curso.

---

## Convenções

- Labels em PT, descriptions em EN
- Sentence case — só a primeira letra em maiúscula
- Sem pontuação no final das descriptions
- Máx. 21 caracteres no label (acima trunca com `...`)

---

## 🟢 Positive — `success-medium`

| Label | Chars | Icon | Description | MPPS | CMS | Notas |
|---|---|---|---|---|---|---|
| `Normal` | 6 | `success-medium` | Card is active and operating without restrictions | — | ✅ | Exclusivo CMS |
| `Aceite` | 6 | `success-medium` | — | ✅ | — | Exclusivo MPPS — pedido aceite por aprovador |
| `Concluída` | 9 | `success-medium` | — | ✅ | — | Estado final — processo encerrado com sucesso |
| `Arquivada` | 9 | `success-medium` | — | ✅ | — | Registo encerrado e guardado para histórico |

---

## 🟡 Pending — `clock-medium`

| Label | Chars | Icon | Description | MPPS | CMS | Notas |
|---|---|---|---|---|---|---|
| `Aguarda Activação` | 18 | `clock-medium` | Card is ready but has not yet been activated | — | ✅ | |
| `Aguarda PIN ID` | 14 | `clock-medium` | Awaiting PIN assignment before activation | — | ✅ | |
| `Aguarda Envio` | 13 | `clock-medium` | Card has been issued and is awaiting physical delivery | — | ✅ | |
| `Activável em ATM` | 17 | `clock-medium` | Card can be activated at an ATM | — | ✅ | |
| `Atribuição em Curso` | 20 | `clock-medium` | Card is in the process of being assigned to a cardholder | — | ✅ | |
| `Aguarda Aprovação` | 18 | `clock-medium` | — | ✅ | — | Exclusivo MPPS — ordem aguarda aprovador |
| `Pendente` | 8 | `clock-medium` | — | ✅ | — | A confirmar se é redundante com Aguarda Aprovação |
| `Pendente de assinatura` | 23 ⚠️ | `clock-medium` | — | ✅ | — | Excede 21 chars — label a rever |
| `Em curso` | 8 | `clock-medium` | — | ✅ | — | Ordem em processamento activo |

---

## 🔵 Alert — `alert-medium`

| Label | Chars | Icon | Description | MPPS | CMS | Notas |
|---|---|---|---|---|---|---|
| `Expirado` | 8 | `alert-medium` | — | ✅ | — | Ordem expirou por tempo esgotado |
| *(placeholder)* | — | — | — | — | — | Header sem label — por preencher |

---

## 🔴 Negative — `block-medium` / `error-medium`

| Label | Chars | Icon | Description | MPPS | CMS | Notas |
|---|---|---|---|---|---|---|
| `Anulado` | 7 | `block-medium` | Card has been permanently cancelled | — | ✅ | |
| `Bloqueado` | 9 | `block-medium` | Card is blocked and cannot be used | — | ✅ | |
| `Capturado` | 9 | `block-medium` | Card was retained by a payment terminal | — | ✅ | |
| `Inactivo Lista Negra` | 21 | `block-medium` | Card is inactive and added to the blacklist | — | ✅ | |
| `Capturado CA` | 12 | `block-medium` | Card was retained by a cash advance terminal | — | ✅ | |
| `Capturado para Devolução` | 24 ⚠️ | `block-medium` | Card was retained and flagged for return to issuer | — | ✅ | Excede 21 chars |
| `Capturado Lista Negra` | 21 | `block-medium` | Card was retained due to blacklist status | — | ✅ | |
| `Erro na ativação` | 17 | `error-medium` | An error occurred during the activation process | — | ✅ | |
| `Erro na anulação` | 17 | `error-medium` | An error occurred during the cancellation process | — | ✅ | |
| `PIN bloqueado` | 13 | `error-medium` | PIN has been blocked after repeated failed attempts | — | ✅ | |
| `Rejeitado` | 9 | `error-medium` | — | ✅ | — | Rejeição automática do sistema |
| `Recusado` | 8 | `block-medium` | — | ✅ | — | Recusa deliberada por aprovador humano |

---

## 🔵 Informative — `alert-medium`

| Label | Chars | Icon | Description | MPPS | CMS | Notas |
|---|---|---|---|---|---|---|
| `Perdido` | 7 | `alert-medium` | Card has been reported as lost | — | ✅ | |
| `Roubado` | 7 | `alert-medium` | Card has been reported as stolen | — | ✅ | |
| `Danificado` | 10 | `alert-medium` | Card has been reported as damaged | — | ✅ | |

---

## ⚠️ Pendências

- [ ] `Pendente de assinatura` — 23 chars, excede limite. Rever label
- [ ] `Capturado para Devolução` — 24 chars, excede limite. Rever label
- [ ] `Pendente` vs `Aguarda Aprovação` — confirmar se são estados distintos no MPPS
- [ ] `Aceite`, `Concluída`, `Arquivada` — descriptions em falta
- [ ] `Expirado` — description em falta
- [ ] `Rejeitado`, `Recusado` — descriptions em falta
- [ ] `Em curso` — description em falta
- [ ] Grupo Alert — header e estado em falta por preencher
- [ ] `Concluída` — ícone a confirmar (não é `success-medium` padrão)
