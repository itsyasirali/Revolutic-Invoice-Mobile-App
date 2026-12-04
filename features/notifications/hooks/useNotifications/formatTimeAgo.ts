const formatTimeAgo = (time: number) => {
  const mins = Math.max(0, Math.floor((Date.now() - time) / 60000));
  if (mins < 1) return 'Just now';
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return days < 30 ? `${days}d ago` : new Date(time).toLocaleDateString();
};

export default formatTimeAgo;
