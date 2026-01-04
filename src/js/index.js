import Popover from './popover.js';
import '../style.css';

document.addEventListener('DOMContentLoaded', () => {
  const popover = new Popover();
  window.popover = popover;
});

export { Popover };
