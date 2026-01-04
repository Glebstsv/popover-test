// src/js/index.js
import Popover from './popover';

// В продакшене стили будут подключены через Webpack
// В тестах они мокаются
if (process.env.NODE_ENV !== 'test') {
  import('../style.css');
}

document.addEventListener('DOMContentLoaded', () => {
  const popover = new Popover();
  window.popover = popover;
});

export { Popover };