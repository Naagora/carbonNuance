# Relatório do tema da Nuance

Gerado por `scripts/build-theme.mjs` a partir de `tokens/figma-theme.tsv` (228 variáveis de cor) e dos temas oficiais do `@carbon/themes`.

| Tema | Sobrescritos | Iguais ao Carbon |
|---|---|---|
| White | 119 | 79 |
| Gray 10 | 119 | 79 |
| Gray 90 | 130 | 68 |
| Gray 100 | 130 | 68 |

## Variáveis do Figma mapeadas por nome (conferir)

O nome no Figma difere do nome do token no Carbon só na ordem ou na grafia:

- `Status/status-yellow-stroke` → `status-yellow-outline`
- `Status/status-orange-stroke` → `status-orange-outline`
- `Support/support-undefined` → `support-caution-undefined`
- `Notification/notification-info-background` → `notification-background-info`
- `Notification/notification-success-background` → `notification-background-success`
- `Notification/notification-error-background` → `notification-background-error`
- `Notification/notification-warning-background` → `notification-background-warning`
- `Tag/Blue/tag-border-operational` → `tag-border-blue`
- `Tag/Cyan/tag-border-operational` → `tag-border-cyan`
- `Tag/Teal/tag-border-operational` → `tag-border-teal`
- `Tag/Green/tag-border-operational` → `tag-border-green`
- `Tag/Purple/tag-border-operational` → `tag-border-purple`
- `Tag/Magenta/tag-border-operational` → `tag-border-magenta`
- `Tag/Red/tag-border-operational` → `tag-border-red`
- `Tag/Orange/tag-border-operational` → `tag-border-orange`
- `Tag/Yellow/tag-border-operational` → `tag-border-yellow`
- `Tag/Gray/tag-border-operational` → `tag-border-gray`
- `Tag/Cool gray/tag-border-operational` → `tag-border-cool-gray`
- `Tag/Warm gray/tag-border-operational` → `tag-border-warm-gray`

## Variáveis do Figma sem token correspondente no Carbon (não aplicadas)

- `Layer/layer-background-00` → `layer-background-00`
- `Notification/notification-info-border` → `notification-info-border`
- `Notification/notification-success-border` → `notification-success-border`
- `Notification/notification-error-border` → `notification-error-border`
- `Notification/notification-warning-border` → `notification-warning-border`
- `Tag/Blue/tag-icon` → `tag-icon-blue`
- `Tag/Cyan/tag-icon` → `tag-icon-cyan`
- `Tag/Teal/tag-icon` → `tag-icon-teal`
- `Tag/Green/tag-icon` → `tag-icon-green`
- `Tag/Purple/tag-icon` → `tag-icon-purple`
- `Tag/Magenta/tag-icon` → `tag-icon-magenta`
- `Tag/Red/tag-icon` → `tag-icon-red`
- `Tag/Orange/tag-background` → `tag-background-orange`
- `Tag/Orange/tag-color` → `tag-color-orange`
- `Tag/Orange/tag-hover` → `tag-hover-orange`
- `Tag/Orange/tag-icon` → `tag-icon-orange`
- `Tag/Orange/tag-border-operational` → `tag-border-orange`
- `Tag/Yellow/tag-background` → `tag-background-yellow`
- `Tag/Yellow/tag-color` → `tag-color-yellow`
- `Tag/Yellow/tag-hover` → `tag-hover-yellow`
- `Tag/Yellow/tag-icon` → `tag-icon-yellow`
- `Tag/Yellow/tag-border-operational` → `tag-border-yellow`
- `Tag/Gray/tag-icon` → `tag-icon-gray`
- `Tag/Cool gray/tag-icon` → `tag-icon-cool-gray`
- `Tag/Warm gray/tag-icon` → `tag-icon-warm-gray`
- `Tag/High contrast/tag-background` → `tag-background-high-contrast`
- `Tag/High contrast/tag-color` → `tag-color-high-contrast`
- `Tag/High contrast/tag-hover` → `tag-hover-high-contrast`
- `Tag/High contrast/tag-icon` → `tag-icon-high-contrast`
- `AI/AI skeleton/AI-skeleton-element` → `ai-skeleton-element`

## Tokens do Carbon sem variável no Figma (ficam com o valor oficial do Carbon)

`ai-popover-background`, `ai-popover-caret-bottom`, `ai-popover-caret-bottom-background`, `ai-popover-caret-bottom-background-actions`, `ai-popover-caret-center`, `ai-popover-shadow-outer-01`, `ai-popover-shadow-outer-02`, `ai-skeleton-element-background`, `chat-bubble-agent-text`, `chat-bubble-border`, `chat-bubble-user`, `chat-bubble-user-text`, `chat-button`, `chat-button-active`, `chat-button-hover`, `chat-button-selected`, `chat-button-text-hover`, `chat-button-text-selected`, `chat-header-text`, `chat-prompt-text`, `content-switcher-background`, `content-switcher-background-hover`, `content-switcher-selected`, `layer-background-03`, `notification-action-tertiary-inverse-active`, `notification-action-tertiary-inverse-text-on-color-disabled`, `shadow`, `status-accessibility-background`, `syntax-angle-bracket`, `syntax-annotation`, `syntax-arithmetic-operator`, `syntax-atom`, `syntax-attribute`, `syntax-attribute-name`, `syntax-attribute-value`, `syntax-bitwise-operator`, `syntax-block-comment`, `syntax-bool`, `syntax-brace`, `syntax-bracket`, `syntax-character`, `syntax-class-name`, `syntax-color`, `syntax-comment`, `syntax-compare-operator`, `syntax-constant`, `syntax-content`, `syntax-content-separator`, `syntax-control-keyword`, `syntax-control-operator`, `syntax-definition`, `syntax-definition-keyword`, `syntax-definition-operator`, `syntax-deleted`, `syntax-deref-operator`, `syntax-doc-comment`, `syntax-doc-string`, `syntax-document-meta`, `syntax-emphasis`, `syntax-escape`, `syntax-float`, `syntax-function`, `syntax-heading`, `syntax-heading-1`, `syntax-heading-2`, `syntax-heading-3`, `syntax-heading-4`, `syntax-heading-5`, `syntax-heading-6`, `syntax-inserted`, `syntax-integer`, `syntax-invalid`, `syntax-keyword`, `syntax-label-name`, `syntax-line-comment`, `syntax-link`, `syntax-list`, `syntax-literal`, `syntax-local`, `syntax-logic-operator`, `syntax-macro-name`, `syntax-meta`, `syntax-modifier`, `syntax-module-keyword`, `syntax-monospace`, `syntax-name`, `syntax-namespace`, `syntax-null`, `syntax-number`, `syntax-operator`, `syntax-operator-keyword`, `syntax-paren`, `syntax-processing-instruction`, `syntax-property-name`, `syntax-punctuation`, `syntax-quote`, `syntax-regexp`, `syntax-self`, `syntax-separator`, `syntax-special`, `syntax-special-string`, `syntax-square-bracket`, `syntax-standard`, `syntax-strikethrough`, `syntax-string`, `syntax-strong`, `syntax-tag`, `syntax-tag-name`, `syntax-type`, `syntax-type-name`, `syntax-type-operator`, `syntax-unit`, `syntax-update-operator`, `syntax-url`, `syntax-variable`, `syntax-variable-name`

