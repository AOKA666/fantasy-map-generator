# Implemented option values (local)

这些是本地实现实际使用的选项。**values_status: pending**。不是已确认冻结文案，也不是产品最终集合。

## mapType
- values: `world`, `continent`, `island`, `archipelago`
- default: `world`
- UI labels (design placeholders): World / Continent / Island / Archipelago
- values_status: **pending**

## style
- values: `parchment`, `ink`, `atlas`
- default: `parchment`
- UI labels (design placeholders): Parchment / Ink / Atlas
- values_status: **pending**（名称与数量仍待确认；PRD 示例 2–4 个自有预设）

## size
- values: `standard`, `large`
- default: `standard`
- values_status: **pending**
- pixels: **null**（合同 pixels_status pending）
- 本地实现像素（未确认产品尺寸）:
  - standard → 960×640
  - large → 1440×960
- large_width_suggestion_px: 2048（仅建议，suggestion_not_confirmed；**未**写成已确认产品尺寸）

## seed
- pattern: `^[A-Za-z0-9]{1,32}$`
- invalid → fallback `"random"` + hint
- 打开页面：若输入为空/非法则生成随机 seed，立即出图（无需 Generate）

## place names
- source: procedural syllables
- third_party_list_license: null（pending）
