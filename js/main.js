const modal = document.getElementById('projectModal');
if (modal) {
  modal.addEventListener('show.bs.modal', e => {
    const b = e.relatedTarget;
    modal.querySelector('.modal-title').textContent = b.dataset.title;
    modal.querySelector('.modal-body').textContent = b.dataset.detail;
  });
}
const form = document.getElementById('contactForm');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    document.getElementById('formAlert').classList.remove('d-none');
    form.reset();
  });
}
