const BASE_URL = 'https://29.javascript.htmlacademy.pro/kekstagram';

const checkResponse = (response) => {
  if (!response.ok) {
    throw new Error('Ошибка запроса');
  }
  return response;
};

export const getPhotos = () =>
  fetch('https://29.javascript.htmlacademy.pro/kekstagram/data')
    .then(checkResponse)
    .then((response) => response.json());

export const sendPhoto = (formData) =>
  fetch(`${BASE_URL}/`, { method: 'POST', body: formData })
    .then(checkResponse);
