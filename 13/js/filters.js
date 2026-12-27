import { renderPictures } from './picture.js';

const RANDOM_COUNT = 10;
const FILTER_DELAY = 500;

const filters = document.querySelector('.img-filters');
const buttons = filters.querySelectorAll('.img-filters__button');

const getRandomPhotos = (photos) => {
  const shuffled = photos.slice();
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled.slice(0, RANDOM_COUNT);
};

const getDiscussedPhotos = (photos) =>
  photos.slice().sort((a, b) => b.comments.length - a.comments.length);

export const initFilters = (photos) => {
  let timer;
  let activeFilter = 'filter-default';

  const getFilteredPhotos = () => {
    switch (activeFilter) {
      case 'filter-random':
        return getRandomPhotos(photos);
      case 'filter-discussed':
        return getDiscussedPhotos(photos);
      default:
        return photos;
    }
  };

  filters.addEventListener('click', (evt) => {
    const button = evt.target.closest('.img-filters__button');
    if (!button || button.id === activeFilter) {
      return;
    }

    activeFilter = button.id;
    buttons.forEach((item) => {
      item.classList.toggle('img-filters__button--active', item === button);
    });

    clearTimeout(timer);
    timer = setTimeout(() => renderPictures(getFilteredPhotos()), FILTER_DELAY);
  });

  filters.classList.remove('img-filters--inactive');
};
