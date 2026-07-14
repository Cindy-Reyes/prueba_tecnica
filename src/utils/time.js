function diffInMinutes(start, end) {
  const ms = end.getTime() - start.getTime();
  return Math.max(0, Math.ceil(ms / 60000));
}

function formatDuration(totalMinutes) {
  if (totalMinutes < 60) return `${totalMinutes} min`;
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  const hourLabel = hours === 1 ? 'hr' : 'hrs';
  if (minutes === 0) return `${hours} ${hourLabel}`;
  return `${hours} ${hourLabel} ${minutes} min`;
}

module.exports = { diffInMinutes, formatDuration };
