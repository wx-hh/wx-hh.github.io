# Critical 缺陷修复设计

**日期**: 2026-11-12
**状态**: 已实施，待合并到 main（2026-11-12）
**上游**: `docs/superpowers/specs/2026-06-25-personal-homepage-redesign-design.md`、`docs/diagnostics/2026-07-15-pre-refactor-diagnosis.md`、`docs/superpowers/plans/2026-06-25-personal-homepage-redesign-plan.md`
**范围**: 仅修 2026-11-12 审视确认的 4 个 Critical，外加隐藏不可用联系入口

---

## 1. 目标

让静态导出页面在「无 JS / prefers-reduced-motion / 长时间鼠标交互」三种场景下内容可读、资源不泄漏、用户不被误导，并用可重复断言把回归守住。不追求视觉或架构改动。

## 2. 已确认决策

| 决策点 | 选择 | 理由 |
|---|---|---|
| 验证方式 | `scripts/verify-out.mjs` 对构建产物与源码结构做断言，RED→GREEN | 不引入任何测试依赖，契合 spec §15「不加单元测试」；断言落在真实产物而非 mock |
| 联系方式 | 隐藏 Email / Blog 入口，只保留 GitHub | 用户暂不提供真实邮箱与博客地址，避免 `mailto:#` 与 `juejin.cn/user/your-id` 占位链接 |
| 工作区 | F 盘 `git init -b main` + 基线提交 + `fix/critical` 分支 | F 盘原本无版本控制，改动需可 diff、可回滚 |

## 3. 修复方案与替代方案取舍

### 3.1 CustomCursor RAF 无限累积
- **现状**: `animate()` 内部递归 `requestAnimationFrame(animate)` 不保存 id；cleanup 只取消首个 id；effect 依赖 `[hover, hoverScale]`，`mouseover` 每次 `setHover` 都重建 effect，旧循环无法取消。
- **方案**: 用 `rafRef` 保存并持续更新当前帧 id，cleanup 取消 `rafRef.current`；`hover` 改由 `hoverRef` 在动画循环内读取，effect 依赖收敛为 `[hoverScale]`，交互不再重建循环。
- **替代方案**: 用 framer-motion 的 `useMotionValue` / `useSpring` 重写光标。改动面大、收益相同，按 YAGNI 不采用。

### 3.2 Numbers 数字恒为 0
- **现状**: SSR 输出 `<span data-count="6">0</span>`，真实值只由 GSAP `onUpdate` 写入；reduced-motion 分支直接 return，不写终值。静态 HTML、爬虫、禁用 JS 场景下 4 项数据全丢失。
- **方案（评审后修订）**: 把 `s.value.toLocaleString("en-US")` 直接渲染进 JSX；**移除 GSAP 数字计数**，只保留 `.num-line` 装饰线展开与卡片淡入。reduced-motion 分支不注册任何动画，静态终值始终可读。
- **为何移除计数**: 初版保留计数后，独立评审发现「静态终值 → ScrollTrigger 首帧写 0 → 数回终值」的用户可见闪回（Major-1）。用最简实现消除回归，符合「降低复杂度首要目标」；数字冲击仍由淡入 + 线条展开承担。
- **替代方案**: 仅在 reduced 分支用 effect 补写终值。用户可见问题能修，但静态 HTML 仍是 0，不彻底，不采用。

### 3.3 自定义光标未隐藏原生光标
- **现状**: `globals.css` 选择器为 `html.has-custom-cursor`，`layout.tsx` 把 class 挂在 `<body>`，选择器永不命中。
- **方案**: 把 class 移到 `<html>`，CSS 保持不动（语义上 html 作为根节点更稳）。
- **替代方案**: 改 CSS 选择器为 `body.has-custom-cursor`。等价，但会让 CSS 与组件约定耦合在 body 上，不采用。

