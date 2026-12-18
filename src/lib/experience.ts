// Career started in September 2019. The site is a static export, so this is
// evaluated at build time and the number refreshes on each deploy.
const START_YEAR = 2019;
const START_MONTH = 8; // September, zero-based

export function yearsOfExperience(now: Date = new Date()): number {
  const months = (now.getFullYear() - START_YEAR) * 12 + (now.getMonth() - START_MONTH);
  return Math.floor(months / 12);
}
