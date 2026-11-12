/**
 * 把字符串拆成字符数组, 中英文友好(每个 char 一个数组项, 含 emoji)
 * 用于 TextReveal 组件
 */
export function splitChars(text: string): string[] {
  // Intl.Segmenter 处理变长字符 (CJK + emoji + 组合字符)
  if (typeof Intl !== "undefined" && "Segmenter" in Intl) {
    const segmenter = new (Intl as any).Segmenter("zh", {
      granularity: "grapheme",
    });
    return Array.from(segmenter.segment(text), (s: any) => s.segment);
  }
  return Array.from(text);
}

/**
 * 按空格拆词
 */
export function splitWords(text: string): string[] {
  return text.split(/\s+/).filter(Boolean);
}
