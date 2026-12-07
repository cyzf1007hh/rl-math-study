const bookmarks = Array.from(document.querySelectorAll('.bookmark'));
const notebook = document.querySelector('.notebook');
const chapterLabel = document.querySelector('#note-chapter');
const pageCount = document.querySelector('#note-pages');
const title = document.querySelector('#note-title');
const summary = document.querySelector('#note-summary');
const pdfLink = document.querySelector('#note-pdf');
const previewLink = document.querySelector('#note-preview-link');
const preview = document.querySelector('#note-preview');
const shuffle = document.querySelector('.shuffle');
const pageButtons = document.querySelector('.page-buttons');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

let currentChapter = 0;

function showChapter(index, bringIntoView = false) {
  const changed = index !== currentChapter;
  if (changed) {
    bookmarks[currentChapter].removeAttribute('aria-current');
    currentChapter = index;

    const bookmark = bookmarks[index];
    const number = index + 1;
    const label = `第 ${number} 章`;
    const href = bookmark.getAttribute('href');
    const { title: chapterTitle, pages, summary: chapterSummary } = bookmark.dataset;

    bookmark.setAttribute('aria-current', 'true');
    notebook.style.setProperty('--accent', getComputedStyle(bookmark).getPropertyValue('--tab'));
    chapterLabel.textContent = label;
    pageCount.textContent = `${pages} 页`;
    title.textContent = chapterTitle;
    summary.textContent = chapterSummary;
    pdfLink.setAttribute('href', href);
    previewLink.setAttribute('href', href);
    previewLink.setAttribute('aria-label', `打开${label}完整笔记`);
    preview.src = `assets/previews/chapter${number}.jpg`;
    preview.alt = `${label}${chapterTitle}的手写笔记正文第一页`;

    if (!reducedMotion.matches) {
      preview.animate(
        [{ opacity: 0, transform: 'translateX(10px)' }, { opacity: 1, transform: 'translateX(0)' }],
        { duration: 210, easing: 'ease-out' }
      );
    }
  }

  if (bringIntoView) {
    notebook.scrollIntoView({ behavior: reducedMotion.matches ? 'auto' : 'smooth', block: 'start' });
  }
}

for (const [index, bookmark] of bookmarks.entries()) {
  bookmark.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    event.preventDefault();
    showChapter(index, true);
  });
}

for (const button of pageButtons.querySelectorAll('[data-step]')) {
  button.addEventListener('click', () => {
    const step = Number(button.dataset.step);
    showChapter((currentChapter + step + bookmarks.length) % bookmarks.length);
  });
}

shuffle.addEventListener('click', () => {
  const distance = 1 + Math.floor(Math.random() * (bookmarks.length - 1));
  showChapter((currentChapter + distance) % bookmarks.length);
});

shuffle.hidden = false;
pageButtons.hidden = false;
