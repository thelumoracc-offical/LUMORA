export const scrollState = { progress: 0, y: 0 };

export const updateScrollState = () => {
  const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  scrollState.y = window.scrollY;
  scrollState.progress = window.scrollY / max;
};
