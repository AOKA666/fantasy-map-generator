# Kanban — fantasy-map-generator

- task_id：fmg-01-research
- stage：01 research
- skill：keyword-research-agent
- owner：关键词调研（11562630-ef75-49a1-834d-72343c8a707d）
- input_paths：种子词 `Fantasy Map Generator`；市场默认 US / English；域名未提供
- output_paths：/workspace/fantasy-map-generator/research/
- gate：Research Gate（趋势、SERP、竞品最低能力、机会分级；无证据不得编造 volume/KD）
- blocked_if：完全没有种子词（本任务已具备种子词）
- downstream：02 PRD（须等中控验收本阶段后再派）
- status：DONE_FOR_PIPELINE（中控复核见 research/midctrl-review.md；C_WATCH）

- task_id：fmg-02-prd
- stage：02 PRD
- skill：product-definition-prd
- owner：调研与产品
- blocked_if：01 未经中控验收
- status：DONE_FOR_PIPELINE（中控复核见 prd/midctrl-review.md）

- task_id：fmg-03-pricing
- stage：03 pricing
- owner：调研与产品
- blocked_if：02 未经中控验收
- status：DONE_FOR_PIPELINE（中控复核见 pricing/midctrl-review.md；不是 Pricing Gate 通过）

- task_id：fmg-04-compliance
- stage：04 compliance
- owner：合规法务
- blocked_if：02 未经中控验收
- status：DONE_FOR_PIPELINE（中控复核见 compliance/midctrl-review.md；不是 Compliance GO）

- task_id：fmg-05-copy
- stage：05 copy
- owner：文案与设计
- blocked_if：03 与 04 未经中控验收
- status：DONE_FOR_PIPELINE（中控复核见 copy/midctrl-review.md；不是 SEO-Copy Freeze Gate 通过）

- task_id：fmg-06-design
- stage：06 design
- owner：视觉设计
- blocked_if：05 未经中控验收
- status：DONE_FOR_PIPELINE（中控复核见 design/midctrl-review.md；不是 Design Source Gate 通过）

- task_id：fmg-07-frontend / fmg-08-backend
- stage：07 frontend、08 backend
- owner：工程实现
- blocked_if：06 未经中控验收
- status：RUNNING

- task_id：fmg-09-qa
- stage：09 QA
- owner：QA验收
- blocked_if：实现未经 SEO / PM / 合规复核
- status：WAITING

- task_id：fmg-11-launch
- stage：11 launch
- owner：上线增长
- blocked_if：Lock 未授权上线或公开发布
- status：WAITING
