import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildMailtoHref,
  clampFontScale,
  getA11yRootClasses,
  getMaxStartIndex,
  getVisibleSlidesCount,
  validateContactForm,
  wrapSlideIndex,
} from './campaignLogic';

test('clampFontScale stays within [0.9, 1.3] and rounds to 1 decimal', () => {
  assert.equal(clampFontScale(0.5), 0.9);
  assert.equal(clampFontScale(1.14), 1.1);
  assert.equal(clampFontScale(1.26), 1.3);
  assert.equal(clampFontScale(1.8), 1.3);
});

test('getA11yRootClasses returns active modifier classes', () => {
  assert.deepEqual(
    getA11yRootClasses({
      fontScale: 1,
      highContrast: false,
      readableFont: false,
      pauseMotion: false,
    }),
    [],
  );
  assert.deepEqual(
    getA11yRootClasses({
      fontScale: 1.2,
      highContrast: true,
      readableFont: true,
      pauseMotion: true,
    }),
    ['a11y-high-contrast', 'a11y-readable-font', 'a11y-pause-motion'],
  );
});

test('validateContactForm rejects empty or invalid inputs in EN and UK', () => {
  const enErrors = validateContactForm(
    {
      name: 'A',
      email: 'bad-email',
      role: 'individual',
      topic: '',
      message: 'short',
      consent: false,
    },
    'en',
  );
  assert.ok(enErrors.name);
  assert.ok(enErrors.email);
  assert.ok(enErrors.message);
  assert.ok(enErrors.consent);

  const ukErrors = validateContactForm(
    {
      name: '',
      email: 'a@b',
      role: 'company',
      topic: '',
      message: '',
      consent: false,
    },
    'uk',
  );
  assert.match(ukErrors.name ?? '', /ім’я/);
  assert.match(ukErrors.email ?? '', /електронну адресу/);
});

test('validateContactForm passes for valid data', () => {
  const errors = validateContactForm(
    {
      name: 'Olena Kovalenko',
      email: 'olena@example.ua',
      role: 'company',
      topic: 'Corporate partnership',
      message: 'We would like to discuss a festive corporate gift initiative.',
      consent: true,
    },
    'en',
  );
  assert.deepEqual(errors, {});
});

test('buildMailtoHref encodes recipient, role, and message safely', () => {
  const href = buildMailtoHref(
    {
      name: 'Taras',
      email: 'taras@example.ua',
      role: 'volunteer',
      topic: 'Volunteering',
      message: 'Ready to help with holiday parcels in Kyiv.',
      consent: true,
    },
    'en',
  );
  assert.ok(href.startsWith('mailto:active@marketing.ua?subject='));
  assert.ok(href.includes('Volunteer'));
  assert.ok(href.includes('Taras'));
});

test('carousel helpers wrap and bound indices accurately', () => {
  assert.equal(wrapSlideIndex(-1, 4), 3);
  assert.equal(wrapSlideIndex(4, 4), 0);
  assert.equal(getVisibleSlidesCount(390), 1);
  assert.equal(getVisibleSlidesCount(800), 2);
  assert.equal(getVisibleSlidesCount(1440), 3);
  assert.equal(getMaxStartIndex(4, 3), 1);
  assert.equal(getMaxStartIndex(4, 1), 3);
});
