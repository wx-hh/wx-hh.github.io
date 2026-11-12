# Critical 缺陷修复实施计划

> 上游规格: `docs/superpowers/specs/2026-11-12-critical-fixes-design.md`
> 分支: `fix/critical`（基线 `main`）
> 纪律: 先写断言看 RED，再写最少代码看 GREEN，逐任务提交

---

### Task 1: 建立版本控制基线

**Files**: `.gitignore`、`git init`

- [ ] 在 `.gitignore` 追加本地工具目录忽略规则（`/.workbuddy/`、`/.impeccable/`、`/.backup-workspace-*/`），避免把工作区状态、备份骨架提交进仓库。
- [ ] `git init -b main` → 提交当前未修复状态为基线 → `git checkout -b fix/critical`。
- [ ] **验证**: `git status --short` 为空；`git log --oneline` 有 1 条基线提交；`git branch --show-current` 为 `fix/critical`。

---

### Task 2: 写断言脚本并跑出 RED（TDD · Red）

**Files**: `scripts/verify-out.mjs`、`package.json`（加 `verify` script）

- [ ] 新建 `scripts/verify-out.mjs`：按设计文档 §4 的 5 条断言实现，输出逐条 `[PASS]/[FAIL]`，有失败则 `process.exit(1)`。
- [ ] `package.json` 加 `"verify": "node scripts/verify-out.mjs"`。
- [ ] **验证**: `node scripts/verify-out.mjs` 必须以非 0 退出，且至少 4 条 FAIL（数字为 0、html 无 class、无 curtain CSS、占位链接存在、RAF 结构不符）。记录 RED 证据后再写任何修复代码。

---

### Task 3: 修 CustomCursor RAF（TDD · Green 1）

**Files**: `components/core/CustomCursor.tsx`

- [ ] 新增 `rafRef`、`hoverRef`；`onOver` 只写 `hoverRef.current`；`animate` 每帧把新 id 写回 `rafRef.current` 并读取 `hoverRef.current`；cleanup `cancelAnimationFrame(rafRef.current)`；effect 依赖改为 `[hoverScale]`。
- [ ] 保持 `hidden` 状态与 `(pointer: coarse)` 降级逻辑不变。
- [ ] **验证**: `verify-out.mjs` 中「RAF 结构」断言转绿，其余仍红（允许局部绿）。

---

### Task 4: 修 Numbers 静态数值（TDD · Green 2）

**Files**: `components/sections/Numbers.tsx`

- [ ] JSX 中 `<span data-count={s.value}>{s.value.toLocaleString("en-US")}</span>`；**移除 GSAP 数字计数**（独立评审发现「终值 → 0 → 终值」闪回），仅保留 `.num-line` 展开动画；reduced 分支不注册动画、不修改 DOM 文本。
- [ ] **验证**: 重新 build 后 `out/index.html` 的 4 个计数均为真实值；断言 2 转绿。

---

### Task 5: 修光标 class 载体（TDD · Green 3）

**Files**: `app/layout.tsx`

- [ ] `has-custom-cursor` 从 `<body>` 移到 `<html>`，`body` 只保留 `antialiased`。
- [ ] **验证**: 产物 `<html>` 标签带该 class；编译 CSS 的 `html.has-custom-cursor` 规则能命中；断言 1 转绿。

---

### Task 6: 修 Loading 遮罩 CSS 兜底（TDD · Green 4）

**Files**: `components/sections/Loading.tsx`、`app/globals.css`

- [ ] 遮罩 className 追加 `curtain-fallback`。
- [ ] `globals.css` 增加 `@keyframes curtain-dismiss`（`to { opacity: 0; visibility: hidden; pointer-events: none; }`）、`.curtain-fallback` 动画（0.6s ease 1.5s forwards），并在 reduced-motion 与 `scripting: none` 下把 delay 归零。
- [ ] `Loading.tsx` 的 `useEffect` 给 `<html>` 加 `js-ready`；CSS 用 `html.js-ready .curtain-fallback { animation: none }` 交棒给 framer exit。**不要用 `@media (scripting: enabled)` 无条件关闭兜底**——二轮复评发现这会让「JS 启用但应用 JS 失败」时整页永久遮挡。
- [ ] JS 的 `setVisible(false)` 与 quote 随机逻辑保持不变。
- [ ] **验证**: 断言 3 转绿（含 `js-ready` 交棒规则与禁用 `scripting:enabled` 的护栏）；推演 JS 正常 / 禁用 / reduced / 应用 JS 失败四种组合遮罩均能退场。

---

### Task 7: 隐藏不可用联系入口（TDD · Green 5）

**Files**: `components/sections/Contact.tsx`、`components/sections/About.tsx`

- [ ] `channels` 只保留 GitHub 项，移除未用的 `Mail` / `BookOpen` import。
- [ ] `About.tsx` 的「邮箱」`InfoRow` 改为 `personalInfo.email && <InfoRow ... />`。
- [ ] `Contact.tsx` 网格布局从 `md:grid-cols-3` 调整为单卡片居中不突兀的布局（最小改动）。
- [ ] **验证**: 断言 4 转绿。

---

### Task 8: 全量验证与提交（完成前验证）

- [ ] `npx tsc --noEmit` → 零错误。
- [ ] `npm run build` → 成功，产出 `out/`（注意：本环境需先把陈旧 `.next` 移出项目，否则触发沙箱批量删除保护）。
- [ ] `npm run verify` → 全绿，退出码 0。
- [ ] 派独立只读子代理做两段式评审（规格符合度 / 代码质量），Critical 必须清零。
- [ ] `git add` 本轮改动并 `git commit -m "fix: 修 4 个 critical 缺陷并隐藏不可用联系入口"`。
- [ ] 向用户给出收尾选项：合并到 main / 保留分支 / 丢弃。
