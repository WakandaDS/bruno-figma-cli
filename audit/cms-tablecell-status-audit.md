# CMS — tableCell `type=status` Audit

> Levantamento de todas as instâncias de `tableCell` com `type=status`.
> Frame: **📍 Novo Produto Cartão**
> Ficheiro: `YoJptWZbcMrZqU31CYz0Dc` — CMS - Card Management System
> Duplicados removidos por `descriptionContent`.

---

| Description | Icon | Color Variable | Notas | Link |
|---|---|---|---|---|
| Contrato válido | `success-medium` | `semantic/positive/color` | | [↗](https://www.figma.com/design/YoJptWZbcMrZqU31CYz0Dc/CMS---Card-Management-System?node-id=7188-150399) |
| Activo | `Success` | — | ⚠️ Sem variável de cor. Nome do ícone inválido (`Success` em vez de `success-medium`) | [↗](https://www.figma.com/design/YoJptWZbcMrZqU31CYz0Dc/CMS---Card-Management-System?node-id=4998-17207) |
| Em Rascunho | `edit-medium` | `semantic/pending/color` | | [↗](https://www.figma.com/design/YoJptWZbcMrZqU31CYz0Dc/CMS---Card-Management-System?node-id=4998-17267) |
| Cancelado | `block-medium` | `semantic/negative/color` | | [↗](https://www.figma.com/design/YoJptWZbcMrZqU31CYz0Dc/CMS---Card-Management-System?node-id=4998-17279) |
| Inactivo com stock | `alert-medium` | `semantic/pending/color` | | [↗](https://www.figma.com/design/YoJptWZbcMrZqU31CYz0Dc/CMS---Card-Management-System?node-id=4998-17302) |
| Inactivo | `block-medium` | `advanced/uploader/background/drag/color` | ⚠️ Token errado — provavelmente devia ser `semantic/negative/color` | [↗](https://www.figma.com/design/YoJptWZbcMrZqU31CYz0Dc/CMS---Card-Management-System?node-id=4998-17314) |
| Inactive | `block-medium` | `semantic/generalContent/color` | ⚠️ Label em inglês — rever. Token possivelmente errado | [↗](https://www.figma.com/design/YoJptWZbcMrZqU31CYz0Dc/CMS---Card-Management-System?node-id=I5136-26285;31356:30226;5155:54371) |

---

## Problemas detectados

- **Activo** — ícone `Success` não segue a convenção `kebab-case-medium`. Sem variável de cor ligada.
- **Inactivo** — variável de cor `advanced/uploader/background/drag/color` é claramente um token errado.
- **Inactive** — label em inglês, inconsistente com o restante. Token `semantic/generalContent/color` não comunica intenção de estado.
