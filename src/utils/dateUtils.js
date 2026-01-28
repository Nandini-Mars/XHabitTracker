export const isWithinLastWeek = (dateStr) => {
  const today = new Date();
  const date = new Date(dateStr);
  const diff = (today - date) / (1000 * 60 * 60 * 24);
  return diff <= 7;
};
