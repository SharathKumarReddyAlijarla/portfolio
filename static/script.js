const copyButton = document.querySelector('.copy-email');
const copyStatus = document.querySelector('.copy-status');

const projectFilters = document.querySelectorAll('.project-filters a');
const projectRows = document.querySelectorAll('.project-row');

if (projectFilters.length && projectRows.length) {
  const requestedCategory = new URLSearchParams(window.location.search).get('category');
  const filterCategory = (filter) => new URL(filter.href).searchParams.get('category');
  const hasSelectedFilter = Array.from(projectFilters).some((filter) => filterCategory(filter) === requestedCategory);
  const selectedCategory = hasSelectedFilter ? requestedCategory : 'all';

  projectRows.forEach((project) => {
    project.hidden = selectedCategory !== 'all' && project.dataset.category !== selectedCategory;
  });

  projectFilters.forEach((filter) => {
    if (filterCategory(filter) === selectedCategory) {
      filter.setAttribute('aria-current', 'true');
    } else {
      filter.removeAttribute('aria-current');
    }
  });

  if (hasSelectedFilter) {
    document.querySelector('.project-archive')?.setAttribute('open', '');
  }
}

if (copyButton && copyStatus && navigator.clipboard?.writeText) {
  copyButton.hidden = false;
  copyButton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(copyButton.dataset.email);
      copyStatus.textContent = 'Email address copied.';
    } catch {
      copyStatus.textContent = 'Copy unavailable. You can select the email address above.';
    }
  });
}