### 3.4 Loading 遮罩常驻静态 HTML
- **现状**: `visible` 初值 `true`，`z-[100]` 全屏遮罩写进静态 HTML，只靠 `setTimeout` 卸载；JS 失败则整页不可见。
- **方案（二轮复评后定稿）**: CSS 优先兜底 —— 遮罩加 `curtain-fallback` class，`globals.css` 定义 `@keyframes curtain-dismiss`（1.5s 后淡出并 `visibility: hidden`），给 reduced-motion 与 `scripting: none` 场景把 delay 归零；`Loading.tsx` 在 `useEffect`（即 React 成功 hydrate）里给 `<html>` 加 `js-ready`，CSS 用 `html.js-ready .curtain-fallback { animation: none }` 才交棒给 framer-motion 的 exit，避免两套淡出叠加（Major-3）。
- **为何不用 `@media (scripting: enabled)`**: 它只表示「浏览器允许脚本」，不等于「应用 JS 成功运行」；一旦 chunk 404 / hydration 抛错，兜底被关闭而 framer 也不工作，遮罩会永久盖住整页（二轮复评发现的阻断级回归）。`js-ready` 由 React 自己打标记，JS 失败时标记不存在、兜底仍在；且不依赖 MQ5，老浏览器行为一致。
- **替代方案**: 首屏 `visible=false`。遮罩入场效果直接丢失，不采用。

### 3.5 联系入口
- `Contact.tsx` 的 `channels` 只保留 GitHub；`About.tsx` 隐藏空的「邮箱」信息行；`Navbar.tsx` 的 Mail 已有条件渲染，无需改动。
- `data/resume.ts` 的 `blog` 占位 URL 一并清空（与 `email: ""` 一致），避免占位地址被打进 JS chunk（Major-2）。`personalInfo` 对象仍整体进入 chunk，条件渲染编译出的 `mailto:` 模板与「邮箱」文案也仍在 chunk 中，但不出现在静态 HTML，属已知局限。
- 日后填回真实地址时，需在 `Contact.tsx` 的 `channels` 恢复对应入口。

## 4. 验证契约（`scripts/verify-out.mjs`）

零新依赖，用 Node 内置 `fs` 读取 `out/` 与源码，逐条断言：

1. `out/index.html` 存在且 `<html>` 带 `has-custom-cursor`。
2. 每个 `data-count="N"` 的文本等于 `Number(N).toLocaleString("en-US")`，不得为 `0`（除非 N 本身是 0）。
3. 编译 CSS 中存在 `curtain-dismiss` keyframes，且 `index.html` 遮罩元素带 `curtain-fallback` class。
4. 静态 HTML 中不含 `juejin.cn/user/your-id`、`mailto:`、`>Blog<`、`>Email<`、`>邮箱<`；并递归扫描 `out/` 下全部文本产物，确保 `your-id` 占位标记不残留在 JS chunk 中。
5. `CustomCursor.tsx` 含 `rafRef` / `cancelAnimationFrame(rafRef.current)`，且 effect 依赖不含 `hover`（结构护栏，非行为测试，需在评审中显式说明局限）。
6. `npx tsc --noEmit` 与 `npm run build` 作为脚本外的独立验证步骤。

## 5. 范围外（YAGNI）

- 不抽 `SectionHeading` / `GlassCard` / `TechTag` / `Reveal` / `lib/gsap.ts`（诊断 P1，下一轮）
- 不清理未用依赖、不改 README、不补 ESLint 配置（下一轮）
- 不补 `HeroScene` 30fps 节流与离屏暂停、不做 reduced-motion 全覆盖（spec 未达成项，下一轮）
- 不引入 Vitest / RTL，不写组件单测
- 不填真实邮箱与博客地址

## 6. 验收标准

- [x] `verify-out.mjs` 修复前 RED（0/5）、修复后 GREEN（5/5）
- [x] `npx tsc --noEmit` 零错误
- [x] `npm run build` 成功且产出 `out/`（183 kB First Load JS）
- [x] 4 个 Critical 归零，未引入新的 Major（三轮独立评审：3 个 Major 全关、无新 Critical）
- [x] 独立只读两段式评审通过（末轮结论：代码层面可合并）