## Sobrescritas por tema

### White

| Token | Figma | Carbon |
|---|---|---|
| `background-hover` | `#908d881f` | `rgba(141, 141, 141, 0.12)` |
| `background-active` | `#908d8880` | `rgba(141, 141, 141, 0.5)` |
| `background-selected` | `#908d8833` | `rgba(141, 141, 141, 0.2)` |
| `background-selected-hover` | `#908d8852` | `rgba(141, 141, 141, 0.32)` |
| `background-inverse` | `var(--brand-gray-80, #383939)` | `#393939` |
| `background-brand` | `var(--brand-blue-60, #1f72c1)` | `#0f62fe` |
| `layer-background-01` | `var(--brand-gray-10, #f4f4f4)` | `#ffffff` |
| `layer-background-02` | `#ffffff` | `#f4f4f4` |
| `layer-hover-01` | `var(--brand-gray-10-hover, #efe7dc)` | `#e8e8e8` |
| `layer-hover-02` | `var(--brand-gray-10-hover, #efe7dc)` | `#e8e8e8` |
| `layer-hover-03` | `var(--brand-gray-10-hover, #efe7dc)` | `#e8e8e8` |
| `layer-active-01` | `var(--brand-gray-30, #c1c7cd)` | `#c6c6c6` |
| `layer-active-02` | `var(--brand-gray-30, #c1c7cd)` | `#c6c6c6` |
| `layer-active-03` | `var(--brand-gray-30, #c1c7cd)` | `#c6c6c6` |
| `layer-selected-01` | `var(--brand-gray-20, #dde1e6)` | `#e0e0e0` |
| `layer-selected-02` | `var(--brand-gray-20, #dde1e6)` | `#e0e0e0` |
| `layer-selected-03` | `var(--brand-gray-20, #dde1e6)` | `#e0e0e0` |
| `layer-selected-hover-01` | `var(--brand-gray-20-hover, #d7d0c7)` | `#d1d1d1` |
| `layer-selected-hover-02` | `var(--brand-gray-20-hover, #d7d0c7)` | `#d1d1d1` |
| `layer-selected-hover-03` | `var(--brand-gray-20-hover, #d7d0c7)` | `#d1d1d1` |
| `layer-selected-inverse` | `var(--brand-gray-100, #151719)` | `#161616` |
| `layer-selected-disabled` | `var(--brand-gray-50, #878d96)` | `#8d8d8d` |
| `layer-accent-01` | `var(--brand-gray-20, #dde1e6)` | `#e0e0e0` |
| `layer-accent-02` | `var(--brand-gray-20, #dde1e6)` | `#e0e0e0` |
| `layer-accent-03` | `var(--brand-gray-20, #dde1e6)` | `#e0e0e0` |
| `layer-accent-hover-01` | `var(--brand-gray-20-hover, #d7d0c7)` | `#d1d1d1` |
| `layer-accent-hover-02` | `var(--brand-gray-20-hover, #d7d0c7)` | `#d1d1d1` |
| `layer-accent-hover-03` | `var(--brand-gray-20-hover, #d7d0c7)` | `#d1d1d1` |
| `layer-accent-active-01` | `var(--brand-gray-40, #a2a9b0)` | `#a8a8a8` |
| `layer-accent-active-02` | `var(--brand-gray-40, #a2a9b0)` | `#a8a8a8` |
| `layer-accent-active-03` | `var(--brand-gray-40, #a2a9b0)` | `#a8a8a8` |
| `field-hover-01` | `var(--brand-gray-10-hover, #efe7dc)` | `#e8e8e8` |
| `field-hover-02` | `var(--brand-gray-10-hover, #efe7dc)` | `#e8e8e8` |
| `field-hover-03` | `var(--brand-gray-10-hover, #efe7dc)` | `#e8e8e8` |
| `border-subtle-00` | `var(--brand-gray-20, #dde1e6)` | `#e0e0e0` |
| `border-subtle-01` | `var(--brand-gray-30, #c1c7cd)` | `#c6c6c6` |
| `border-subtle-02` | `var(--brand-gray-20, #dde1e6)` | `#e0e0e0` |
| `border-subtle-03` | `var(--brand-gray-30, #c1c7cd)` | `#c6c6c6` |
| `border-subtle-selected-01` | `var(--brand-gray-30, #c1c7cd)` | `#c6c6c6` |
| `border-subtle-selected-02` | `var(--brand-gray-30, #c1c7cd)` | `#c6c6c6` |
| `border-subtle-selected-03` | `var(--brand-gray-30, #c1c7cd)` | `#c6c6c6` |
| `border-strong-01` | `var(--brand-gray-50, #878d96)` | `#8d8d8d` |
| `border-strong-02` | `var(--brand-gray-50, #878d96)` | `#8d8d8d` |
| `border-strong-03` | `var(--brand-gray-50, #878d96)` | `#8d8d8d` |
| `border-tile-01` | `var(--brand-gray-30, #c1c7cd)` | `#c6c6c6` |
| `border-tile-02` | `var(--brand-gray-40, #a2a9b0)` | `#a8a8a8` |
| `border-tile-03` | `var(--brand-gray-30, #c1c7cd)` | `#c6c6c6` |
| `border-inverse` | `var(--brand-gray-100, #151719)` | `#161616` |
| `border-disabled` | `var(--brand-gray-30, #c1c7cd)` | `#c6c6c6` |
| `border-interactive` | `var(--brand-blue-60, #1f72c1)` | `#0f62fe` |
| `text-primary` | `var(--brand-gray-100, #151719)` | `#161616` |
| `text-secondary` | `var(--brand-gray-70, #4d5358)` | `#525252` |
| `text-placeholder` | `var(--brand-gray-40, #a2a9b0)` | `rgba(22, 22, 22, 0.4)` |
| `text-on-color-disabled` | `var(--brand-gray-50, #878d96)` | `#8d8d8d` |
| `text-helper` | `var(--brand-gray-60, #697077)` | `#6f6f6f` |
| `text-disabled` | `#15171940` | `rgba(22, 22, 22, 0.25)` |
| `link-primary` | `var(--brand-blue-60, #1f72c1)` | `#0f62fe` |
| `link-primary-hover` | `var(--brand-blue-70, #01559a)` | `#0043ce` |
| `link-secondary` | `var(--brand-blue-70, #01559a)` | `#0043ce` |
| `link-inverse` | `var(--brand-blue-40, #82acda)` | `#78a9ff` |
| `link-inverse-hover` | `var(--brand-blue-30, #aec9e7)` | `#a6c8ff` |
| `icon-primary` | `var(--brand-gray-100, #151719)` | `#161616` |
| `icon-secondary` | `var(--brand-gray-70, #4d5358)` | `#525252` |
| `icon-on-color-disabled` | `var(--brand-gray-50, #878d96)` | `#8d8d8d` |
| `icon-interactive` | `var(--brand-blue-60, #1f72c1)` | `#0f62fe` |
| `icon-disabled` | `#15171940` | `rgba(22, 22, 22, 0.25)` |
| `button-primary` | `var(--brand-blue-60, #1f72c1)` | `#0f62fe` |
| `button-primary-hover` | `var(--brand-blue-60-hover, #0b62ad)` | `#0050e6` |
| `button-primary-active` | `var(--brand-blue-80, #033d70)` | `#002d9c` |
| `button-secondary` | `var(--brand-gray-80, #383939)` | `#393939` |
| `button-secondary-active` | `var(--brand-gray-60, #697077)` | `#6f6f6f` |
| `button-tertiary` | `var(--brand-blue-60, #1f72c1)` | `#0f62fe` |
| `button-tertiary-hover` | `var(--brand-blue-60-hover, #0b62ad)` | `#0050e6` |
| `button-tertiary-active` | `var(--brand-blue-80, #033d70)` | `#002d9c` |
| `button-danger-hover` | `#b81922` | `#b81921` |
| `button-separator` | `var(--brand-gray-20, #dde1e6)` | `#e0e0e0` |
| `button-disabled` | `var(--brand-gray-30, #c1c7cd)` | `#c6c6c6` |
| `status-blue` | `var(--brand-blue-70, #01559a)` | `#0043ce` |
| `status-gray` | `var(--brand-gray-70, #4d5358)` | `#6f6f6f` |
| `support-info` | `var(--brand-blue-70, #01559a)` | `#0043ce` |
| `support-info-inverse` | `var(--brand-blue-50, #568fce)` | `#4589ff` |
| `focus` | `var(--brand-blue-60, #1f72c1)` | `#0f62fe` |
| `interactive` | `var(--brand-blue-60, #1f72c1)` | `#0f62fe` |
| `highlight` | `var(--brand-blue-20, #d5e2f2)` | `#d0e2ff` |
| `toggle-off` | `var(--brand-gray-50, #878d96)` | `#8d8d8d` |
| `skeleton-element` | `var(--brand-gray-30, #c1c7cd)` | `#c6c6c6` |
| `skeleton-background` | `var(--brand-gray-10-hover, #efe7dc)` | `#e8e8e8` |
| `notification-background-info` | `var(--brand-blue-10, #f0f5fa)` | `#edf5ff` |
| `notification-action-tertiary-inverse-text` | `#121619` | `#161616` |
| `notification-action-tertiary-inverse-hover` | `var(--brand-gray-10-hover, #efe7dc)` | `#f4f4f4` |
| `tag-background-blue` | `var(--brand-blue-20, #d5e2f2)` | `#d0e2ff` |
| `tag-color-blue` | `var(--brand-blue-70, #01559a)` | `#0043ce` |
| `tag-hover-blue` | `var(--brand-blue-20-hover, #bed4ec)` | `#b8d3ff` |
| `tag-border-blue` | `var(--brand-blue-40, #82acda)` | `#78a9ff` |
| `tag-background-gray` | `var(--brand-gray-20, #dde1e6)` | `#e0e0e0` |
| `tag-color-gray` | `var(--brand-gray-100, #151719)` | `#161616` |
| `tag-hover-gray` | `var(--brand-gray-20-hover, #d7d0c7)` | `#d1d1d1` |
| `tag-border-gray` | `var(--brand-gray-40, #a2a9b0)` | `#a8a8a8` |
| `tag-background-warm-gray` | `var(--brand-gold-20, #f5ddb7)` | `#e5e0df` |
| `tag-color-warm-gray` | `var(--brand-gold-100, #1b150d)` | `#171414` |
| `tag-hover-warm-gray` | `var(--brand-gold-20-hover, #e7cda4)` | `#d8d0cf` |
| `tag-border-warm-gray` | `var(--brand-gold-40, #ceb080)` | `#ada8a8` |
| `ai-inner-shadow` | `#568fce1a` | `rgba(69, 137, 255, 0.1)` |
| `ai-aura-start` | `#568fce1a` | `rgba(69, 137, 255, 0.1)` |
| `ai-aura-start-sm` | `#568fce29` | `rgba(69, 137, 255, 0.16)` |
| `ai-border-strong` | `var(--brand-blue-50, #568fce)` | `#4589ff` |
| `ai-border-start` | `#aec9e7a3` | `rgba(166, 200, 255, 0.64)` |
| `ai-border-end` | `var(--brand-blue-40, #82acda)` | `#78a9ff` |
| `ai-drop-shadow` | `#1f72c11a` | `rgba(15, 98, 254, 0.1)` |
| `ai-aura-hover-background` | `var(--brand-blue-10, #f0f5fa)` | `#edf5ff` |
| `ai-aura-hover-start` | `#568fce52` | `rgba(69, 137, 255, 0.32)` |
| `ai-overlay` | `#02173080` | `rgba(0, 17, 65, 0.5)` |
| `ai-skeleton-background` | `var(--brand-blue-20, #d5e2f2)` | `#d0e2ff` |
| `chat-prompt-border-end` | `var(--brand-gray-10, #f4f4f4)` | `rgba(244, 244, 244, 0)` |
| `chat-avatar-bot` | `var(--brand-blue-60, #1f72c1)` | `#6f6f6f` |
| `chat-avatar-agent` | `var(--brand-gray-100, #151719)` | `#393939` |
| `chat-avatar-user` | `var(--brand-gray-100, #151719)` | `#0f62fe` |
| `logo-primary` | `var(--brand-gray-100, #151719)` | `—` |
| `logo-accent` | `var(--brand-blue-60, #1f72c1)` | `—` |

