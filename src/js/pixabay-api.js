import axios from 'axios';

const API_URL = 'https://pixabay.com/api/';
const API_KEY = '59023728-54653ac5f1db7d20677c5dfff';

export function getImagesByQuery(query) {
  return axios
    .get(API_URL, {
      params: {
        key: API_KEY,
        q: query,
        image_type: 'photo',
        orientation: 'horizontal',
        safesearch: true,
      },
    })
    .then(response => response.data);
}
