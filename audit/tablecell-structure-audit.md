# TableCell States — Inventário Estrutural

> Análise do nó `59139:8710` — secção de documentação de estados do componente `tableCell`.
> Branch `7NdTVS5eKGbB7Qc4z3gvcZ` — Design System V19.03.2026

---

## Estrutura do frame

Frame `Section` — 813×6000px.

Cada row tem 5 instâncias de `tableCell`:
- 1 célula larga (215px) — label / descrição
- 4 células estreitas (40px cada) — variantes de estado

---

## Contagem por grupo semântico

| Grupo Figma | Badge | Data Rows | Header Rows |
|---|---|---|---|
| Group / Header | Positive | 13 | 1 |
| States | Pending | 24 | — |
| State / Pending | Alert | 2 | — |
| Group / States | Negative | 27 | 1 |
| Group / Footer | Informative | 10 | 1 |
| Group / Footer | Edge case | 3 | 1 |
| **Total** | | **79** | **4** |

---

## Notas

- O grupo **Negative** é o mais denso (27 rows) — estados de erro/bloqueio têm mais variações
- O grupo **Alert** tem apenas 2 rows — pode estar incompleto
- **Edge case** existe no Figma mas não está documentado no `status-audit.md`
- A diferença entre grupos sugere que Pending (+15) e Negative (+15) têm estados de CMS ainda por mapear no audit principal
