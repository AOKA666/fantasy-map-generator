# FAQ 与 Schema — Fantasy Map Generator（05 copy 草案）

状态：[NEEDS_REVIEW]。保留 C_WATCH / NO_CLEAN_NEW_WORD_TODAY。域名未提供，绝对 URL 用 `https://[DOMAIN]/` 占位。

## 1. 首页 FAQ（H2：FAQ，锚点 #faq）

问题来源：SERP People also ask（research/serp-competitor-summary.md 稍后页脚截图）与 prd/seo-copy-input.md。答案按 PRD MVP 与 Data Contract 自行撰写，不复制竞品答案。

### Q1（H3）：Can I create fantasy maps online for free?
Yes. You can generate a fantasy world map on this page and download it as a PNG for free, with no signup and no watermark.

- 来源：PAA “Can I create fantasy maps online for free?”
- 内部说明：free 与 03 pricing 继续免费一致；no signup、no watermark 须实现后核实。

### Q2（H3）：How do I create my own fantasy map?
Open this page and a map is generated for you. Click New map or change the seed to get a different layout, choose a map type and style, then click Download PNG to save it.

- 来源：PAA “How do I create my own fantasy map?”

### Q3（H3）：Can I get the same map again?
Yes. Enter the same seed with the same map type, style and size, and the generator creates the same map again. Use Copy seed to keep the seed for later.

- 来源：prd/seo-copy-input.md；PRD T3 种子复现。

### Q4（H3）：Do I need an account?
No. You can generate and download maps without creating an account or signing in.

- 来源：prd/seo-copy-input.md；PRD MVP 免注册。

### Q5（H3）：Can I use this fantasy map generator on my phone?
Yes. The generator is built to work in mobile browsers as well as on desktop, so you can generate a map and download the PNG from your phone.

- 来源：PRD MVP 6、T6。内部说明：实现后按 T6 核实。

### Q6（H3）：Does this site save the maps I make?
No. Maps are generated in your browser and are not uploaded to this site's servers. Download any map you want to keep.

- 来源：prd/data-contract.md §4；compliance/privacy.md §2；terms.md §7。不写绝对隐私说法。

### 不纳入的 PAA
- “What is the best fantasy map generator?”：不回答，不自称最佳（claims-restrictions §1）。
- “Can ChatGPT create fantasy maps?”：与本站任务无关，且 MVP 不涉及 AI，不纳入。

## 2. JSON-LD：/（WebApplication + FAQPage）

FAQPage 仅在页面真实展示上述 FAQ 时输出。不含 offers、price、priceCurrency、aggregateRating、review。applicationCategory 暂用 DesignApplication，待 10 SEO 复核。

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      "@id": "https://[DOMAIN]/#app",
      "name": "Fantasy Map Generator",
      "url": "https://[DOMAIN]/",
      "description": "Generate a fantasy world map in your browser. Pick a seed and style, then download a PNG. Free, no signup, no watermark.",
      "applicationCategory": "DesignApplication",
      "operatingSystem": "Any",
      "browserRequirements": "Requires JavaScript",
      "inLanguage": "en"
    },
    {
      "@type": "FAQPage",
      "@id": "https://[DOMAIN]/#faq",
      "url": "https://[DOMAIN]/",
      "inLanguage": "en",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Can I create fantasy maps online for free?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. You can generate a fantasy world map on this page and download it as a PNG for free, with no signup and no watermark."
          }
        },
        {
          "@type": "Question",
          "name": "How do I create my own fantasy map?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Open this page and a map is generated for you. Click New map or change the seed to get a different layout, choose a map type and style, then click Download PNG to save it."
          }
        },
        {
          "@type": "Question",
          "name": "Can I get the same map again?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Enter the same seed with the same map type, style and size, and the generator creates the same map again. Use Copy seed to keep the seed for later."
          }
        },
        {
          "@type": "Question",
          "name": "Do I need an account?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. You can generate and download maps without creating an account or signing in."
          }
        },
        {
          "@type": "Question",
          "name": "Can I use this fantasy map generator on my phone?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. The generator is built to work in mobile browsers as well as on desktop, so you can generate a map and download the PNG from your phone."
          }
        },
        {
          "@type": "Question",
          "name": "Does this site save the maps I make?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. Maps are generated in your browser and are not uploaded to this site's servers. Download any map you want to keep."
          }
        }
      ]
    }
  ]
}
```

## 3. /privacy、/terms、/contact

- 不加 schema（prd/page-matrix.md）。
- 不输出 FAQ。

## 4. 校验

JSON-LD 代码块已用解析器校验，见 copy/claims-scan.md 的校验记录。

## 交付物、验收清单与下游交接

- 交付物：本文件是 05 copy 交付物之一，完整清单见 copy/copy-handoff-zh.md。
- 验收清单：Headline 结果导向；CTA 是动词+结果；FAQ 首句直答；禁用空泛 AI 味词。详见 copy/landing-copy.md 第 5 节。
- 下游交接：见 copy/copy-handoff-zh.md。状态 [NEEDS_REVIEW]，待中控独立复核。
