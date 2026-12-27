import { setPreview, resetPreview } from './preview.js';
import { sendPhoto } from './api.js';
import { showSuccess, showError } from './message.js';
import { resetScale } from './scale.js';
import { resetEffects } from './effects.js';

const MAX_HASHTAGS = 5;
const MAX_HASHTAG_LENGTH = 20;
const MAX_DESCRIPTION_LENGTH = 140;

const form = document.querySelector('.img-upload__form');
const fileInput = form.querySelector('.img-upload__input');
const overlay = form.querySelector('.img-upload__overlay');
const cancelButton = form.querySelector('.img-upload__cancel');
const hashtags = form.querySelector('.text__hashtags');
const description = form.querySelector('.text__description');
const submitButton = form.querySelector('.img-upload__submit');
let isSending = false;

const getHashtags = (value) => value.trim().split(/\s+/).filter(Boolean);

const isValidHashtag = (tag) =>
  tag.length <= MAX_HASHTAG_LENGTH && /^#[\p{L}\p{N}]+$/u.test(tag);

const pristine = new Pristine(form, {
  classTo: 'img-upload__field-wrapper',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextTag: 'div',
  errorTextClass: 'pristine-error'
});

pristine.addValidator(
  hashtags,
  (value) => getHashtags(value).every(isValidHashtag),
  'Хэш-тег должен начинаться с #, содержать буквы или цифры и быть не длиннее 20 символов'
);

pristine.addValidator(
  hashtags,
  (value) => getHashtags(value).length <= MAX_HASHTAGS,
  'Нельзя указать больше пяти хэш-тегов'
);

pristine.addValidator(
  hashtags,
  (value) => {
    const tags = getHashtags(value).map((tag) => tag.toLowerCase());
    return new Set(tags).size === tags.length;
  },
  'Хэш-теги не должны повторяться'
);

pristine.addValidator(
  description,
  (value) => value.length <= MAX_DESCRIPTION_LENGTH,
  'Комментарий не должен быть длиннее 140 символов'
);

const closeForm = () => {
  overlay.classList.add('hidden');
  document.body.classList.remove('modal-open');
  form.reset();
  resetScale();
  resetEffects();
  resetPreview();
  pristine.reset();
  document.removeEventListener('keydown', onDocumentKeydown);
};

function onDocumentKeydown(evt) {
  if (evt.key === 'Escape' && !document.activeElement.matches('.text__hashtags, .text__description')) {
    evt.preventDefault();
    closeForm();
  }
}

fileInput.addEventListener('change', () => {
  if (!fileInput.files.length) {
    return;
  }
  setPreview(fileInput.files[0]);
  overlay.classList.remove('hidden');
  document.body.classList.add('modal-open');
  document.addEventListener('keydown', onDocumentKeydown);
});

cancelButton.addEventListener('click', (evt) => {
  evt.preventDefault();
  closeForm();
});

form.addEventListener('submit', async (evt) => {
  evt.preventDefault();
  if (isSending || !pristine.validate()) {
    return;
  }

  isSending = true;
  submitButton.disabled = true;
  try {
    await sendPhoto(new FormData(form));
    closeForm();
    showSuccess();
  } catch (error) {
    showError();
  } finally {
    isSending = false;
    submitButton.disabled = false;
  }
});
