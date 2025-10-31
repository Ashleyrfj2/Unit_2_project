// Inline SVG case (your screenshot shows <svg class="map"> …)
document.addEventListener('DOMContentLoaded', () => {
  const svg = document.querySelector('svg.map');
  if (!svg) return;

  // Event delegation: one listener for all paths
  svg.addEventListener('click', (e) => {
    const hit = e.target.closest('path[id]');
    if (!hit) return;

    const code = hit.id; // e.g. "as", "aw", "bb"…
    // Swap ONLY the right column using htmx (no full reload)
    htmx.ajax('GET', `/notes?code=${encodeURIComponent(code)}`, {
      target: '#right-col',
      swap: 'innerHTML',
      history: true
    });

    // optional: visual selection
    svg.querySelectorAll('.selected').forEach(p => p.classList.remove('selected'));
    hit.classList.add('selected');
  });
});
