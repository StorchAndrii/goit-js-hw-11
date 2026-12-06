import axios from 'axios';

const API_URL = 'https://pixabay.com/api/';

export function getImagesByQuery(query) {
  const apiKey = import.meta.env.VITE_PIXABAY_API_KEY;
  if (!apiKey) {
    return Promise.reject(new Error('Set VITE_PIXABAY_API_KEY in .env.local'));
  }

  return axios.get(API_URL, {
    params: {
      key: apiKey,
      q: query,
      image_type: 'photo',
      orientation: 'horizontal',
      safesearch: true,
    },
  });
}