### Gray 10

| Token | Figma | Carbon |
|---|---|---|
| `background-hover` | `#908d881f` | `rgba(141, 141, 141, 0.12)` |
| `background-active` | `#908d8880` | `rgba(141, 141, 141, 0.5)` |
| `background-selected` | `#908d8833` | `rgba(141, 141, 141, 0.2)` |
| `background-selected-hover` | `#908d8852` | `rgba(141, 141, 141, 0.32)` |
| `background-inverse` | `var(--brand-gray-80, #383939)` | `#393939` |
| `background-brand` | `var(--brand-blue-60, #1f72c1)` | `#0f62fe` |
| `layer-background-01` | `#ffffff` | `#f4f4f4` |
| `layer-background-02` | `var(--brand-gray-10, #f4f4f4)` | `#ffffff` |
| `layer-hover-01` | `var(--brand-gray-10-hover, #efe7dc)` | `#e8e8e8` |
| `layer-hover-02` | `var(--brand-gray-10-hover, #efe7dc)` | `#e8e8e8` |
| `layer-hover-03` | `var(--brand-gray-10-hover, #efe7dc)` | `#e8e8e8` |
| `layer-active-01` | `var(--brand-gray-30, #c1c7cd)` | `#c6c6c6` |
| `layer-active-02` | `var(--brand-gray-30, #c1c7cd)` | `#c6c6c6` |
| `layer-active-03` | `var(--brand-gray-30, #c1c7cd)` | `#c6c6c6` |
| `layer-selected-01` | `var(--brand-gray-20, #dde1e6)` | `#e0e0e0` |
| `layer-selected-02` | `var(--brand-gray-20, #dde1e6)` | `#e0e0e0` |
| `layer-selected-03` | `var(--brand-gray-20, #dde1e6)` | `#e0e0e0` |
| `layer-selected-hover-01` | `var(--brand-gray-20-hover, #d7d0c7)` | `#d1d1d1` |
| `layer-selected-hover-02` | `var(--brand-gray-20-hover, #d7d0c7)` | `#d1d1d1` |
| `layer-selected-hover-03` | `var(--brand-gray-20-hover, #d7d0c7)` | `#d1d1d1` |
| `layer-selected-inverse` | `var(--brand-gray-100, #151719)` | `#161616` |
| `layer-selected-disabled` | `var(--brand-gray-50, #878d96)` | `#8d8d8d` |
| `layer-accent-01` | `var(--brand-gray-20, #dde1e6)` | `#e0e0e0` |
| `layer-accent-02` | `var(--brand-gray-20, #dde1e6)` | `#e0e0e0` |
| `layer-accent-03` | `var(--brand-gray-20, #dde1e6)` | `#e0e0e0` |
| `layer-accent-hover-01` | `var(--brand-gray-20-hover, #d7d0c7)` | `#d1d1d1` |
| `layer-accent-hover-02` | `var(--brand-gray-20-hover, #d7d0c7)` | `#d1d1d1` |
| `layer-accent-hover-03` | `var(--brand-gray-20-hover, #d7d0c7)` | `#d1d1d1` |
| `layer-accent-active-01` | `var(--brand-gray-40, #a2a9b0)` | `#a8a8a8` |
| `layer-accent-active-02` | `var(--brand-gray-40, #a2a9b0)` | `#a8a8a8` |
| `layer-accent-active-03` | `var(--brand-gray-40, #a2a9b0)` | `#a8a8a8` |
| `field-hover-01` | `var(--brand-gray-10-hover, #efe7dc)` | `#e8e8e8` |
| `field-hover-02` | `var(--brand-gray-10-hover, #efe7dc)` | `#e8e8e8` |
| `field-hover-03` | `var(--brand-gray-10-hover, #efe7dc)` | `#e8e8e8` |
| `border-subtle-00` | `var(--brand-gray-30, #c1c7cd)` | `#c6c6c6` |
| `border-subtle-01` | `var(--brand-gray-20, #dde1e6)` | `#e0e0e0` |
| `border-subtle-02` | `var(--brand-gray-30, #c1c7cd)` | `#c6c6c6` |
| `border-subtle-03` | `var(--brand-gray-20, #dde1e6)` | `#e0e0e0` |
| `border-subtle-selected-01` | `var(--brand-gray-30, #c1c7cd)` | `#c6c6c6` |
| `border-subtle-selected-02` | `var(--brand-gray-30, #c1c7cd)` | `#c6c6c6` |
| `border-subtle-selected-03` | `var(--brand-gray-30, #c1c7cd)` | `#c6c6c6` |
| `border-strong-01` | `var(--brand-gray-50, #878d96)` | `#8d8d8d` |
| `border-strong-02` | `var(--brand-gray-50, #878d96)` | `#8d8d8d` |
| `border-strong-03` | `var(--brand-gray-50, #878d96)` | `#8d8d8d` |
| `border-tile-01` | `var(--brand-gray-40, #a2a9b0)` | `#a8a8a8` |
| `border-tile-02` | `var(--brand-gray-30, #c1c7cd)` | `#c6c6c6` |
| `border-tile-03` | `var(--brand-gray-40, #a2a9b0)` | `#a8a8a8` |
| `border-inverse` | `var(--brand-gray-100, #151719)` | `#161616` |
| `border-disabled` | `var(--brand-gray-30, #c1c7cd)` | `#c6c6c6` |
| `border-interactive` | `var(--brand-blue-60, #1f72c1)` | `#0f62fe` |
| `text-primary` | `var(--brand-gray-100, #151719)` | `#161616` |
| `text-secondary` | `var(--brand-gray-70, #4d5358)` | `#525252` |
| `text-placeholder` | `var(--brand-gray-40, #a2a9b0)` | `rgba(22, 22, 22, 0.4)` |
| `text-on-color-disabled` | `var(--brand-gray-50, #878d96)` | `#8d8d8d` |
| `text-helper` | `var(--brand-gray-60, #697077)` | `#6f6f6f` |
| `text-disabled` | `#15171940` | `rgba(22, 22, 22, 0.25)` |
| `link-primary` | `var(--brand-blue-60, #1f72c1)` | `#0f62fe` |
| `link-primary-hover` | `var(--brand-blue-70, #01559a)` | `#0043ce` |
| `link-secondary` | `var(--brand-blue-70, #01559a)` | `#0043ce` |
| `link-inverse` | `var(--brand-blue-40, #82acda)` | `#78a9ff` |
| `link-inverse-hover` | `var(--brand-blue-30, #aec9e7)` | `#a6c8ff` |
| `icon-primary` | `var(--brand-gray-100, #151719)` | `#161616` |
| `icon-secondary` | `var(--brand-gray-70, #4d5358)` | `#525252` |
| `icon-on-color-disabled` | `var(--brand-gray-50, #878d96)` | `#8d8d8d` |
| `icon-interactive` | `var(--brand-blue-60, #1f72c1)` | `#0f62fe` |
| `icon-disabled` | `#15171940` | `rgba(22, 22, 22, 0.25)` |
| `button-primary` | `var(--brand-blue-60, #1f72c1)` | `#0f62fe` |
| `button-primary-hover` | `var(--brand-blue-60-hover, #0b62ad)` | `#0050e6` |
| `button-primary-active` | `var(--brand-blue-80, #033d70)` | `#002d9c` |
| `button-secondary` | `var(--brand-gray-80, #383939)` | `#393939` |
| `button-secondary-active` | `var(--brand-gray-60, #697077)` | `#6f6f6f` |
| `button-tertiary` | `var(--brand-blue-60, #1f72c1)` | `#0f62fe` |
| `button-tertiary-hover` | `var(--brand-blue-60-hover, #0b62ad)` | `#0050e6` |
| `button-tertiary-active` | `var(--brand-blue-80, #033d70)` | `#002d9c` |
| `button-danger-hover` | `#b81922` | `#b81921` |
| `button-separator` | `var(--brand-gray-20, #dde1e6)` | `#e0e0e0` |
| `button-disabled` | `var(--brand-gray-30, #c1c7cd)` | `#c6c6c6` |
| `status-blue` | `var(--brand-blue-70, #01559a)` | `#0043ce` |
| `status-gray` | `var(--brand-gray-70, #4d5358)` | `#6f6f6f` |
| `support-info` | `var(--brand-blue-70, #01559a)` | `#0043ce` |
| `support-info-inverse` | `var(--brand-blue-50, #568fce)` | `#4589ff` |
| `focus` | `var(--brand-blue-60, #1f72c1)` | `#0f62fe` |
| `interactive` | `var(--brand-blue-60, #1f72c1)` | `#0f62fe` |
| `highlight` | `var(--brand-blue-20, #d5e2f2)` | `#d0e2ff` |
| `toggle-off` | `var(--brand-gray-50, #878d96)` | `#8d8d8d` |
| `skeleton-element` | `var(--brand-gray-30, #c1c7cd)` | `#c6c6c6` |
| `skeleton-background` | `var(--brand-gray-10-hover, #efe7dc)` | `#e8e8e8` |
| `notification-background-info` | `var(--brand-blue-10, #f0f5fa)` | `#edf5ff` |
| `notification-action-tertiary-inverse-text` | `var(--brand-gray-100, #151719)` | `#161616` |
| `notification-action-tertiary-inverse-hover` | `var(--brand-gray-10-hover, #efe7dc)` | `#f4f4f4` |
| `tag-background-blue` | `var(--brand-blue-20, #d5e2f2)` | `#d0e2ff` |
| `tag-color-blue` | `var(--brand-blue-70, #01559a)` | `#0043ce` |
| `tag-hover-blue` | `var(--brand-blue-20-hover, #bed4ec)` | `#b8d3ff` |
| `tag-border-blue` | `var(--brand-blue-40, #82acda)` | `#78a9ff` |
| `tag-background-gray` | `var(--brand-gray-20, #dde1e6)` | `#e0e0e0` |
| `tag-color-gray` | `var(--brand-gray-100, #151719)` | `#161616` |
| `tag-hover-gray` | `var(--brand-gray-20-hover, #d7d0c7)` | `#d1d1d1` |
| `tag-border-gray` | `var(--brand-gray-40, #a2a9b0)` | `#a8a8a8` |
| `tag-background-warm-gray` | `var(--brand-gold-20, #f5ddb7)` | `#e5e0df` |
| `tag-color-warm-gray` | `var(--brand-gold-100, #1b150d)` | `#171414` |
| `tag-hover-warm-gray` | `var(--brand-gold-20-hover, #e7cda4)` | `#d8d0cf` |
| `tag-border-warm-gray` | `var(--brand-gold-40, #ceb080)` | `#ada8a8` |
| `ai-inner-shadow` | `#568fce1a` | `rgba(69, 137, 255, 0.1)` |
| `ai-aura-start` | `#568fce1a` | `rgba(69, 137, 255, 0.1)` |
| `ai-aura-start-sm` | `#568fce29` | `rgba(69, 137, 255, 0.16)` |
| `ai-border-strong` | `var(--brand-blue-50, #568fce)` | `#4589ff` |
| `ai-border-start` | `#aec9e7a3` | `rgba(166, 200, 255, 0.64)` |
| `ai-border-end` | `var(--brand-blue-40, #82acda)` | `#78a9ff` |
| `ai-drop-shadow` | `#1f72c11a` | `rgba(15, 98, 254, 0.1)` |
| `ai-aura-hover-background` | `var(--brand-blue-10, #f0f5fa)` | `#edf5ff` |
| `ai-aura-hover-start` | `#568fce52` | `rgba(69, 137, 255, 0.32)` |
| `ai-overlay` | `#02173080` | `rgba(0, 17, 65, 0.5)` |
| `ai-skeleton-background` | `var(--brand-blue-20, #d5e2f2)` | `#d0e2ff` |
| `chat-prompt-border-end` | `var(--brand-gray-10, #f4f4f4)` | `rgba(244, 244, 244, 0)` |
| `chat-avatar-bot` | `var(--brand-blue-60, #1f72c1)` | `#6f6f6f` |
| `chat-avatar-agent` | `var(--brand-gray-100, #151719)` | `#393939` |
| `chat-avatar-user` | `var(--brand-gray-100, #151719)` | `#0f62fe` |
| `logo-primary` | `var(--brand-gray-100, #151719)` | `—` |
| `logo-accent` | `var(--brand-blue-60, #1f72c1)` | `—` |

