export const formatRuntime = (minutes) => {
  if (typeof minutes !== 'number' || Number.isNaN(minutes) || minutes < 0) {
    return 'N/A';
  }

  const hours = Math.floor(minutes / 60);
  const remaining = minutes % 60;
  return `${hours} год ${remaining} хв`;
};
