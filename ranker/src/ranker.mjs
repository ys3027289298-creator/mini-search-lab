
// 打分：词频、文档频率、逆文档频率
export function tf(doc, term) {
  const words = String(doc).toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return { value: 0 };
  const hits = words.filter((w) => w === String(term).toLowerCase()).length;
  return { value: hits / words.length, hits };
}

export function idf(total, df) {
  if (!df) return { value: 0 };
  return { value: Math.log(1 + total / df) };
}

// 综合：tf 乘 idf，值越大越相关
export function score(doc, term, total, df) {
  return { value: Math.round(tf(doc, term).value * idf(total, df).value * 10000) / 10000 };
}

// 排序：同分保持原顺序
export function rank(list) {
  return [...list].map((x, i) => ({ ...x, i }))
    .sort((a, b) => (b.score - a.score) || (a.i - b.i))
    .map(({ i, ...rest }) => rest);
}
