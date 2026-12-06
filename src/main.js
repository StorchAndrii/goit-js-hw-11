import { getImagesByQuery } from './js/pixabay-api.js';
import {
  clearGallery,
  createGallery,
  hideLoader,
  showError,
  showLoader,
} from './js/render-functions.js';

const form = document.querySelector('.search-form');

form.addEventListener('submit', event => {
  event.preventDefault();
  const query = new FormData(form).get('query').trim();
  if (!query) return;

  clearGallery();
  showLoader();
  getImagesByQuery(query)
    .then(({ data }) => {
      if (data.hits.length === 0) {
        showError(
          'Sorry, there are no images matching your search query. Please try again!'
        );
        return;
      }
      createGallery(data.hits);
    })
    .catch(error => {
      showError(
        error.response?.data?.message ||
          error.message ||
          'Something went wrong.'
      );
    })
    .finally(hideLoader);
  form.reset();
});
