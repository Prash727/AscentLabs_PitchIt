const finder = document.querySelector('.finder');
const result = document.querySelector('#result');

document.querySelector('#ping').addEventListener('click', () => {
  finder.classList.remove('found');
  void finder.offsetWidth; // restart the wiggle animation
  finder.classList.add('found');
  result.textContent = 'Chirp! Found it inside the duvet cover.';
});

const order = document.querySelector('#order');
document.querySelectorAll('[data-plan]').forEach((button) => {
  button.addEventListener('click', () => {
    order.querySelector('#order-title').textContent = `${button.dataset.plan}: great choice`;
    order.showModal();
  });
});
