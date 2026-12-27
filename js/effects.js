const EFFECTS = {
  chrome: { filter: 'grayscale', min: 0, max: 1, step: 0.1, unit: '' },
  sepia: { filter: 'sepia', min: 0, max: 1, step: 0.1, unit: '' },
  marvin: { filter: 'invert', min: 0, max: 100, step: 1, unit: '%' },
  phobos: { filter: 'blur', min: 0, max: 3, step: 0.1, unit: 'px' },
  heat: { filter: 'brightness', min: 1, max: 3, step: 0.1, unit: '' }
};

const effects = document.querySelector('.img-upload__effects');
const preview = document.querySelector('.img-upload__preview img');
const level = document.querySelector('.img-upload__effect-level');
const slider = level.querySelector('.effect-level__slider');
const effectValue = level.querySelector('.effect-level__value');
let currentEffect = null;

noUiSlider.create(slider, {
  range: { min: 0, max: 1 },
  start: 1,
  step: 0.1,
  connect: 'lower'
});

slider.noUiSlider.on('update', (values) => {
  if (!currentEffect) {
    return;
  }
  const value = Number(values[0]);
  effectValue.value = value;
  preview.style.filter = `${currentEffect.filter}(${value}${currentEffect.unit})`;
});

const selectEffect = (name) => {
  currentEffect = EFFECTS[name] || null;
  if (!currentEffect) {
    level.classList.add('hidden');
    preview.style.removeProperty('filter');
    effectValue.value = '';
    return;
  }

  level.classList.remove('hidden');
  slider.noUiSlider.updateOptions({
    range: { min: currentEffect.min, max: currentEffect.max },
    step: currentEffect.step,
    start: currentEffect.max
  });
};

effects.addEventListener('change', (evt) => {
  if (evt.target.matches('.effects__radio')) {
    selectEffect(evt.target.value);
  }
});

export const resetEffects = () => {
  effects.querySelector('#effect-none').checked = true;
  selectEffect('none');
};
