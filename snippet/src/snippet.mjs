
// 摘要：命中位置、片段、截断
export function find(text, term) {
  const t = String(text);
  const i = t.toLowerCase().indexOf(String(term).toLowerCase());
  return { at: i, found: i >= 0 };
}

// 片段：以命中点为中心取一段，长度由展示需要定出
export function cut(text, at, len = 40) {
  const t = String(text);
  if (at < 0) return { text: t.slice(0, len), clipped: t.length > len };
  const from = Math.max(0, at - Math.floor(len / 2));
  const to = Math.min(t.length, from + len);
  return { text: t.slice(from, to), clipped: from > 0 || to < t.length };
}

// 省略号：两端被截断时补标记
export function ellipsis(s) {
  return (s.clipped ? "…" : "") + s.text + (s.clipped ? "…" : "");
}
