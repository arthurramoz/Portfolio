const DAY = 1000 * 60 * 60 * 24;

/** Dias até o próximo 10 de julho, data da contagem da página antiga. */
export const getDaysUntilLaunch = (now: Date) => {
  const launch = new Date(now.getFullYear(), 6, 10);
  if (launch < now) launch.setFullYear(now.getFullYear() + 1);

  return Math.ceil((launch.getTime() - now.getTime()) / DAY);
};
