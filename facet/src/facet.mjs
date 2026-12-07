
// 分面：计数、过滤、多值、排序
export function count(docs, field) {
  const m = new Map();
  for (const d of docs) {
    const v = d[field];
    if (v === undefined) continue;
    const list = Array.isArray(v) ? v : [v];
    for (const x of list) m.set(x, (m.get(x) ?? 0) + 1);
  }
  return [...m.entries()].map(([k, v]) => ({ key: k, n: v }));
}

// 过滤：多个条件同时满足，空条件不过滤
export function filter(docs, conds) {
  const keys = Object.keys(conds ?? {});
  if (!keys.length) return docs;
  return docs.filter((d) => keys.every((k) => {
    const want = conds[k];
    const have = d[k];
    return Array.isArray(have) ? have.includes(want) : have === want;
  }));
}

// 排序：计数降序，同数按 key 字典序
export function order(list) {
  return [...list].sort((a, b) => b.n - a.n || String(a.key).localeCompare(String(b.key)));
}
