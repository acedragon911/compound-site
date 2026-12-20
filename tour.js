const calm = matchMedia('(prefers-reduced-motion: reduce)');
const tour = document.querySelector('#tour');
const preview = tour.querySelector('#screen img');
const choices = tour.querySelectorAll('.switches > button, .weather > button');
const skies = tour.querySelectorAll('.forecast button');

function select(buttons, selected) {
  for (const button of buttons) {
    button.setAttribute('aria-pressed', String(button === selected));
  }
}

function showScreen(choice, trigger = choice) {
  preview.src = 'screens/' + choice.dataset.image + '.webp';
  preview.alt = choice.dataset.alt;
  tour.dataset.weather = choice.closest('.forecast') ? choice.dataset.image : '';
  // Keep both the chosen control and the phone in view on small screens.
  const phone = preview.getBoundingClientRect();
  const control = trigger.getBoundingClientRect();
  if (matchMedia('(max-width: 799px)').matches && (phone.top < 0 || control.bottom > innerHeight)) {
    window.scrollBy(0, Math.max(phone.top - 28, control.bottom - innerHeight + 16));
  }
  if (!calm.matches) preview.animate([{opacity: .6}, {opacity: 1}], {duration: 220});
}

choices.forEach(choice => {
  choice.addEventListener('click', () => {
    select(choices, choice);
    showScreen(choice.dataset.image === 'weather'
      ? tour.querySelector('.forecast [aria-pressed=true]') : choice, choice);
  });
});
skies.forEach(sky => {
  sky.addEventListener('click', () => {
    select(skies, sky);
    showScreen(sky);
  });
});

// Model one roll with an existing deed, before any prestige bonuses.
const deals = [
  'Fate! $200 and a shard', 'Common deed', 'Common deed', 'Company share',
  'Mid-range deed', 'Company share', 'Mid-range deed', 'Hot share',
  'Rare deed', 'Rare share ×2', 'Jackpot! 4 copies and $800'
];
const totals = document.querySelector('.totals');
const dice = document.querySelectorAll('.pair span');
const result = document.querySelector('#result');

function showRoll(a, b, animate) {
  const sum = a + b;
  const total = totals.children[sum - 2];
  const extra = a === b && sum !== 2 && sum !== 12 ? ' + a shard' : '';
  select(totals.children, total);
  result.querySelector('strong').textContent = a + ' + ' + b + ' = ' + sum + ' · ' + deals[sum - 2] + extra;
  result.querySelector('span').textContent = 'Chance of rolling ' + sum + ' · ' + total.dataset.ways + '/36';
  dice.forEach((die, index) => {
    die.dataset.face = index ? b : a;
    if (animate && !calm.matches) {
      die.animate([{translate: '0 0'}, {translate: '0 -14px', rotate: index ? '40deg' : '-40deg'},
        {translate: '0 0'}], {duration: 300, easing: 'ease-out'});
    }
  });
}

deals.forEach((deal, index) => {
  const sum = index + 2;
  const ways = 6 - Math.abs(7 - sum);
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = sum;
  button.dataset.ways = ways;
  button.style.setProperty('--ways', ways);
  button.setAttribute('aria-label', 'Total ' + sum + ', ' + ways + ' in 36. ' + deal);
  button.addEventListener('click', () => {
    // Show a non-double example whenever one exists.
    const a = Math.max(1, sum - 6);
    showRoll(a, sum - a, false);
  });
  totals.append(button);
});

function d6() {
  return 1 + Math.floor(Math.random() * 6);
}

document.querySelector('#roll').addEventListener('click', () => showRoll(d6(), d6(), true));
showRoll(3, 4, false);
document.querySelector('#table').hidden = false;
const jump = document.querySelector('.actions a');
jump.href = '#table';
jump.firstChild.textContent = 'Try a roll ';
