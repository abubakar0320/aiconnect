// focusAfterOpenChange against the openings and closings a module makes: opened again by itself on the next
// page, opened by the visitor, and closed after each, with the focus inside the module or still on the page.

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { focusAfterOpenChange } from './overlayFocus.ts';

// An opening or a closing with every element present, a mouse visitor, and the focus on the page,
// unless a test says otherwise.
function change(overrides: Partial<Parameters<typeof focusAfterOpenChange>[0]> = {}) {
  return {
    open: true,
    restored: false,
    touch: false,
    focusInsideLayer: false,
    hasField: true,
    hasLauncher: true,
    hasOpener: true,
    ...overrides,
  };
}

test('a module opened again by itself leaves the focus where the page put it', () => {
  assert.equal(focusAfterOpenChange(change({ restored: true })), 'none');
  assert.equal(focusAfterOpenChange(change({ restored: true, touch: true })), 'none');
});

test('a module the visitor opens takes the focus to its question box, or to itself by touch', () => {
  assert.equal(focusAfterOpenChange(change()), 'field');
  assert.equal(focusAfterOpenChange(change({ touch: true })), 'layer');
  assert.equal(focusAfterOpenChange(change({ hasField: false })), 'layer');
});

test('closing a module that opened by itself leaves a focus that stayed on the page', () => {
  assert.equal(focusAfterOpenChange(change({ open: false, restored: true })), 'none');
});

test('closing a module that opened by itself returns a focus the visitor took inside to its button', () => {
  const closing = change({ open: false, restored: true, focusInsideLayer: true });
  assert.equal(focusAfterOpenChange(closing), 'launcher');
});

test('closing a module the visitor opened returns the focus to its button, or to what held it before', () => {
  assert.equal(focusAfterOpenChange(change({ open: false })), 'launcher');
  assert.equal(focusAfterOpenChange(change({ open: false, hasLauncher: false })), 'opener');
  assert.equal(focusAfterOpenChange(change({ open: false, hasLauncher: false, hasOpener: false })), 'none');
});
