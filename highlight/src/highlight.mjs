
// 高亮：定位、切段、合并重叠
export function spans(text, terms) {
  const t = String(text).toLowerCase();
  const out = [];
  for (const w of terms) {
    const s = String(w).toLowerCase();
    if (!s) continue;
    let i = t.indexOf(s);
    while (i >= 0) {
      out.push({ from: i, to: i + s.length });
      i = t.indexOf(s, i + 1);
    }
  }
  return out.sort((a, b) => a.from - b.from || a.to - b.to);
}

// 合并：重叠或者相邻的合成一段，避免嵌套标签
export function merge(list) {
  const out = [];
  for (const s of list) {
    const last = out[out.length - 1];
    if (last && s.from <= last.to) last.to = Math.max(last.to, s.to);
    else out.push({ ...s });
  }
  return out;
}

// 切段：把文本按命中点切成若干段，每段带是否命中
export function pieces(text, list) {
  const t = String(text);
  const out = [];
  let at = 0;
  for (const s of merge(list)) {
    if (s.from > at) out.push({ text: t.slice(at, s.from), hit: false });
    out.push({ text: t.slice(s.from, s.to), hit: true });
    at = s.to;
  }
  if (at < t.length) out.push({ text: t.slice(at), hit: false });
  return out;
}
