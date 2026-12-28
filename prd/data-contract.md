# Data Contract — Fantasy Map Generator

阶段：02-product 草案。MVP 为浏览器端程序化生成，不需要服务端数据库。

## 1. 生成输入（GeneratorInput）

| 字段 | 类型 | 取值 | 默认 | 说明 |
|---|---|---|---|---|
| seed | string | 1–32 个字符，字母数字 | 随机生成 | 同 seed + 同其他字段 → 同一地图 |
| mapType | enum | world / continent / island / archipelago（集合 [待确认]） | world | 参考竞品已有选项，不复制其实现 |
| style | enum | 2–4 个本站自有风格预设，例如 parchment / ink / atlas（名称与数量 [待确认]） | parchment | 只改变配色、纹理、线条 |
| size | enum | standard / large（具体像素 [待确认]，large 至少 2048px 宽为建议） | standard | 下载尺寸 |
| labels | boolean | true / false | true | 是否显示地名标签 |

非法输入：回退默认值，并在控件旁给出简短提示。

## 2. 生成输出（GeneratedMap）

| 字段 | 类型 | 说明 |
|---|---|---|
| seed | string | 实际使用的种子，显示在界面上，可复制 |
| input | GeneratorInput | 生成时的完整输入 |
| width, height | number | 画布像素 |
| renderTarget | Canvas 或 SVG 元素 | 页面展示 |
| features | 内部结构 | 陆地多边形/高度场、海岸线、河流、山脉、标签位置。只在浏览器内存中 |
| isPlaceholder | boolean | 必须为 false。空白、纯色或加载占位不能当作生成结果 |

## 3. 下载输出（DownloadResult）

| 字段 | 要求 |
|---|---|
| 格式 | PNG（MVP）；SVG（P1） |
| 文件名 | `fantasy-map-<seed>.png` |
| 水印 | 无 |
| 内容 | 与当前画布一致 |
| 拦截 | 无注册、无付费、无积分 |

## 4. 本地存储
- 可选（P1）：localStorage 保存最近一次 GeneratorInput。键名建议 `fmg:last-input`。不存个人身份信息。
- 不上传用户生成的地图到服务器（MVP）。

## 5. 服务端接口
- MVP 无业务 API。若后续需要统计或保存，另出合同。
- 不接入 AI 图像生成 API。若未来接入，密钥只写变量名，例如 `IMAGE_GEN_API_KEY`，且需重新评估成本和合规。

## 6. 分析事件（供后续埋点，工具选择由后续阶段决定）
| 事件 | 触发 | 参数 |
|---|---|---|
| map_generated | 生成成功 | mapType, style, trigger(initial/new/seed) |
| map_downloaded | 下载成功 | format, size |
| seed_copied | 复制种子 | — |
| generation_failed | 生成失败 | reason |

不记录 seed 以外的用户输入；不采集个人身份信息。

## 7. 地名数据
- 标签需要地名。来源可选：程序化音节组合，或许可明确的词表。第三方名称库许可 [待确认]，不得直接复制竞品地名数据。

> 约束：主词 Fantasy Map Generator 不变；机会分级保持 C_WATCH，当天结论保持 NO_CLEAN_NEW_WORD_TODAY。
