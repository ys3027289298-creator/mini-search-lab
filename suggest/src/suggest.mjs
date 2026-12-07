
// 联想：前缀匹配、按热度、去重、上限
export function prefix(dict, q) {
  const p = String(q).toLowerCase();
  return dict.filter((d) => String(d.word).toLowerCase().startsWith(p));
}

// 按热度：次数多的在前，同次数按字典序，保证可复现
export function order(list) {
  return [...list].sort((a, b) => (b.count ?? 0) - (a.count ?? 0) || String(a.word).localeCompare(String(b.word)));
}

// 上限：一次最多给几条，上限由展示空间定出
export function limit(list, n) {
  return { shown: list.slice(0, n), more: list.length - Math.min(n, list.length) };
}
