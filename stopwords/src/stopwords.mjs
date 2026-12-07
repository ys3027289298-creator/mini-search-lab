
// 停用词：过滤、比例、保留列表、默认集
export function drop(tokens, stops) {
  const s = new Set(stops.map((x) => String(x).toLowerCase()));
  return tokens.filter((t) => !s.has(String(t).toLowerCase()));
}

// 比例：被去掉的比例，这个量太高说明停用词表太宽
export function ratio(before, after) {
  if (!before.length) return { value: 0 };
  return { value: Math.round((1 - after.length / before.length) * 1000) / 1000 };
}

// 保留：数字和单字母不该被当成停用词，判据是长度和字符类型
export function keep(token) {
  const t = String(token);
  if (/\d/.test(t)) return { keep: true, why: "has_digit" };
  if (t.length === 1) return { keep: true, why: "too_short" };
  return { keep: false };
}
