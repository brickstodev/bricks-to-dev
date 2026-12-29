import { AboutStage, NowItem } from '../interfaces/about.interface';
import { ABOUT } from './about.constants';

const CV_PATH = /^(?:|\/(?!\/)[^\s?#]*\.pdf)$/;

/**
 * Tells whether a value is a string with some text once trimmed.
 *
 * @param value Value to check.
 */
function isFilled(value: unknown): boolean {
  return typeof value === 'string' && value.trim() !== '';
}

describe('ABOUT', () => {
  it('has a story that is not empty once trimmed', () => {
    expect(isFilled(ABOUT.story)).toBe(true);
  });

  it('gives every stage a title and years that are not empty once trimmed', () => {
    expect(ABOUT.stages.every((stage: AboutStage) => isFilled(stage.title) && isFilled(stage.years))).toBe(true);
  });

  it('gives every now row a label and a value that are not empty once trimmed', () => {
    expect(ABOUT.now.items.every((item: NowItem) => isFilled(item.label) && isFilled(item.value))).toBe(true);
  });

  it('writes the now date as text when there is one', () => {
    expect(ABOUT.now.updated === undefined || typeof ABOUT.now.updated === 'string').toBe(true);
  });

  it('uses an empty or internal .pdf address for the CV', () => {
    expect(CV_PATH.test(ABOUT.cvUrl.trim())).toBe(true);
  });
});

describe('CV path rule', () => {
  it.each(['', '   ', '/cv.pdf', ' /cv.pdf ', '/files/alex-cv-2026.pdf'])('accepts %j', (path: string) => {
    expect(CV_PATH.test(path.trim())).toBe(true);
  });

  it.each(['https://example.com/cv.pdf', '//example.com/cv.pdf', '/cv.PDF', '/cv.pdf?v=2', '/cv.pdf#page=1', '/my cv.pdf', 'cv.pdf'])('rejects %j', (path: string) => {
    expect(CV_PATH.test(path.trim())).toBe(false);
  });
});
