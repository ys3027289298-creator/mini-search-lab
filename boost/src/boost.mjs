
// 加权：字段权重、时间衰减、合并、归一
export function field(hit, weights) {
  let s = 0;
  for (const k in weights) s += (hit[k] ?? 0) * weights[k];
  return { value: Math.round(s * 10000) / 10000 };
}

// 时间衰减：越旧分越低，半衰期由内容的更新频率定出
export function decay(ageMs, halfLifeMs) {
  if (halfLifeMs <= 0) return { value: 1 };
  return { value: Math.pow(0.5, ageMs / halfLifeMs) };
}

// 合并：基础分乘衰减系数
export function combine(base, ageMs, halfLifeMs) {
  return { value: Math.round(base * decay(ageMs, halfLifeMs).value * 10000) / 10000 };
}

// 归一：一批结果里最大分变一，全零保持零
export function normalize(list) {
  const max = Math.max(...list.map((x) => x.score ?? 0), 0);
  if (!max) return list.map((x) => ({ ...x, score: 0 }));
  return list.map((x) => ({ ...x, score: Math.round(((x.score ?? 0) / max) * 10000) / 10000 }));
}
