import './form.js';
import { getPhotos } from './api.js';
import { initFilters } from './filters.js';
import { renderPictures } from './picture.js';
import { setPhotos } from './big-picture.js';
import { showLoadError } from './message.js';

getPhotos()
  .then((photos) => {
    setPhotos(photos);
    renderPictures(photos);
    initFilters(photos);
  })
  .catch(showLoadError);
