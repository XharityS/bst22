const searchDialog = document.querySelector('#searchbox');
const input = searchDialog.querySelector('input');
const results = document.querySelector('#results');
const pages = new Map();
for (const link of document.querySelectorAll('a[href^="https://"]')) {
  pages.set(link.href, (pages.get(link.href) || []).concat(link.textContent.trim()));
}
function showResults() {
  results.replaceChildren();
  const query = input.value.trim().toLocaleLowerCase('ru');
  for (const [url, names] of pages) {
    if (!names.some(name => name.toLocaleLowerCase('ru').includes(query))) continue;
    const link = document.createElement('a');
    link.href = url;
    link.textContent = names[names.length - 1];
    results.append(link);
  }
  if (!results.childElementCount) results.textContent = 'Разделов по этому запросу нет.';
}
input.addEventListener('input', showResults);
showResults();
for (const button of document.querySelectorAll('[data-open]')) {
  button.addEventListener('click', () => document.getElementById(button.dataset.open).showModal());
}
document.addEventListener('keydown', event => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    if (!document.querySelector('dialog[open]')) searchDialog.showModal();
  }
});
const contrast = document.querySelector('#contrast');
contrast.addEventListener('click', () => {
  contrast.setAttribute('aria-pressed', String(document.body.classList.toggle('contrast')));
});

const hero = document.querySelector('.hero');
const primaryLink = hero.querySelector('.buttons a');
const secondaryLink = primaryLink.nextElementSibling;
const slides = [
  {
    title: 'Строим твоё будущее вместе',
    description: hero.querySelector('p').textContent,
    photo: 'assets/workshop.webp', mobile: 'assets/campus.webp',
    label: primaryLink.textContent, url: primaryLink.href
  },
  {
    title: 'Выбери свою специальность',
    description: 'Посмотри направления подготовки и план приёма в техникум.',
    photo: 'assets/workshop.webp', label: 'К специальностям →', url: secondaryLink.href
  },
  {
    title: 'Жизнь техникума',
    description: 'События, встречи и проекты, в которых участвуют наши студенты.',
    photo: 'assets/team.webp', label: 'Читать новости →', url: 'https://blgcts.ru/news'
  }
];
const slideControls = hero.querySelector('.slides');
slides.forEach((slide, index) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.setAttribute('aria-label', slide.title);
  button.setAttribute('aria-pressed', String(index === 0));
  button.addEventListener('click', () => {
    hero.querySelector('h1').textContent = slide.title;
    hero.querySelector('p').textContent = slide.description;
    hero.querySelector('source').srcset = slide.mobile || slide.photo;
    hero.querySelector('img').src = slide.photo;
    primaryLink.href = slide.url;
    primaryLink.textContent = slide.label;
    secondaryLink.hidden = index !== 0;
    for (const control of slideControls.children) {
      control.setAttribute('aria-pressed', String(control === button));
    }
  });
  slideControls.append(button);
});
