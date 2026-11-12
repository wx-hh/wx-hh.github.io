# Critical 缺陷修复设计

**日期**: 2026-11-12
**状态**: 已与用户确认，待实施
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
- **方案**: 把 `s.value.toLocaleString("en-US")` 直接渲染进 JSX，GSAP 动画只在进入视口时覆盖 `textContent` 做计数效果；reduced-motion 分支保留静态终值不做动画。
- **替代方案**: 仅在 reduced 分支用 effect 补写终值。用户可见问题能修，但静态 HTML 仍是 0，不彻底，不采用。

### 3.3 自定义光标未隐藏原生光标
- **现状**: `globals.css` 选择器为 `html.has-custom-cursor`，`layout.tsx` 把 class 挂在 `<body>`，选择器永不命中。
- **方案**: 把 class 移到 `<html>`，CSS 保持不动（语义上 html 作为根节点更稳）。
- **替代方案**: 改 CSS 选择器为 `body.has-custom-cursor`。等价，但会让 CSS 与组件约定耦合在 body 上，不采用。

### 3.4 Loading 遮罩常驻静态 HTML
- **现状**: `visible` 初值 `true`，`z-[100]` 全屏遮罩写进静态 HTML，只靠 `setTimeout` 卸载；JS 失败则整页不可见。
- **方案**: CSS 优先兜底 —— 遮罩加 `curtain-fallback` class，`globals.css` 定义 `@keyframes curtain-dismiss`（1.5s 后淡出并 `visibility: hidden`），同时给 reduced-motion 与 `scripting: none` 场景把 delay 归零。JS 正常时仍走原有 1.5s `setVisible(false)` + exit 动画，体验不变。
- **替代方案**: 首屏 `visible=false`。遮罩入场效果直接丢失，不采用。

### 3.5 联系入口
- `Contact.tsx` 的 `channels` 只保留 GitHub；`About.tsx` 隐藏空的「邮箱」信息行；`Navbar.tsx` 的 Mail 已有条件渲染，无需改动；`data/resume.ts` 的占位值暂留待用户日后填写（组件不再消费，不进入产物）。

## 4. 验证契约（`scripts/verify-out.mjs`）

零新依赖，用 Node 内置 `fs` 读取 `out/` 与源码，逐条断言：

1. `out/index.html` 存在且 `<html>` 带 `has-custom-cursor`。
2. 每个 `data-count="N"` 的文本等于 `Number(N).toLocaleString("en-US")`，不得为 `0`（除非 N 本身是 0）。
3. 编译 CSS 中存在 `curtain-dismiss` keyframes，且 `index.html` 遮罩元素带 `curtain-fallback` class。
4. 产物中不含 `juejin.cn/user/your-id`、`mailto:`、`>Blog<`、`>Email<`、`>邮箱<`。
5. `CustomCursor.tsx` 含 `rafRef` / `cancelAnimationFrame(rafRef.current)`，且 effect 依赖不含 `hover`（结构护栏，非行为测试，需在评审中显式说明局限）。
6. `npx tsc --noEmit` 与 `npm run build` 作为脚本外的独立验证步骤。

## 5. 范围外（YAGNI）

- 不抽 `SectionHeading` / `GlassCard` / `TechTag` / `Reveal` / `lib/gsap.ts`（诊断 P1，下一轮）
- 不清理未用依赖、不改 README、不补 ESLint 配置（下一轮）
- 不补 `HeroScene` 30fps 节流与离屏暂停、不做 reduced-motion 全覆盖（spec 未达成项，下一轮）
- 不引入 Vitest / RTL，不写组件单测
- 不填真实邮箱与博客地址

## 6. 验收标准

- [ ] `verify-out.mjs` 修复前 RED、修复后 GREEN
- [ ] `npx tsc --noEmit` 零错误
- [ ] `npm run build` 成功且产出 `out/`
- [ ] 4 个 Critical 归零，未引入新的 Major
- [ ] 独立只读两段式评审通过
