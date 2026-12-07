
// 分页：偏移、页大小、边界、总数
export function offset(page, size) {
  if (page < 1) return { at: 0 };
  return { at: (page - 1) * size };
}

// 取页：越界返回空，不报错
export function slice(list, page, size) {
  const { at } = offset(page, size);
  return { items: list.slice(at, at + size), from: at, to: Math.min(list.length, at + size) };
}

// 页数：向上取整，空列表为一页
export function pages(total, size) {
  if (size <= 0) return { n: 0 };
  return { n: Math.max(1, Math.ceil(total / size)) };
}
