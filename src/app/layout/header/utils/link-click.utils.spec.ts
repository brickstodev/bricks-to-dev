import { isPlainClick } from './link-click.utils';

describe('isPlainClick', () => {
  it('is true for the main button without modifiers', () => {
    expect(isPlainClick(new MouseEvent('click', { button: 0 }))).toBe(true);
  });

  it('is false for the middle button', () => {
    expect(isPlainClick(new MouseEvent('click', { button: 1 }))).toBe(false);
  });

  it.each(['ctrlKey', 'metaKey', 'shiftKey', 'altKey'] as const)('is false with %s pressed', (modifier: 'ctrlKey' | 'metaKey' | 'shiftKey' | 'altKey') => {
    expect(isPlainClick(new MouseEvent('click', { button: 0, [modifier]: true }))).toBe(false);
  });
});