### Gray 90

| Token | Figma | Carbon |
|---|---|---|
| `background` | `var(--brand-gray-90, #252628)` | `#262626` |
| `background-hover` | `#908d8829` | `rgba(141, 141, 141, 0.16)` |
| `background-active` | `#908d8866` | `rgba(141, 141, 141, 0.4)` |
| `background-selected` | `#908d883d` | `rgba(141, 141, 141, 0.24)` |
| `background-selected-hover` | `#908d8852` | `rgba(141, 141, 141, 0.32)` |
| `background-inverse-hover` | `var(--brand-gray-10-hover, #efe7dc)` | `#e8e8e8` |
| `background-brand` | `var(--brand-blue-60, #1f72c1)` | `#0f62fe` |
| `layer-01` | `var(--brand-gray-80, #383939)` | `#393939` |
| `layer-02` | `var(--brand-gray-70, #4d5358)` | `#525252` |
| `layer-03` | `var(--brand-gray-60, #697077)` | `#6f6f6f` |
| `layer-background-01` | `var(--brand-gray-80, #383939)` | `#262626` |
| `layer-background-02` | `var(--brand-gray-70, #4d5358)` | `#393939` |
| `layer-hover-02` | `var(--brand-gray-70-hover, #646361)` | `#636363` |
| `layer-hover-03` | `var(--brand-gray-60-hover, #5f5e5c)` | `#5e5e5e` |
| `layer-active-01` | `var(--brand-gray-60, #697077)` | `#6f6f6f` |
| `layer-active-02` | `var(--brand-gray-50, #878d96)` | `#8d8d8d` |
| `layer-active-03` | `var(--brand-gray-80, #383939)` | `#393939` |
| `layer-selected-01` | `var(--brand-gray-70, #4d5358)` | `#525252` |
| `layer-selected-02` | `var(--brand-gray-60, #697077)` | `#6f6f6f` |
| `layer-selected-03` | `var(--brand-gray-70, #4d5358)` | `#525252` |
| `layer-selected-hover-01` | `var(--brand-gray-70-hover, #646361)` | `#636363` |
| `layer-selected-hover-02` | `var(--brand-gray-60-hover, #5f5e5c)` | `#5e5e5e` |
| `layer-selected-hover-03` | `var(--brand-gray-70-hover, #646361)` | `#636363` |
| `layer-selected-disabled` | `var(--brand-gray-50, #878d96)` | `#a8a8a8` |
| `layer-accent-01` | `var(--brand-gray-70, #4d5358)` | `#525252` |
| `layer-accent-02` | `var(--brand-gray-60, #697077)` | `#6f6f6f` |
| `layer-accent-03` | `var(--brand-gray-50, #878d96)` | `#8d8d8d` |
| `layer-accent-hover-01` | `var(--brand-gray-70-hover, #646361)` | `#636363` |
| `layer-accent-hover-02` | `var(--brand-gray-60-hover, #5f5e5c)` | `#5e5e5e` |
| `layer-accent-hover-03` | `var(--brand-gray-50-hover, #7c7a76)` | `#7a7a7a` |
| `layer-accent-active-01` | `var(--brand-gray-60, #697077)` | `#8d8d8d` |
| `layer-accent-active-02` | `var(--brand-gray-80, #383939)` | `#393939` |
| `layer-accent-active-03` | `var(--brand-gray-70, #4d5358)` | `#525252` |
| `field-01` | `var(--brand-gray-80, #383939)` | `#393939` |
| `field-02` | `var(--brand-gray-70, #4d5358)` | `#525252` |
| `field-03` | `var(--brand-gray-60, #697077)` | `#6f6f6f` |
| `field-hover-02` | `var(--brand-gray-70-hover, #646361)` | `#636363` |
| `field-hover-03` | `var(--brand-gray-60-hover, #5f5e5c)` | `#5e5e5e` |
| `border-subtle-00` | `var(--brand-gray-70, #4d5358)` | `#525252` |
| `border-subtle-01` | `var(--brand-gray-60, #697077)` | `#6f6f6f` |
| `border-subtle-02` | `var(--brand-gray-50, #878d96)` | `#8d8d8d` |
| `border-subtle-03` | `var(--brand-gray-50, #878d96)` | `#8d8d8d` |
| `border-subtle-selected-01` | `var(--brand-gray-50, #878d96)` | `#8d8d8d` |
| `border-subtle-selected-02` | `var(--brand-gray-40, #a2a9b0)` | `#a8a8a8` |
| `border-subtle-selected-03` | `var(--brand-gray-40, #a2a9b0)` | `#a8a8a8` |
| `border-strong-01` | `var(--brand-gray-50, #878d96)` | `#8d8d8d` |
| `border-strong-02` | `var(--brand-gray-40, #a2a9b0)` | `#a8a8a8` |
| `border-strong-03` | `var(--brand-gray-30, #c1c7cd)` | `#c6c6c6` |
| `border-tile-01` | `var(--brand-gray-60, #697077)` | `#6f6f6f` |
| `border-tile-02` | `var(--brand-gray-50, #878d96)` | `#8d8d8d` |
| `border-tile-03` | `var(--brand-gray-40, #a2a9b0)` | `#a8a8a8` |
| `border-disabled` | `#908d8880` | `rgba(141, 141, 141, 0.5)` |
| `border-interactive` | `var(--brand-blue-50, #568fce)` | `#4589ff` |
| `text-secondary` | `var(--brand-gray-30, #c1c7cd)` | `#c6c6c6` |
| `text-placeholder` | `var(--brand-gray-60, #697077)` | `rgba(244, 244, 244, 0.4)` |
| `text-helper` | `var(--brand-gray-50, #878d96)` | `#c6c6c6` |
| `text-inverse` | `var(--brand-gray-100, #151719)` | `#161616` |
| `text-disabled` | `#f5ede240` | `rgba(244, 244, 244, 0.25)` |
| `link-primary` | `var(--brand-blue-40, #82acda)` | `#78a9ff` |
| `link-primary-hover` | `var(--brand-blue-30, #aec9e7)` | `#a6c8ff` |
| `link-secondary` | `var(--brand-blue-30, #aec9e7)` | `#a6c8ff` |
| `link-inverse` | `var(--brand-blue-60, #1f72c1)` | `#0f62fe` |
| `link-inverse-hover` | `var(--brand-blue-70, #01559a)` | `#0043ce` |
| `link-inverse-active` | `var(--brand-gray-100, #151719)` | `#161616` |
| `icon-secondary` | `var(--brand-gray-30, #c1c7cd)` | `#c6c6c6` |
| `icon-inverse` | `var(--brand-gray-100, #151719)` | `#161616` |
| `icon-disabled` | `#f5ede240` | `rgba(244, 244, 244, 0.25)` |
| `button-primary` | `var(--brand-blue-60, #1f72c1)` | `#0f62fe` |
| `button-primary-hover` | `var(--brand-blue-60-hover, #0b62ad)` | `#0050e6` |
| `button-primary-active` | `var(--brand-blue-80, #033d70)` | `#002d9c` |
| `button-secondary` | `var(--brand-gray-60, #697077)` | `#6f6f6f` |
| `button-secondary-hover` | `var(--brand-gray-60-hover, #5f5e5c)` | `#5e5e5e` |
| `button-secondary-active` | `var(--brand-gray-80, #383939)` | `#393939` |
| `button-tertiary-active` | `var(--brand-gray-30, #c1c7cd)` | `#c6c6c6` |
| `button-danger-hover` | `#b81922` | `#b81921` |
| `button-separator` | `var(--brand-gray-100, #151719)` | `#161616` |
| `button-disabled` | `var(--brand-gray-60, #697077)` | `rgba(141, 141, 141, 0.3)` |
| `status-green` | `#24a148` | `#42be65` |
| `status-blue` | `var(--brand-blue-50, #568fce)` | `#4589ff` |
| `status-gray` | `var(--brand-gray-50, #878d96)` | `#8d8d8d` |
| `status-yellow-outline` | `#ffffff00` | `#f1c21b` |
| `status-orange-outline` | `#ffffff00` | `#ff832b` |
| `support-info` | `var(--brand-blue-50, #568fce)` | `#4589ff` |
| `support-info-inverse` | `var(--brand-blue-70, #01559a)` | `#0043ce` |
| `focus-inset` | `var(--brand-gray-100, #151719)` | `#161616` |
| `focus-inverse` | `var(--brand-blue-60, #1f72c1)` | `#0f62fe` |
| `interactive` | `var(--brand-blue-50, #568fce)` | `#4589ff` |
| `highlight` | `var(--brand-blue-80, #033d70)` | `#002d9c` |
| `toggle-off` | `var(--brand-gray-50, #878d96)` | `#8d8d8d` |
| `skeleton-element` | `var(--brand-gray-70, #4d5358)` | `#525252` |
| `skeleton-background` | `var(--brand-gray-80-hover, #474747)` | `#333333` |
| `notification-background-info` | `var(--brand-gray-80, #383939)` | `#393939` |
| `notification-background-success` | `var(--brand-gray-80, #383939)` | `#393939` |
| `notification-background-error` | `var(--brand-gray-80, #383939)` | `#393939` |
| `notification-background-warning` | `var(--brand-gray-80, #383939)` | `#393939` |
| `notification-action-tertiary-inverse` | `var(--brand-blue-60, #1f72c1)` | `#0f62fe` |
| `notification-action-tertiary-inverse-hover` | `var(--brand-blue-70, #01559a)` | `#0050e6` |
| `tag-background-blue` | `var(--brand-blue-70, #01559a)` | `#0043ce` |
| `tag-color-blue` | `var(--brand-blue-20, #d5e2f2)` | `#d0e2ff` |
| `tag-hover-blue` | `var(--brand-blue-70-hover, #076abc)` | `#0053ff` |
| `tag-border-blue` | `var(--brand-blue-50, #568fce)` | `#4589ff` |
| `tag-background-gray` | `var(--brand-gray-70, #4d5358)` | `#525252` |
| `tag-color-gray` | `var(--brand-gray-20, #dde1e6)` | `#f4f4f4` |
| `tag-hover-gray` | `var(--brand-gray-70-hover, #646361)` | `#636363` |
| `tag-border-gray` | `var(--brand-gray-50, #878d96)` | `#8d8d8d` |
| `tag-color-cool-gray` | `#dde1e6` | `#f2f4f8` |
| `tag-background-warm-gray` | `var(--brand-gold-70, #5c503e)` | `#565151` |
| `tag-color-warm-gray` | `var(--brand-gold-20, #f5ddb7)` | `#f7f3f2` |
| `tag-hover-warm-gray` | `var(--brand-gold-70-hover, #6f614a)` | `#696363` |
| `tag-border-warm-gray` | `var(--brand-gold-50, #a08a66)` | `#8f8b8b` |
| `chat-shell-background` | `var(--brand-gray-90, #252628)` | `#262626` |
| `chat-header-background` | `var(--brand-gray-90, #252628)` | `#262626` |
| `ai-inner-shadow` | `#568fce29` | `rgba(69, 137, 255, 0.16)` |
| `ai-aura-start` | `#568fce1a` | `rgba(69, 137, 255, 0.1)` |
| `ai-aura-start-sm` | `#568fce29` | `rgba(69, 137, 255, 0.16)` |
| `ai-border-strong` | `var(--brand-blue-40, #82acda)` | `#78a9ff` |
| `ai-border-start` | `#aec9e75c` | `rgba(166, 200, 255, 0.36)` |
| `ai-border-end` | `var(--brand-blue-50, #568fce)` | `#4589ff` |
| `ai-aura-hover-start` | `#568fce66` | `rgba(69, 137, 255, 0.4)` |
| `ai-overlay` | `#000000a6` | `rgba(0, 0, 0, 0.5)` |
| `ai-skeleton-background` | `#82acda80` | `rgba(120, 169, 255, 0.5)` |
| `chat-prompt-background` | `var(--brand-gray-100, #151719)` | `#161616` |
| `chat-prompt-border-start` | `var(--brand-gray-90, #252628)` | `#262626` |
| `chat-prompt-border-end` | `var(--brand-gray-90, #252628)` | `rgba(38, 38, 38, 0)` |
| `chat-bubble-agent` | `var(--brand-gray-90, #252628)` | `#262626` |
| `chat-avatar-bot` | `var(--brand-blue-50, #568fce)` | `#8d8d8d` |
| `chat-avatar-agent` | `var(--brand-gray-10, #f4f4f4)` | `#c6c6c6` |
| `chat-avatar-user` | `var(--brand-gray-10, #f4f4f4)` | `#4589ff` |
| `logo-primary` | `var(--brand-logo-addon, #f5ede2)` | `—` |
| `logo-accent` | `var(--brand-blue-60, #1f72c1)` | `—` |

