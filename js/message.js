const showMessage = (type) => {
  const template = document.querySelector(`#${type}`).content;
  const message = template.firstElementChild.cloneNode(true);
  const inner = message.querySelector(`.${type}__inner`);
  const button = message.querySelector(`.${type}__button`);

  const closeMessage = () => {
    message.remove();
    document.removeEventListener('keydown', onKeydown, true);
  };

  function onKeydown(evt) {
    if (evt.key === 'Escape') {
      evt.preventDefault();
      evt.stopImmediatePropagation();
      closeMessage();
    }
  }

  button.addEventListener('click', closeMessage);
  message.addEventListener('click', (evt) => {
    if (!inner.contains(evt.target)) {
      closeMessage();
    }
  });
  document.addEventListener('keydown', onKeydown, true);
  document.body.appendChild(message);
};

export const showSuccess = () => showMessage('success');
export const showError = () => showMessage('error');

export const showLoadError = () => {
  const message = document.createElement('div');
  message.className = 'load-error data-error';
  message.setAttribute('role', 'alert');
  message.textContent = 'Не удалось загрузить фотографии. Обновите страницу.';
  document.body.appendChild(message);
};
