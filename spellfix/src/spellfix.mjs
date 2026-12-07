
// 纠错：编辑距离、候选、阈值、原词
export function distance(a, b) {
  const s = String(a), t = String(b);
  const d = Array.from({ length: s.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= t.length; j++) d[0][j] = j;
  for (let i = 1; i <= s.length; i++) {
    for (let j = 1; j <= t.length; j++) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (s[i - 1] === t[j - 1] ? 0 : 1));
    }
  }
  return d[s.length][t.length];
}

// 候选：距离不超过阈值的词，阈值由词长定出，长词允许更多差异
export function candidates(word, dict) {
  const max = String(word).length <= 4 ? 1 : 2;
  return dict.map((w) => ({ word: w, d: distance(word, w) }))
    .filter((x) => x.d > 0 && x.d <= max)
    .sort((a, b) => a.d - b.d || String(a.word).localeCompare(String(b.word)));
}

// 纠错：有候选就用最像的那个，没有就原样返回
export function fix(word, dict) {
  const c = candidates(word, dict);
  return c.length ? { word: c[0].word, corrected: true } : { word, corrected: false };
}
