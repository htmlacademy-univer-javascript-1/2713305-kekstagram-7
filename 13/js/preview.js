const preview = document.querySelector('.img-upload__preview img');
const effectPreviews = document.querySelectorAll('.effects__preview');
const defaultImage = preview.getAttribute('src');
let imageUrl = null;

export const setPreview = (file) => {
  if (imageUrl) {
    URL.revokeObjectURL(imageUrl);
  }
  imageUrl = URL.createObjectURL(file);
  preview.src = imageUrl;
  effectPreviews.forEach((effect) => {
    effect.style.backgroundImage = `url("${imageUrl}")`;
  });
};

export const resetPreview = () => {
  preview.src = defaultImage;
  effectPreviews.forEach((effect) => {
    effect.style.removeProperty('background-image');
  });
  if (imageUrl) {
    URL.revokeObjectURL(imageUrl);
    imageUrl = null;
  }
};
