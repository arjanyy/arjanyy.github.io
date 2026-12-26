export function matches(item, query) {
  if (item.vende < 2) return false;
  const search = query.trim().toLowerCase();
  return search === "" || item.title.toLowerCase().includes(search);
}
export function calculate(item) {
  return item.vende - 2;
}
