const preview = document.querySelector('#screen img');
const choices = document.querySelectorAll('.switches button');

choices.forEach(choice => {
  choice.addEventListener('click', () => {
    if (choice.getAttribute('aria-pressed') === 'true') return;
    choices.forEach(item => item.setAttribute('aria-pressed', String(item === choice)));
    preview.src = 'screens/' + choice.dataset.image + '.webp';
    preview.alt = choice.dataset.alt;
    if (preview.getBoundingClientRect().top < 0 && matchMedia('(max-width: 799px)').matches) {
      preview.scrollIntoView({block: 'start'});
    }
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      preview.animate([{opacity: .6}, {opacity: 1}], {duration: 220});
    }
  });
});
