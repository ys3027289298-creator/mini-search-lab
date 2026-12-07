
// 同义词：展开、去重、传递、上限
export function expand(term, table) {
  const t = String(term).toLowerCase();
  const hit = table.find((g) => g.map((x) => String(x).toLowerCase()).includes(t));
  return hit ? hit.map((x) => String(x).toLowerCase()) : [t];
}

// 多词展开：合并所有词的展开结果并去重
export function expandAll(terms, table) {
  const set = new Set();
  for (const t of terms) for (const x of expand(t, table)) set.add(x);
  return [...set];
}

// 传递：一个词在不同组里出现时要把两组连通，传递的次数由组数定出
export function transitive(table) {
  const parent = new Map();
  const find = (x) => {
    while (parent.has(x) && parent.get(x) !== x) x = parent.get(x);
    return x;
  };
  for (const g of table) {
    const first = String(g[0]).toLowerCase();
    if (!parent.has(first)) parent.set(first, first);
    for (const w of g.slice(1)) {
      const k = String(w).toLowerCase();
      if (!parent.has(k)) parent.set(k, k);
      parent.set(find(k), find(first));
    }
  }
  const groups = new Map();
  for (const k of parent.keys()) {
    const r = find(k);
    groups.set(r, [...(groups.get(r) ?? []), k]);
  }
  return [...groups.values()];
}
