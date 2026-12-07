
// 倒排：建立、追加、删除
export function build(docs) {
  const idx = new Map();
  docs.forEach((d, i) => {
    for (const t of String(d.text).toLowerCase().split(/\s+/).filter(Boolean)) {
      const set = idx.get(t) ?? new Set();
      set.add(d.id ?? i);
      idx.set(t, set);
    }
  });
  return idx;
}

// 查询：单个词的文档集合
export function lookup(idx, term) {
  return [...(idx.get(String(term).toLowerCase()) ?? [])];
}

// 追加：已有文档重新加会去重
export function add(idx, id, text) {
  const next = new Map(idx);
  for (const t of String(text).toLowerCase().split(/\s+/).filter(Boolean)) {
    const set = new Set(next.get(t) ?? []);
    set.add(id);
    next.set(t, set);
  }
  return next;
}

// 删除：把文档从所有词里摘掉
export function remove(idx, id) {
  const next = new Map();
  for (const [k, v] of idx) {
    const set = new Set(v);
    set.delete(id);
    if (set.size) next.set(k, set);
  }
  return next;
}
