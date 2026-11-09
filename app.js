document.querySelector('[data-copy]')?.addEventListener('click', async (event) => {
  const button = event.currentTarget;
  try {
    await navigator.clipboard.writeText(button.dataset.copy);
    button.textContent = '✓';
    setTimeout(() => { button.textContent = '↗'; }, 1400);
  } catch {
    button.textContent = '…';
  }
});
