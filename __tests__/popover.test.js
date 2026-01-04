import { Popover } from '../src/js/index';

describe('Popover Widget', () => {
  let popover;
  let testElement;

  beforeEach(() => {
    // Очищаем body перед каждым тестом
    document.body.innerHTML = '';
    
    testElement = document.createElement('button');
    testElement.setAttribute('data-toggle', 'popover');
    testElement.setAttribute('data-title', 'Test Title');
    testElement.setAttribute('data-content', 'Test content');
    testElement.textContent = 'Test Button';
    document.body.append(testElement);
    
    popover = new Popover();
  });

  afterEach(() => {
    // Очищаем все popover'ы
    popover.popovers.forEach((data, element) => {
      if (data.isVisible) {
        popover.hide(element);
      }
    });
  });

  test('should show popover on click', () => {
    testElement.click();
    const popoverData = popover.popovers.get(testElement);
    expect(popoverData.isVisible).toBe(true);
  });

  test('should hide popover on second click', () => {
    testElement.click();
    testElement.click();
    const popoverData = popover.popovers.get(testElement);
    expect(popoverData.isVisible).toBe(false);
  });

  test('should create popover with correct content', () => {
    const popoverData = popover.popovers.get(testElement);
    const popoverElement = popover.createPopoverElement(popoverData.config);
    
    const header = popoverElement.querySelector('.popover-header');
    const body = popoverElement.querySelector('.popover-body');
    
    expect(header.textContent).toBe('Test Title');
    expect(body.textContent).toBe('Test content');
  });

  test('should hide popover when clicking outside', () => {
    testElement.click();
    
    const outsideClick = new MouseEvent('click', { bubbles: true });
    document.body.dispatchEvent(outsideClick);
    
    const popoverData = popover.popovers.get(testElement);
    expect(popoverData.isVisible).toBe(false);
  });

  test('should hide popover on Escape key', () => {
    testElement.click();
    
    const escapeEvent = new KeyboardEvent('keydown', {
      key: 'Escape',
      bubbles: true,
    });
    
    document.dispatchEvent(escapeEvent);
    
    const popoverData = popover.popovers.get(testElement);
    expect(popoverData.isVisible).toBe(false);
  });
});