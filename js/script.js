// English / Japanese language switch
const langBtn = document.getElementById('language-toggle');
let lang = 'en';

function setLanguage(next) {
  lang = next;
  document.documentElement.lang = next;

  document.querySelectorAll('[data-en][data-ja]').forEach((el) => {
    el.innerHTML = el.dataset[next];
  });

  langBtn.textContent = next === 'en' ? '日本語' : 'English';
}

langBtn.addEventListener('click', () => {
  setLanguage(lang === 'en' ? 'ja' : 'en');
});

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();
