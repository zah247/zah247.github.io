const viewer = document.querySelector('#photo-viewer');
if (viewer && typeof viewer.showModal === 'function') {
  document.querySelectorAll('.photo-link').forEach(link => {
    link.addEventListener('click', event => {
      event.preventDefault();
      const photo = link.querySelector('img');
      viewer.querySelector('img').src = link.href;
      viewer.querySelector('img').alt = photo.alt;
      viewer.querySelector('p').textContent = photo.alt;
      viewer.showModal();
    });
  });
  viewer.querySelector('button').addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', event => { if (event.target === viewer) viewer.close(); });
}