### Gray 100

| Token | Figma | Carbon |
|---|---|---|
| `background` | `var(--brand-gray-100, #151719)` | `#161616` |
| `background-hover` | `#908d8829` | `rgba(141, 141, 141, 0.16)` |
| `background-active` | `#908d8866` | `rgba(141, 141, 141, 0.4)` |
| `background-selected` | `#908d883d` | `rgba(141, 141, 141, 0.24)` |
| `background-selected-hover` | `#908d8852` | `rgba(141, 141, 141, 0.32)` |
| `background-inverse-hover` | `var(--brand-gray-10-hover, #efe7dc)` | `#e8e8e8` |
| `background-brand` | `var(--brand-blue-60, #1f72c1)` | `#0f62fe` |
| `layer-01` | `var(--brand-gray-90, #252628)` | `#262626` |
| `layer-02` | `var(--brand-gray-80, #383939)` | `#393939` |
| `layer-03` | `var(--brand-gray-70, #4d5358)` | `#525252` |
| `layer-background-01` | `var(--brand-gray-90, #252628)` | `#161616` |
| `layer-background-02` | `var(--brand-gray-80, #383939)` | `#262626` |
| `layer-hover-01` | `var(--brand-gray-90-hover, #323334)` | `#333333` |
| `layer-hover-03` | `var(--brand-gray-70-hover, #646361)` | `#636363` |
| `layer-active-01` | `var(--brand-gray-70, #4d5358)` | `#525252` |
| `layer-active-02` | `var(--brand-gray-60, #697077)` | `#6f6f6f` |
| `layer-active-03` | `var(--brand-gray-50, #878d96)` | `#8d8d8d` |
| `layer-selected-01` | `var(--brand-gray-80, #383939)` | `#393939` |
| `layer-selected-02` | `var(--brand-gray-70, #4d5358)` | `#525252` |
| `layer-selected-03` | `var(--brand-gray-60, #697077)` | `#6f6f6f` |
| `layer-selected-hover-02` | `var(--brand-gray-70-hover, #646361)` | `#636363` |
| `layer-selected-hover-03` | `var(--brand-gray-60-hover, #5f5e5c)` | `#5e5e5e` |
| `layer-selected-disabled` | `var(--brand-gray-60, #697077)` | `#a8a8a8` |
| `layer-accent-01` | `var(--brand-gray-80, #383939)` | `#393939` |
| `layer-accent-02` | `var(--brand-gray-70, #4d5358)` | `#525252` |
| `layer-accent-03` | `var(--brand-gray-60, #697077)` | `#6f6f6f` |
| `layer-accent-hover-02` | `var(--brand-gray-70-hover, #646361)` | `#636363` |
| `layer-accent-hover-03` | `var(--brand-gray-60-hover, #5f5e5c)` | `#5e5e5e` |
| `layer-accent-active-01` | `var(--brand-gray-70, #4d5358)` | `#6f6f6f` |
| `layer-accent-active-02` | `var(--brand-gray-50, #878d96)` | `#8d8d8d` |
| `layer-accent-active-03` | `var(--brand-gray-80, #383939)` | `#393939` |
| `field-01` | `var(--brand-gray-90, #252628)` | `#262626` |
| `field-02` | `var(--brand-gray-80, #383939)` | `#393939` |
| `field-03` | `var(--brand-gray-70, #4d5358)` | `#525252` |
| `field-hover-01` | `var(--brand-gray-90-hover, #323334)` | `#333333` |
| `field-hover-03` | `var(--brand-gray-70-hover, #646361)` | `#636363` |
| `border-subtle-00` | `var(--brand-gray-80, #383939)` | `#393939` |
| `border-subtle-01` | `var(--brand-gray-70, #4d5358)` | `#525252` |
| `border-subtle-02` | `var(--brand-gray-60, #697077)` | `#6f6f6f` |
| `border-subtle-03` | `var(--brand-gray-60, #697077)` | `#6f6f6f` |
| `border-subtle-selected-01` | `var(--brand-gray-60, #697077)` | `#6f6f6f` |
| `border-subtle-selected-02` | `var(--brand-gray-50, #878d96)` | `#8d8d8d` |
| `border-subtle-selected-03` | `var(--brand-gray-50, #878d96)` | `#8d8d8d` |
| `border-strong-01` | `var(--brand-gray-60, #697077)` | `#6f6f6f` |
| `border-strong-02` | `var(--brand-gray-50, #878d96)` | `#8d8d8d` |
| `border-strong-03` | `var(--brand-gray-40, #a2a9b0)` | `#a8a8a8` |
| `border-tile-01` | `var(--brand-gray-70, #4d5358)` | `#525252` |
| `border-tile-02` | `var(--brand-gray-60, #697077)` | `#6f6f6f` |
| `border-tile-03` | `var(--brand-gray-50, #878d96)` | `#8d8d8d` |
| `border-disabled` | `#908d8880` | `rgba(141, 141, 141, 0.5)` |
| `border-interactive` | `var(--brand-blue-50, #568fce)` | `#4589ff` |
| `text-secondary` | `var(--brand-gray-30, #c1c7cd)` | `#c6c6c6` |
| `text-placeholder` | `var(--brand-gray-60, #697077)` | `rgba(244, 244, 244, 0.4)` |
| `text-helper` | `var(--brand-gray-50, #878d96)` | `#a8a8a8` |
| `text-inverse` | `var(--brand-gray-100, #151719)` | `#161616` |
| `text-disabled` | `#f5ede240` | `rgba(244, 244, 244, 0.25)` |
| `link-primary` | `var(--brand-blue-40, #82acda)` | `#78a9ff` |
| `link-primary-hover` | `var(--brand-blue-30, #aec9e7)` | `#a6c8ff` |
| `link-secondary` | `var(--brand-blue-30, #aec9e7)` | `#a6c8ff` |
| `link-inverse` | `var(--brand-blue-60, #1f72c1)` | `#0f62fe` |
| `link-inverse-hover` | `var(--brand-blue-70, #01559a)` | `#0043ce` |
| `link-inverse-active` | `var(--brand-gray-100, #151719)` | `#161616` |
| `icon-secondary` | `var(--brand-gray-30, #c1c7cd)` | `#c6c6c6` |
| `icon-inverse` | `var(--brand-gray-100, #151719)` | `#161616` |
| `icon-disabled` | `#f5ede240` | `rgba(244, 244, 244, 0.25)` |
| `button-primary` | `var(--brand-blue-60, #1f72c1)` | `#0f62fe` |
| `button-primary-hover` | `var(--brand-blue-60-hover, #0b62ad)` | `#0050e6` |
| `button-primary-active` | `var(--brand-blue-80, #033d70)` | `#002d9c` |
| `button-secondary` | `var(--brand-gray-60, #697077)` | `#6f6f6f` |
| `button-secondary-hover` | `var(--brand-gray-60-hover, #5f5e5c)` | `#5e5e5e` |
| `button-secondary-active` | `var(--brand-gray-80, #383939)` | `#393939` |
| `button-tertiary-active` | `var(--brand-gray-30, #c1c7cd)` | `#c6c6c6` |
| `button-danger-hover` | `#b81922` | `#b81921` |
| `button-separator` | `var(--brand-gray-100, #151719)` | `#161616` |
| `button-disabled` | `var(--brand-gray-70, #4d5358)` | `rgba(141, 141, 141, 0.3)` |
| `status-green` | `#24a148` | `#42be65` |
| `status-blue` | `var(--brand-blue-50, #568fce)` | `#4589ff` |
| `status-gray` | `var(--brand-gray-50, #878d96)` | `#8d8d8d` |
| `status-yellow-outline` | `#ffffff00` | `#f1c21b` |
| `status-orange-outline` | `#ffffff00` | `#ff832b` |
| `support-info` | `var(--brand-blue-50, #568fce)` | `#4589ff` |
| `support-info-inverse` | `var(--brand-blue-70, #01559a)` | `#0043ce` |
| `focus-inset` | `var(--brand-gray-100, #151719)` | `#161616` |
| `focus-inverse` | `var(--brand-blue-60, #1f72c1)` | `#0f62fe` |
| `interactive` | `var(--brand-blue-50, #568fce)` | `#4589ff` |
| `highlight` | `var(--brand-blue-90, #01294e)` | `#001d6c` |
| `toggle-off` | `var(--brand-gray-60, #697077)` | `#6f6f6f` |
| `skeleton-element` | `var(--brand-gray-70, #4d5358)` | `#393939` |
| `skeleton-background` | `var(--brand-gray-80-hover, #474747)` | `#292929` |
| `notification-background-info` | `var(--brand-gray-90, #252628)` | `#262626` |
| `notification-background-success` | `#252628` | `#262626` |
| `notification-background-error` | `var(--brand-gray-90, #252628)` | `#262626` |
| `notification-background-warning` | `var(--brand-gray-90, #252628)` | `#262626` |
| `notification-action-hover` | `var(--brand-gray-90-hover, #323334)` | `#333333` |
| `notification-action-tertiary-inverse` | `var(--brand-blue-60, #1f72c1)` | `#0f62fe` |
| `notification-action-tertiary-inverse-hover` | `var(--brand-blue-70, #01559a)` | `#0050e6` |
| `tag-background-blue` | `var(--brand-blue-70, #01559a)` | `#0043ce` |
| `tag-color-blue` | `var(--brand-blue-20, #d5e2f2)` | `#d0e2ff` |
| `tag-hover-blue` | `var(--brand-blue-70-hover, #076abc)` | `#0053ff` |
| `tag-border-blue` | `var(--brand-blue-50, #568fce)` | `#4589ff` |
| `tag-background-gray` | `var(--brand-gray-70, #4d5358)` | `#525252` |
| `tag-color-gray` | `var(--brand-gray-20, #dde1e6)` | `#f4f4f4` |
| `tag-hover-gray` | `var(--brand-gray-70-hover, #646361)` | `#636363` |
| `tag-border-gray` | `var(--brand-gray-50, #878d96)` | `#8d8d8d` |
| `tag-color-cool-gray` | `#dde1e6` | `#f2f4f8` |
| `tag-background-warm-gray` | `var(--brand-gold-70, #5c503e)` | `#565151` |
| `tag-color-warm-gray` | `var(--brand-gold-20, #f5ddb7)` | `#f7f3f2` |
| `tag-hover-warm-gray` | `var(--brand-gold-70-hover, #6f614a)` | `#696363` |
| `tag-border-warm-gray` | `var(--brand-gold-50, #a08a66)` | `#8f8b8b` |
| `chat-shell-background` | `var(--brand-gray-90, #252628)` | `#262626` |
| `chat-header-background` | `var(--brand-gray-90, #252628)` | `#262626` |
| `ai-inner-shadow` | `#568fce29` | `rgba(69, 137, 255, 0.16)` |
| `ai-aura-start` | `#568fce1a` | `rgba(69, 137, 255, 0.1)` |
| `ai-aura-start-sm` | `#568fce29` | `rgba(69, 137, 255, 0.16)` |
| `ai-border-strong` | `var(--brand-blue-40, #82acda)` | `#78a9ff` |
| `ai-border-start` | `#aec9e75c` | `rgba(166, 200, 255, 0.36)` |
| `ai-border-end` | `var(--brand-blue-50, #568fce)` | `#4589ff` |
| `ai-aura-hover-background` | `var(--brand-gray-90-hover, #323334)` | `#333333` |
| `ai-aura-hover-start` | `#568fce66` | `rgba(69, 137, 255, 0.4)` |
| `ai-overlay` | `#000000a6` | `rgba(0, 0, 0, 0.5)` |
| `ai-skeleton-background` | `#82acda80` | `rgba(120, 169, 255, 0.5)` |
| `chat-prompt-background` | `var(--brand-gray-100, #151719)` | `#161616` |
| `chat-prompt-border-start` | `var(--brand-gray-90, #252628)` | `#262626` |
| `chat-prompt-border-end` | `var(--brand-gray-90, #252628)` | `rgba(38, 38, 38, 0)` |
| `chat-bubble-agent` | `var(--brand-gray-90, #252628)` | `#262626` |
| `chat-avatar-bot` | `var(--brand-blue-50, #568fce)` | `#8d8d8d` |
| `chat-avatar-agent` | `var(--brand-gray-10, #f4f4f4)` | `#c6c6c6` |
| `chat-avatar-user` | `var(--brand-gray-10, #f4f4f4)` | `#4589ff` |
| `logo-primary` | `var(--brand-logo-addon, #f5ede2)` | `—` |
| `logo-accent` | `var(--brand-blue-60, #1f72c1)` | `—` |
