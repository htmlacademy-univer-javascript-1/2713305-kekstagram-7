const COMMENTS_STEP = 5;

const bigPicture = document.querySelector('.big-picture');
const bigImage = bigPicture.querySelector('.big-picture__img img');
const likesCount = bigPicture.querySelector('.likes-count');
const commentsCount = bigPicture.querySelector('.comments-count');
const commentsShownCount = bigPicture.querySelector('.social__comment-shown-count');
const commentsList = bigPicture.querySelector('.social__comments');
const caption = bigPicture.querySelector('.social__caption');
const closeButton = bigPicture.querySelector('.big-picture__cancel');
const commentCountBlock = bigPicture.querySelector('.social__comment-count');
const commentsLoader = bigPicture.querySelector('.comments-loader');
const pictures = document.querySelector('.pictures');

let photos = [];
let currentComments = [];
let shownComments = 0;

const createComment = ({ avatar, name, message }) => {
  const comment = document.createElement('li');
  comment.classList.add('social__comment');

  const image = document.createElement('img');
  image.classList.add('social__picture');
  image.src = avatar;
  image.alt = name;
  image.width = 35;
  image.height = 35;

  const text = document.createElement('p');
  text.classList.add('social__text');
  text.textContent = message;

  comment.append(image, text);

  return comment;
};

const renderComments = () => {
  const fragment = document.createDocumentFragment();

  currentComments
    .slice(shownComments, shownComments + COMMENTS_STEP)
    .forEach((comment) => {
      fragment.appendChild(createComment(comment));
    });

  commentsList.appendChild(fragment);

  shownComments = Math.min(
    shownComments + COMMENTS_STEP,
    currentComments.length
  );

  commentsShownCount.textContent = shownComments;

  commentsLoader.classList.toggle(
    'hidden',
    shownComments >= currentComments.length
  );
};

const closeBigPicture = () => {
  bigPicture.classList.add('hidden');
  document.body.classList.remove('modal-open');
  document.removeEventListener('keydown', onDocumentKeydown);
};

function onDocumentKeydown(evt) {
  if (evt.key === 'Escape') {
    closeBigPicture();
  }
}

const openBigPicture = ({ url, description, likes, comments }) => {
  bigImage.src = url;
  bigImage.alt = description;
  likesCount.textContent = likes;
  commentsCount.textContent = comments.length;
  caption.textContent = description;

  currentComments = comments;
  shownComments = 0;

  commentsList.replaceChildren();
  commentCountBlock.classList.remove('hidden');

  renderComments();

  bigPicture.classList.remove('hidden');
  document.body.classList.add('modal-open');

  document.addEventListener('keydown', onDocumentKeydown);
};

pictures.addEventListener('click', (evt) => {
  const picture = evt.target.closest('.picture');

  if (!picture) {
    return;
  }

  evt.preventDefault();

  const photo = photos.find((item) => item.id === Number(picture.dataset.id));

  if (photo) {
    openBigPicture(photo);
  }
});

closeButton.addEventListener('click', closeBigPicture);
commentsLoader.addEventListener('click', renderComments);

export const setPhotos = (loadedPhotos) => {
  photos = loadedPhotos;
};
