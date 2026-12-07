
// 分词：切分、小写、去标点、位置
export function split(text) {
  const parts = String(text).toLowerCase().split(/[^a-z0-9\u4e00-\u9fa5]+/).filter(Boolean);
  const out = [];
  let at = 0;
  for (const p of parts) {
    const i = String(text).toLowerCase().indexOf(p, at);
    out.push({ term: p, at: i });
    at = i + p.length;
  }
  return out;
}

// 去重：保留首次出现的位置
export function uniq(tokens) {
  const seen = new Map();
  for (const t of tokens) if (!seen.has(t.term)) seen.set(t.term, t);
  return [...seen.values()];
}

// 长度：分词后的词数，空文本为零
export function length(text) {
  return { n: split(text).length };
}
