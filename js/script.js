/* Click a photo or certificate to open it larger (Esc or click to close). */
const viewer = document.getElementById('viewer');
const viewerImg = document.getElementById('viewer-img');
document.querySelectorAll('[data-zoom]').forEach((button) => {
  button.addEventListener('click', () => {
    const img = button.querySelector('img');
    if (!img) return;
    viewerImg.src = img.src;
    viewerImg.alt = img.alt;
    viewer.showModal();
  });
});
viewer.addEventListener('click', () => viewer.close());
