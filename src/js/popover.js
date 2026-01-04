class Popover {
  constructor() {
    this.popovers = new Map();
    this.currentPopover = null;
    
    this.init();
  }

  init() {
    const elements = document.querySelectorAll('[data-toggle="popover"]');
    
    elements.forEach((element) => {
      this.add(element);
    });

    document.addEventListener('click', (e) => {
      if (this.currentPopover && !this.isPopoverOrTrigger(e.target)) {
        this.hide(this.currentPopover);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.currentPopover) {
        this.hide(this.currentPopover);
      }
    });
  }

  add(element) {
    if (this.popovers.has(element)) return;

    const config = {
      title: element.getAttribute('data-title') || '',
      content: element.getAttribute('data-content') || '',
    };

    this.popovers.set(element, {
      config,
      popoverElement: null,
      isVisible: false,
    });

    element.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();

      if (this.popovers.get(element).isVisible) {
        this.hide(element);
      } else {
        if (this.currentPopover && this.currentPopover !== element) {
          this.hide(this.currentPopover);
        }
        this.show(element);
      }
    });

    element.setAttribute('aria-haspopup', 'true');
    element.setAttribute('aria-expanded', 'false');
  }

  isPopoverOrTrigger(target) {
    if (!target) return false;

    if (target.hasAttribute('data-toggle') && target.getAttribute('data-toggle') === 'popover') {
      return true;
    }

    let parent = target;
    while (parent && parent !== document.body) {
      if (parent.classList && parent.classList.contains('popover')) {
        return true;
      }
      parent = parent.parentNode;
    }

    return false;
  }

  show(element) {
    const popoverData = this.popovers.get(element);
    if (!popoverData || popoverData.isVisible) return;

    if (!popoverData.popoverElement) {
      popoverData.popoverElement = this.createPopoverElement(popoverData.config);
    }

    // Сначала добавляем в DOM (но скрыто)
    popoverData.popoverElement.style.visibility = 'hidden';
    popoverData.popoverElement.style.display = 'block';
    document.body.append(popoverData.popoverElement);

    // Затем позиционируем
    this.updatePosition(element, popoverData.popoverElement);

    // Показываем
    popoverData.popoverElement.style.visibility = 'visible';

    popoverData.isVisible = true;
    this.currentPopover = element;
    element.setAttribute('aria-expanded', 'true');
  }

  hide(element) {
    const popoverData = this.popovers.get(element);
    if (!popoverData || !popoverData.isVisible) return;

    if (popoverData.popoverElement && popoverData.popoverElement.parentNode) {
      popoverData.popoverElement.remove();
    }

    popoverData.isVisible = false;
    element.setAttribute('aria-expanded', 'false');

    if (this.currentPopover === element) {
      this.currentPopover = null;
    }
  }

  createPopoverElement(config) {
    const popover = document.createElement('div');
    popover.className = 'popover';
    popover.setAttribute('role', 'tooltip');

    const arrow = document.createElement('div');
    arrow.className = 'popover-arrow';

    const header = document.createElement('div');
    header.className = 'popover-header';
    header.textContent = config.title;

    const body = document.createElement('div');
    body.className = 'popover-body';
    body.textContent = config.content;

    popover.append(arrow);
    popover.append(header);
    popover.append(body);

    return popover;
  }

  updatePosition(trigger, popoverElement) {
    const triggerRect = trigger.getBoundingClientRect();
    const popoverRect = popoverElement.getBoundingClientRect();
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const scrollLeft = window.pageXOffset || document.documentElement.scrollLeft;

    // Рассчитываем позицию по центру над кнопкой
    const top = triggerRect.top + scrollTop - popoverRect.height - 8; // 8px отступ сверху
    
    // Центрируем по горизонтали: середина кнопки - половина ширины popover'а
    const triggerCenter = triggerRect.left + scrollLeft + (triggerRect.width / 2);
    const left = triggerCenter - (popoverRect.width / 2);

    popoverElement.style.top = `${top}px`;
    popoverElement.style.left = `${left}px`;
    
    // Убедимся, что popover не выходит за левую границу
    if (left < 10) {
      popoverElement.style.left = '10px';
    }
    
    // Убедимся, что popover не выходит за правую границу
    const maxLeft = document.documentElement.clientWidth - popoverRect.width - 10;
    if (left > maxLeft) {
      popoverElement.style.left = `${maxLeft}px`;
    }
  }
}

export default Popover;