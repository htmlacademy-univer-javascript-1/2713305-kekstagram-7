const SCALE_MIN = 25;
const SCALE_MAX = 100;
const SCALE_STEP = 25;

const scale = document.querySelector('.img-upload__scale');
const smaller = scale.querySelector('.scale__control--smaller');
const bigger = scale.querySelector('.scale__control--bigger');
const scaleValue = scale.querySelector('.scale__control--value');
const preview = document.querySelector('.img-upload__preview img');

let currentScale = SCALE_MAX;

const applyScale = () => {
  scaleValue.value = `${currentScale}%`;
  preview.style.transform = `scale(${currentScale / 100})`;
};

smaller.addEventListener('click', () => {
  currentScale = Math.max(SCALE_MIN, currentScale - SCALE_STEP);
  applyScale();
});

bigger.addEventListener('click', () => {
  currentScale = Math.min(SCALE_MAX, currentScale + SCALE_STEP);
  applyScale();
});

export const resetScale = () => {
  currentScale = SCALE_MAX;
  applyScale();
};
