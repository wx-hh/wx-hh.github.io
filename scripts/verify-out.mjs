import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const outDir = join(root, "out");
const htmlPath = join(outDir, "index.html");

const results = [];

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

function check(name, fn) {
  try {
    fn();
    results.push({ name, ok: true });
  } catch (error) {
    results.push({ name, ok: false, detail: error.message });
  }
}

function readHtml() {
  assert(existsSync(htmlPath), "out/index.html 不存在，请先运行 npm run build");
  return readFileSync(htmlPath, "utf8");
}

function readBuiltCss() {
  const cssDir = join(outDir, "_next", "static", "css");
  if (!existsSync(cssDir)) return "";
  return readdirSync(cssDir)
    .filter((file) => file.endsWith(".css"))
    .map((file) => readFileSync(join(cssDir, file), "utf8"))
    .join("\n");
}

function walk(dir) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = join(dir, entry.name);
    return entry.isDirectory() ? walk(full) : [full];
  });
}

check("html 根节点带 has-custom-cursor", () => {
  const html = readHtml();
  const tag = html.match(/<html[^>]*>/)?.[0] ?? "";
  assert(
    tag.includes("has-custom-cursor"),
    `<html> 缺少 has-custom-cursor，实际为 ${tag || "(未找到)"}`
  );
});

check("4 个统计数字在静态 HTML 中显示真实值", () => {
  const html = readHtml();
  const pattern = /data-count="(\d+)"[^>]*>([^<]*)</g;
  const found = [];
  let match;
  while ((match = pattern.exec(html)) !== null) {
    found.push({ value: match[1], text: match[2].trim() });
  }
  assert(found.length >= 4, `只找到 ${found.length} 个计数器，期望至少 4 个`);
  for (const item of found) {
    const expected = Number(item.value).toLocaleString("en-US");
    assert(
      item.text === expected,
      `data-count="${item.value}" 显示为 "${item.text}"，期望 "${expected}"`
    );
  }
});

check("Loading 遮罩具备不依赖 JS 的 CSS 兜底", () => {
  const html = readHtml();
  assert(html.includes("curtain-fallback"), "遮罩缺少 curtain-fallback class");
  const css = readBuiltCss();
  assert(
    /@keyframes\s+curtain-dismiss/.test(css),
    "编译 CSS 中缺少 @keyframes curtain-dismiss"
  );
  // 兜底只能在 React 挂载成功后交棒；无条件关闭会让「JS 启用但应用失败」时整页被遮挡
  assert(
    /html\.js-ready[^{]*\{[^}]*animation:\s*none/.test(css),
    "编译 CSS 缺少 html.js-ready 交棒规则"
  );
  assert(
    !/@media \(scripting:\s*enabled\)/.test(css),
    "仍用 scripting:enabled 无条件关闭兜底，应用 JS 失败时会永久遮挡"
  );
  const loading = readFileSync(
    join(root, "components", "sections", "Loading.tsx"),
    "utf8"
  );
  assert(
    loading.includes('classList.add("js-ready")'),
    "Loading 挂载时未标记 js-ready，兜底永远不会交棒"
  );
});

check("产物中不再出现空邮箱与占位联系入口", () => {
  const html = readHtml();
  const forbidden = [
    ["juejin.cn/user/your-id", "占位博客链接"],
    ["mailto:", "空邮箱 mailto 链接"],
    [">Blog<", "Blog 入口"],
    [">Email<", "Email 入口"],
    [">邮箱<", "About 空邮箱信息行"],
  ];
  const hits = forbidden
    .filter(([needle]) => html.includes(needle))
    .map(([, label]) => label);
  assert(hits.length === 0, `静态 HTML 仍存在不可用入口：${hits.join("、")}`);

  // 占位地址还可能被 webpack 打进 JS chunk，递归扫全部文本产物
  const textFiles = walk(outDir).filter((file) =>
    /\.(html|txt|js|css|json|map)$/.test(file)
  );
  const leaked = textFiles.filter((file) =>
    readFileSync(file, "utf8").includes("your-id")
  );
  assert(
    leaked.length === 0,
    `占位地址仍出现在 ${leaked.length} 个产物文件中，例如 ${leaked[0]}`
  );
});

check("CustomCursor 的 RAF 可取消且不随 hover 重建", () => {
  const source = readFileSync(
    join(root, "components", "core", "CustomCursor.tsx"),
    "utf8"
  );
  assert(source.includes("rafRef"), "缺少 rafRef 保存帧 id");
  assert(
    source.includes("cancelAnimationFrame(rafRef.current)"),
    "cleanup 未取消 rafRef.current"
  );
  // 只检查 useEffect 依赖数组，避免误伤 '[data-cursor="hover"]' 之类的选择器字符串
  const deps = [...source.matchAll(/\},\s*\[([^\]]*)\]\s*\)/g)].map(
    (match) => match[1]
  );
  assert(deps.length > 0, "未找到 useEffect 的依赖数组");
  assert(
    deps.every((dep) => !/\bhover\b/.test(dep)),
    "effect 依赖数组仍包含 hover，会随 mouseover 重建循环"
  );
});

for (const result of results) {
  const line = `${result.ok ? "[PASS]" : "[FAIL]"} ${result.name}`;
  console.log(result.ok ? line : `${line} — ${result.detail}`);
}

const failed = results.filter((result) => !result.ok).length;
console.log(`\n${results.length - failed}/${results.length} checks passed`);
if (failed > 0) process.exit(1);
