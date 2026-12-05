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
