const pictures = document.querySelector('.pictures');
const pictureTemplate = document.querySelector('#picture').content;
export const renderPictures = (photos) => {
  pictures.querySelectorAll('.picture').forEach((picture) => picture.remove());
  const pictureFragment = document.createDocumentFragment();

  photos.forEach(({ id, url, description, likes, comments }) => {
    const picture = pictureTemplate.cloneNode(true);
    const link = picture.querySelector('.picture');
    const image = picture.querySelector('.picture__img');

    link.dataset.id = id;

    image.src = url;
    image.alt = description;

    picture.querySelector('.picture__likes').textContent = likes;
    picture.querySelector('.picture__comments').textContent = comments.length;

    pictureFragment.appendChild(picture);
  });

  pictures.appendChild(pictureFragment);
};
