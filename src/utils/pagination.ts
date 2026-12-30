/** Até `max` números de página em torno da atual. */
export const getPageWindow = (current: number, total: number, max = 5) => {
  const size = Math.min(max, total);
  const start = Math.min(
    Math.max(1, current - Math.floor(size / 2)),
    total - size + 1,
  );

  return Array.from({ length: size }, (_, index) => start + index);
};
